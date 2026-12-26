
import { readFile, writeFile, rename } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

export type Feedback = {
  id: number;
  name: string;
  message: string;
};

const filePath = path.join(process.cwd(), "data", "feedback.json");

// Serialize writes within this Node.js process.
let writeQueue: Promise<void> = Promise.resolve();

export async function getFeedback(): Promise<Feedback[]> {
  const fileContents = await readFile(filePath, "utf8");
  return JSON.parse(fileContents) as Feedback[];
}

export async function saveFeedback(
  name: string,
  message: string
): Promise<Feedback> {
  let createdFeedback!: Feedback;

  const operation = writeQueue.then(async () => {
    const feedback = await getFeedback();

    const highestId = feedback.reduce(
      (highest, item) => Math.max(highest, item.id),
      0
    );

    const newFeedback: Feedback = {
      id: Math.max(Date.now(), highestId + 1),
      name,
      message,
    };

    feedback.push(newFeedback);

    const temporaryFile = `${filePath}.${randomUUID()}.tmp`;

    await writeFile(
      temporaryFile,
      JSON.stringify(feedback, null, 2),
      "utf8"
    );

    await rename(temporaryFile, filePath);

    createdFeedback = newFeedback;
  });

  writeQueue = operation.then(
    () => undefined,
    () => undefined
  );

  await operation;

  return createdFeedback;
}
