import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { clePublique } from "./lib/cle";

function originesSupabase() {
  const brut = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!brut) return "";
  try {
    const url = new URL(brut);
    const socket = `${url.protocol === "https:" ? "wss:" : "ws:"}//${url.host}`;
    return `${url.origin} ${socket}`;
  } catch {
    return "";
  }
}

function politique(nonce: string, https: boolean) {
  const dev = process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : "";
  const connect = `connect-src 'self' ${originesSupabase()}`.trim();
  const lignes = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${dev}`,
    `style-src 'self' 'nonce-${nonce}'`,
    "img-src 'self' blob: data:",
    "font-src 'self'",
    connect,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ];
  if (https) lignes.push("upgrade-insecure-requests");
  return lignes.join("; ");
}

function securiser(response: NextResponse, csp: string) {
  response.headers.set("Content-Security-Policy", csp);
  response.headers.set("Strict-Transport-Security", "max-age=63072000; includeSubDomains; preload");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  return response;
}

export async function proxy(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const csp = politique(nonce, request.nextUrl.protocol === "https:");
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", csp);
  requestHeaders.set("x-chemin", request.nextUrl.pathname);

  let response = NextResponse.next({ request: { headers: requestHeaders } });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const cle = clePublique();

  if (url && cle) {
    const supabase = createServerClient(url, cle, {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(liste) {
          liste.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request: { headers: requestHeaders } });
          liste.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        },
      },
    });
    try {
      await supabase.auth.getClaims();
    } catch {
      // Session illisible : la page reste publique.
    }
  }

  return securiser(response, csp);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)"],
};
