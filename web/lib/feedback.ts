import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export type Feedback = {
  id: number;
  name: string;
  message: string;
};

const filePath = path.join(process.cwd(), "data", "feedback.json");

export async function getFeedback(): Promise<Feedback[]> {
  const fileContents = await readFile(filePath, "utf8");
  return JSON.parse(fileContents) as Feedback[];
}

export async function saveFeedback(name: string, message: string) {
  const feedback = await getFeedback();

  const newFeedback: Feedback = {
    id: Date.now(),
    name,
    message,
  };

  feedback.push(newFeedback);

  await writeFile(filePath, JSON.stringify(feedback, null, 2), "utf8");
}
