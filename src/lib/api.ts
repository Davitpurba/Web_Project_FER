import { sha256 } from "./hash";
import { generateSignature } from "./signature";

const CLIENT_ID = process.env.CLIENT_ID || "client_web";
const SECRET_KEY = process.env.SECRET_KEY || "esimdigital";

export async function fetcher(url: string, options?: RequestInit) {
  const method = (options?.method || "GET").toUpperCase();
  const timestamp = new Date().toISOString();
  const requestId = crypto.randomUUID();

  const urlObj = new URL(url, window.location.origin);
  const path = urlObj.pathname + urlObj.search;

  let body = "";

  if (options?.body) {
    body =
      typeof options.body === "string"
        ? options.body
        : JSON.stringify(options.body);
  }

  let signature = "";
  let bodyHash = "";

  if (["POST", "PUT", "PATCH"].includes(method)) {
    bodyHash = await sha256(body);

    const payload = `${method}:${path}:${bodyHash}:${timestamp}`;

    console.log("payload", payload);

    signature = await generateSignature(payload, SECRET_KEY);
  } else {
    const payload = `${method}:${path}:${timestamp}`;
    console.log("payload", payload);
    console.log("signature", signature);

    signature = await generateSignature(payload, SECRET_KEY);
  }

  const res = await fetch(url, {
    method,
    headers: {
      ...options?.headers,
      "Content-Type": "application/json",
      "x-client-id": CLIENT_ID,
      "x-request-id": requestId,
      "x-signature": signature,
      "x-timestamp": timestamp,
      ...(bodyHash && { "x-digest": bodyHash }),
    },
    ...(options?.body ? { body } : {}),
  });

  if (!res.ok) {
    const error = await res.text();
    console.error("API ERROR:", error);
    throw new Error(error);
  }

  return res.json();
}
