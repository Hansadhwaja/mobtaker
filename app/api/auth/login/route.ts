import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const API_BASE_URL = process.env.API_BASE_URL
    const ACCESS_TOKEN_COOKIE = process.env.ACCESS_TOKEN

    if (!API_BASE_URL || !ACCESS_TOKEN_COOKIE) {
      throw new Error("Authentication environment variables are not configured")
    }

    const body = await request.json()

    const response = await fetch(
      `${API_BASE_URL.replace(/\/$/, "")}/api/auth/login`,
      {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
        cache: "no-store",
      }
    )

    const data = await response.json()

    if (!response.ok) {
      return NextResponse.json(
        {
          success: false,
          message: data.message || "Login failed",
        },
        { status: response.status }
      )
    }

    if (!data.token) {
      return NextResponse.json(
        {
          success: false,
          message: "Authentication token was not provided",
        },
        { status: 500 }
      )
    }

    const { token, ...responseData } = data

    const res = NextResponse.json(responseData)

    res.cookies.set(ACCESS_TOKEN_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    })

    return res
  } catch (error) {
    console.error("Login error:", error)

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong. Please try again.",
      },
      { status: 500 }
    )
  }
}