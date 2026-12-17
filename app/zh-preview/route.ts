import { NextResponse } from "next/server";

// Private preview toggle for the in-progress Chinese pages.
//   /zh-preview       → sets the `zhpreview` cookie and opens /zh (reviewers only)
//   /zh-preview?off   → clears the cookie and returns to the English homepage
// The public still gets /zh → English until Chinese is switched on for real.
export function GET(request: Request) {
  const off = new URL(request.url).searchParams.get("off") !== null;
  const res = NextResponse.redirect(new URL(off ? "/" : "/zh", request.url));
  res.cookies.set("zhpreview", off ? "" : "1", {
    path: "/",
    maxAge: off ? 0 : 60 * 60 * 24 * 14, // 2 weeks
    httpOnly: false,
    sameSite: "lax",
  });
  return res;
}
