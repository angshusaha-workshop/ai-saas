import Replicate from "replicate";

const replicate = new Replicate({ auth: process.env.REPLICATE_API_TOKEN });

type ModelId = `${string}/${string}` | `${string}/${string}:${string}`;

function toUrl(output: unknown): string {
  if (typeof output === "string") return output;
  if (Array.isArray(output)) return toUrl(output[0]);
  const maybe = output as { url?: () => unknown } | null;
  if (maybe && typeof maybe.url === "function") return String(maybe.url());
  throw new Error("Unexpected model output");
}

export async function runModel(model: string, input: Record<string, unknown>) {
  const output = await replicate.run(model as ModelId, { input });
  return toUrl(output);
}