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

function getMimeType(fileName: string): string {
  const ext = fileName.split(".").pop()?.toLowerCase()
  const mimeTypes: Record<string, string> = {
    pdf: "application/pdf",
    txt: "text/plain",
    doc: "application/msword",
    docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ppt: "application/vnd.ms-powerpoint",
    pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    csv: "text/csv",
    xls: "application/vnd.ms-excel",
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    png: "image/png",
    gif: "image/gif",
    webp: "image/webp",
    svg: "image/svg+xml",
    mp4: "video/mp4",
    webm: "video/webm",
    mov: "video/quicktime",
  }
  return mimeTypes[ext || ""] || "application/octet-stream"
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const filePath = searchParams.get("path")

  if (!filePath) {
    return NextResponse.json({ error: "File path is required" }, { status: 400 })
  }

  try {
    const stat = await minioClient.statObject(BUCKET, filePath)
    const mimeType = getMimeType(filePath)
    
    const stream = await minioClient.getObject(BUCKET, filePath)
    
    const headers = new Headers()
    headers.set("Content-Type", mimeType)
    headers.set("Content-Disposition", `inline; filename="${filePath}"`)
    headers.set("Content-Length", stat.size.toString())
    headers.set("Cache-Control", "public, max-age=3600")

    return new NextResponse(stream as any, { headers })
  } catch (error) {
    console.error("Failed to stream file:", error)
    return NextResponse.json({ error: "Failed to access file" }, { status: 500 })
  }
}