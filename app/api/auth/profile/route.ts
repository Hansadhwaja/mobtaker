import { NextRequest, NextResponse } from "next/server"

export async function PUT(request: NextRequest) {
  try {
    const API_BASE_URL = process.env.API_BASE_URL

    if (!API_BASE_URL) {
      return NextResponse.json(
        { success: false, message: "API configuration is missing." },
        { status: 500 }
      )
    }

    const tokenName = process.env.ACCESS_TOKEN
    const accessToken = tokenName
      ? request.cookies.get(tokenName)?.value
      : undefined

    if (!accessToken) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      )
    }

    const body = await request.json()

    const response = await fetch(
      `${API_BASE_URL.replace(/\/$/, "")}/api/auth/profile`,
      {
        method: "PUT",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify(body),
        cache: "no-store",
      }
    )

    const data = await response.json()

    return NextResponse.json(data, { status: response.status })
  } catch {
    return NextResponse.json(
      { success: false, message: "Something went wrong. Please try again." },
      { status: 500 }
    )
  }
}
