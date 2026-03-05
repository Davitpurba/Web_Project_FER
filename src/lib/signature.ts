export async function generateSignature(payload: string, secret: string) {
  const encoder = new TextEncoder();
  console.log("payload", payload);
  console.log("secret", secret);

  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );

  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(payload),
  );

  return btoa(String.fromCharCode(...new Uint8Array(signature)));
}
