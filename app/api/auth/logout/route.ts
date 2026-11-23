import { NextResponse } from "next/server"

export async function POST() {
  const cookieName = process.env.ACCESS_TOKEN

  if (!cookieName) {
    return NextResponse.json(
      { success: false, message: "ACCESS_TOKEN is not defined" },
      { status: 500 }
    )
  }

  const response = NextResponse.json({
    success: true,
    message: "Logged out successfully",
  })

  response.cookies.set(cookieName, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  })

  return response
}
