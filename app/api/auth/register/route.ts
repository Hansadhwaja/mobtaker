import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const apiBaseUrl = process.env.API_BASE_URL
    const authTokenName = process.env.ACCESS_TOKEN

    if (!apiBaseUrl || !authTokenName) {
      throw new Error("Authentication environment variables are missing")
    }

    const response = await fetch(`${apiBaseUrl}/api/auth/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      cache: "no-store",
    })

    const data = await response.json()

    if (!response.ok) {
      return NextResponse.json(data, {
        status: response.status,
      })
    }

    const res = NextResponse.json({
      success: data.success,
      message: data.message,
      user: data.user,
      quoteRequestsCount: data.quoteRequestsCount,
      quoteRequests: data.quoteRequests,
    })

    res.cookies.set(authTokenName, data.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    })

    return res
  } catch (error) {
    console.error("Registration error:", error)

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong.",
      },
      { status: 500 }
    )
  }
}