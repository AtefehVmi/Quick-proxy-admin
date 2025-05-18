export function middleware(request: any) {
  if (process.env.NODE_ENV === "development") {
    return;
  }
  const session = request.cookies.get("sessionid")?.value;
  const pathname = request.nextUrl.pathname;
  if (
    !session &&
    !pathname.startsWith("/sign-in") &&
    !pathname.startsWith("/sign-up")
  ) {
    return Response.redirect(new URL("/sign-in", request.url));
  }
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|.*\\.ico|.*\\.png$).*)"],
};
