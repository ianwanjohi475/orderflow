export { default } from "next-auth/middleware";

// Protect every /app route; unauthenticated visitors are redirected to
// /login (configured via authOptions.pages) with a callbackUrl back here.
export const config = {
  matcher: ["/app/:path*"],
};
