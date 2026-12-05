import clientPromise from "@/lib/mongodb"

type GenerateBody = {
  url?: unknown
  shorturl?: unknown
}

export async function POST(request: Request) {
  let body: GenerateBody

  try {
    body = await request.json() as GenerateBody
  } catch {
    return Response.json(
      { success: false, error: true, message: "Invalid JSON request." },
      { status: 400 },
    )
  }

  if (
    typeof body.url !== "string" ||
    typeof body.shorturl !== "string" ||
    body.url.trim() === "" ||
    body.shorturl.trim() === ""
  ) {
    return Response.json(
      { success: false, error: true, message: "URL and short URL are required." },
      { status: 400 },
    )
  }

  const url = body.url.trim()
  const shorturl = body.shorturl.trim()

  try {
    new URL(url)
  } catch {
    return Response.json(
      { success: false, error: true, message: "Invalid URL." },
      { status: 400 },
    )
  }

  const client = await clientPromise
  const db = client.db("bitlinks")
  const collection = db.collection("url")

  const existing = await collection.findOne({ shorturl })
  if (existing) {
    return Response.json(
      { success: false, error: true, message: "That short URL is already in use." },
      { status: 409 },
    )
  }

  await collection.insertOne({ url, shorturl })

  return Response.json({
    success: true,
    error: false,
    message: "URL generated successfully.",
  })
}