import { NextRequest, NextResponse } from "next/server"
import { Client } from "minio"

const minioClient = new Client({
  endPoint: process.env.NEXT_PUBLIC_MINIO_ENDPOINT || "localhost",
  port: parseInt(process.env.NEXT_PUBLIC_MINIO_PORT || "9000"),
  useSSL: process.env.NEXT_PUBLIC_MINIO_USESSL === "true",
  accessKey: process.env.NEXT_PUBLIC_MINIO_ACCESS_KEY || "",
  secretKey: process.env.NEXT_PUBLIC_MINIO_SECRET_KEY || "",
})

const BUCKET = process.env.NEXT_PUBLIC_MINIO_BUCKET || "documents"

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const file = formData.get("file") as File | null

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    const fileName = `${Date.now()}-${file.name}`

    await minioClient.putObject(
      BUCKET,
      fileName,
      buffer,
      file.size,
      { ContentType: file.type || "application/octet-stream" }
    )

    const protocol = process.env.NEXT_PUBLIC_MINIO_USESSL === "true" ? "https" : "http"
    const endpoint = process.env.NEXT_PUBLIC_MINIO_ENDPOINT || "localhost"
    const port = process.env.NEXT_PUBLIC_MINIO_PORT || "9000"
    const baseUrl = `${protocol}://${endpoint}:${port}/${BUCKET}`

    const url = `${baseUrl}/${fileName}`

    return NextResponse.json({ url, name: file.name })
  } catch (error) {
    console.error("Upload error:", error)
    return NextResponse.json({ error: "Upload failed" }, { status: 500 })
  }
}