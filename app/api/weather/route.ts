import { NextResponse } from "next/server"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const lat = searchParams.get("lat") || "30.7046" // Default to Mohali latitude
  const lon = searchParams.get("lon") || "76.7179" // Default to Mohali longitude
  const apiKey = process.env.OPENWEATHER_API_KEY

  if (!apiKey) {
    return NextResponse.json({ error: "OpenWeatherMap API key not configured." }, { status: 500 })
  }

  try {
    const weatherRes = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`,
      { next: { revalidate: 600 } }, // Revalidate every 10 minutes
    )

    if (!weatherRes.ok) {
      const errorData = await weatherRes.json()
      throw new Error(`Failed to fetch weather data: ${errorData.message || weatherRes.statusText}`)
    }

    const weatherData = await weatherRes.json()
    return NextResponse.json(weatherData)
  } catch (error: any) {
    console.error("Error fetching weather data:", error)
    return NextResponse.json({ error: error.message || "Failed to fetch weather data." }, { status: 500 })
  }
}
