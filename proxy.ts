import NextAuth from "next-auth";
import { authConfig } from "./auth.config";

export default NextAuth(authConfig).auth;

export const config = {
  matcher: ["/dashboard/:path*", "/profile/:path*"],
};


// import { auth } from "@/auth";
// import { NextResponse } from "next/server";

// export default auth((req) => {
//   const isLoggedIn = !!req.auth;

//   const isAdminRoute =
//     req.nextUrl.pathname.startsWith("/admin");

//   // User not logged in
//   if (!isLoggedIn && isAdminRoute) {
//     return NextResponse.redirect(
//       new URL("/login", req.url)
//     );
//   }

//   // Check admin role
//   if (
//     isAdminRoute &&
//     req.auth?.user?.role !== "ADMIN"
//   ) {
//     return NextResponse.redirect(
//       new URL("/", req.url)
//     );
//   }

//   return NextResponse.next();
// });

// export const config = {
//   matcher: ["/admin/:path*"],
// };