import { NextRequest, NextResponse } from "next/server";

const XSS_PATTERN =
  /(<script.*?>.*?<\/script>)|javascript:|onerror=|onload=|<iframe|<img/i;

const SQL_PATTERN =
  /(union\s+select|select\s+.*from|insert\s+into|drop\s+table|or\s+1=1)/i;

const PATH_TRAVERSAL = /(\.\.\/|\.\.\\|%2e%2e%2f|%2e%2e\\)/i;

const CMD_INJECTION = /(\||;|&&|\$\(.*\)|`.*`)/i;

const SCANNER_TOOLS = /(sqlmap|nikto|acunetix|nmap|dirbuster|gobuster)/i;

function block(reason: string) {
  return new NextResponse(`Blocked: ${reason}`, {
    status: 403,
  });
}

const ALLOWED_API_DOMAINS = [
  `${process.env.API_URL}`,
  "api.com",
  "localhost:3000",
];

export function middleware(req: NextRequest) {
  const url = req.nextUrl.clone();
  const userAgent = req.headers.get("user-agent") || "";

  const host = req.headers.get("host") || "";

  if (ALLOWED_API_DOMAINS.some((domain) => host.includes(domain))) {
    return NextResponse.next();
  }

  if (SCANNER_TOOLS.test(userAgent)) {
    return block("Security scanner detected");
  }

  for (const [key, value] of url.searchParams.entries()) {
    if (XSS_PATTERN.test(value)) {
      return block(`XSS detected in ${key}`);
    }

    if (SQL_PATTERN.test(value)) {
      return block(`SQL Injection detected in ${key}`);
    }

    if (PATH_TRAVERSAL.test(value)) {
      return block(`Path traversal detected in ${key}`);
    }

    if (CMD_INJECTION.test(value)) {
      return block(`Command injection detected in ${key}`);
    }
  }

  const path = url.pathname;

  if (PATH_TRAVERSAL.test(path)) {
    return block("Path traversal detected in URL");
  }

  const response = NextResponse.next();

  response.headers.set(
    "Content-Security-Policy",
    "default-src 'self'; img-src 'self' data:; script-src 'self'; style-src 'self' 'unsafe-inline'; object-src 'none'",
  );

  response.headers.set("X-Frame-Options", "DENY");

  response.headers.set("X-Content-Type-Options", "nosniff");

  response.headers.set("X-XSS-Protection", "1; mode=block");

  response.headers.set(
    "Strict-Transport-Security",
    "max-age=63072000; includeSubDomains; preload",
  );

  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
