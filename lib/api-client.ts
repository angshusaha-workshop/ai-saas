import { useProModal } from "@/hooks/use-pro-modal";

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

export async function postJson<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    if (res.status === 403) useProModal.getState().onOpen();
    throw new ApiError(res.status, await res.text());
  }

  return res.json();
}