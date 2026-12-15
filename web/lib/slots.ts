import { readFile } from "node:fs/promises";
import path from "node:path";

export type Slot = {
  id: number;
  day: string;
  startTime: string;
  endTime: string;
  room: string;
};

export async function getSlots(): Promise<Slot[]> {
  const filePath = path.join(process.cwd(), "data", "slots.json");
  const fileContents = await readFile(filePath, "utf8");

  return JSON.parse(fileContents) as Slot[];
}
