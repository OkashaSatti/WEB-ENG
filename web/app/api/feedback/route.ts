
import { NextRequest, NextResponse } from "next/server";
import { getFeedback, saveFeedback } from "@/lib/feedback";

// Store idempotency information in memory.
// This is intentionally process-local for this lab.
type IdempotencyRecord = {
  name: string;
  message: string;
  result: {
    id: number;
    name: string;
    message: string;
  };
};

const idempotencyStore = new Map<string, IdempotencyRecord>();

// Serialize POST operations within this process.
let postQueue: Promise<void> = Promise.resolve();

function errorResponse(
  status: number,
  code: string,
  message: string
) {
  return NextResponse.json(
    {
      error: {
        code,
        message,
      },
    },
    { status }
  );
}

function parseInteger(value: string | null, defaultValue: number) {
  if (value === null) {
    return defaultValue;
  }

  if (!/^\d+$/.test(value)) {
    return null;
  }

  const number = Number(value);

  if (!Number.isSafeInteger(number)) {
    return null;
  }

  return number;
}

// GET /api/feedback
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;

  const limit = parseInteger(params.get("limit"), 10);

  if (limit === null || limit > 50) {
    return errorResponse(
      400,
      "INVALID_LIMIT",
      "Limit must be a non-negative whole number not greater than 50."
    );
  }

  const hasAfter = params.has("after");
  const hasOffset = params.has("offset");

  if (hasAfter && hasOffset) {
    return errorResponse(
      400,
      "INVALID_PAGINATION",
      "Use either after or offset, not both."
    );
  }

  const feedback = await getFeedback();

  // Cursor pagination
  if (hasAfter) {
    const after = parseInteger(params.get("after"), 0);

    if (after === null || after <= 0) {
      return errorResponse(
        400,
        "INVALID_CURSOR",
        "After must be a positive whole number."
      );
    }

    const matching = feedback
      .filter((item) => item.id > after)
      .sort((a, b) => a.id - b.id);

    const data = matching.slice(0, limit);
    const hasMore = matching.length > data.length;

    const nextCursor =
      hasMore && data.length > 0
        ? data[data.length - 1].id
        : null;

    return NextResponse.json({
      data,
      page: {
        limit,
        after,
        hasMore,
        nextCursor,
      },
    });
  }

  // Offset pagination
  const offset = parseInteger(params.get("offset"), 0);

  if (offset === null) {
    return errorResponse(
      400,
      "INVALID_OFFSET",
      "Offset must be a non-negative whole number."
    );
  }

  const sorted = feedback.sort((a, b) => b.id - a.id);

  const data = sorted.slice(offset, offset + limit);
  const hasMore = sorted.length > offset + data.length;

  return NextResponse.json({
    data,
    page: {
      limit,
      offset,
      hasMore,
    },
  });
}

// POST /api/feedback
export async function POST(request: NextRequest) {
  const key = request.headers.get("Idempotency-Key");

  if (!key || !/^[\x21-\x7E]{1,100}$/.test(key)) {
    return errorResponse(
      400,
      "INVALID_IDEMPOTENCY_KEY",
      "A valid Idempotency-Key containing 1 to 100 visible ASCII characters is required."
    );
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return errorResponse(
      400,
      "MALFORMED_JSON",
      "Request body must contain valid JSON."
    );
  }

  if (
    typeof body !== "object" ||
    body === null ||
    Array.isArray(body)
  ) {
    return errorResponse(
      422,
      "VALIDATION_ERROR",
      "Request body must be a JSON object."
    );
  }

  const input = body as Record<string, unknown>;

  if (typeof input.name !== "string" || !input.name.trim()) {
    return errorResponse(
      422,
      "VALIDATION_ERROR",
      "Name is required."
    );
  }

  if (typeof input.message !== "string" || !input.message.trim()) {
    return errorResponse(
      422,
      "VALIDATION_ERROR",
      "Message is required."
    );
  }

  const name = input.name.trim();
  const message = input.message.trim();

  if (name.length > 80) {
    return errorResponse(
      422,
      "VALIDATION_ERROR",
      "Name must not exceed 80 characters."
    );
  }

  if (message.length > 1000) {
    return errorResponse(
      422,
      "VALIDATION_ERROR",
      "Message must not exceed 1000 characters."
    );
  }

  const operation = postQueue.then(async () => {
    const previous = idempotencyStore.get(key);

    if (previous) {
      if (
        previous.name !== name ||
        previous.message !== message
      ) {
        return errorResponse(
          409,
          "IDEMPOTENCY_CONFLICT",
          "This Idempotency-Key was already used with different input."
        );
      }

      return NextResponse.json(previous.result, {
        status: 200,
        headers: {
          "Idempotency-Replayed": "true",
        },
      });
    }

    const created = await saveFeedback(name, message);

    idempotencyStore.set(key, {
      name,
      message,
      result: created,
    });

    return NextResponse.json(created, {
      status: 201,
    });
  });

  postQueue = operation.then(
    () => undefined,
    () => undefined
  );

  return operation;
}
