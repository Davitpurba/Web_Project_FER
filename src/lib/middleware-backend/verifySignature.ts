import { sha256 } from "@/lib/hash";
import { generateSignature } from "@/lib/signature";

const SECRET_KEY = process.env.SECRET_KEY!;

export async function verifySignature(req: Request) {
  // const requestId = req.headers.get("x-request-id");
  // const clientId = req.headers.get("x-client-id");
  const signature = req.headers.get("x-signature");
  const timestamp = req.headers.get("x-timestamp");
  const bodyHash = req.headers.get("x-digest");

  if (!signature || !timestamp) {
    throw new Error("Missing signature");
  }

  const now = Date.now();
  const requestTime = Number(timestamp);

  if (Math.abs(now - requestTime) > 5 * 60 * 1000) {
    throw new Error("Request expired");
  }

  const method = req.method;
  const url = new URL(req.url).pathname;

  const body = await req.text();
  const calculatedHash = await sha256(body || "");

  if (calculatedHash !== bodyHash) {
    throw new Error("Body hash mismatch");
  }

  const payload = `${method}:${url}:${bodyHash}:${timestamp}`;

  const expectedSignature = await generateSignature(payload, SECRET_KEY);

  if (signature !== expectedSignature) {
    throw new Error("Invalid signature");
  }

  return true;
}
