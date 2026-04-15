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

function getContentDisposition(fileName: string): string {
  return `inline; filename="${fileName}"`
}

function getFileType(fileName: string): string {
  const ext = fileName.split(".").pop()?.toLowerCase()
  const typeMap: Record<string, string> = {
    pdf: "pdf",
    txt: "text",
    doc: "doc",
    docx: "doc",
    ppt: "ppt",
    pptx: "ppt",
    csv: "csv",
    xls: "excel",
    xlsx: "excel",
    jpg: "image",
    jpeg: "image",
    png: "image",
    gif: "image",
    webp: "image",
    svg: "image",
    mp4: "video",
    webm: "video",
    mov: "video",
    avi: "video",
    js: "code",
    ts: "code",
    json: "code",
    html: "code",
    css: "code",
    py: "code",
  }
  return typeMap[ext || ""] || "text"
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return bytes + " B"
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB"
  return (bytes / (1024 * 1024)).toFixed(1) + " MB"
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const filePath = searchParams.get("path")

  if (filePath) {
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

  try {
    const objects = minioClient.listObjects(BUCKET, "", true)

    const files: Array<{
      id: string
      name: string
      type: string
      size: string
      path: string
    }> = []

    for await (const obj of objects) {
      const name = obj.name || ""
      if (name) {
        files.push({
          id: name,
          name: name,
          type: getFileType(name),
          size: obj.size ? formatFileSize(obj.size) : "Unknown",
          path: name,
        })
      }
    }

    files.sort((a, b) => b.name.localeCompare(a.name))

    return NextResponse.json(files)
  } catch (error) {
    console.error("Failed to list files:", error)
    return NextResponse.json({ error: "Failed to list files" }, { status: 500 })
  }
}