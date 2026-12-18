import { promises as fs } from "fs";
import path from "path";

const dataDir = path.join(process.cwd(), "data");

let chain: Promise<unknown> = Promise.resolve();

function enqueue<T>(task: () => Promise<T>): Promise<T> {
  const run = chain.then(task, task);
  chain = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

export async function appendRecord(file: "deals.json" | "meetups.json", record: object) {
  return enqueue(async () => {
    await fs.mkdir(dataDir, { recursive: true });
    const full = path.join(dataDir, file);
    let rows: unknown[] = [];
    try {
      const raw = await fs.readFile(full, "utf8");
      const parsed = JSON.parse(raw) as unknown;
      if (!Array.isArray(parsed)) throw new Error("Submission store is not a list.");
      rows = parsed;
    } catch (error) {
      const code = (error as NodeJS.ErrnoException).code;
      if (code !== "ENOENT") throw error;
    }
    rows.push(record);
    const temp = `${full}.${process.pid}.tmp`;
    await fs.writeFile(temp, `${JSON.stringify(rows, null, 2)}\n`, "utf8");
    await fs.rename(temp, full);
    return record;
  });
}
