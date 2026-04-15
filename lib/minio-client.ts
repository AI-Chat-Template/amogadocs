import { Client } from "minio"

const minioClient = new Client({
  endPoint: process.env.NEXT_PUBLIC_MINIO_ENDPOINT || "localhost",
  port: parseInt(process.env.NEXT_PUBLIC_MINIO_PORT || "9000"),
  useSSL: process.env.NEXT_PUBLIC_MINIO_USESSL === "true",
  accessKey: process.env.NEXT_PUBLIC_MINIO_ACCESS_KEY || "",
  secretKey: process.env.NEXT_PUBLIC_MINIO_SECRET_KEY || "",
})

const BUCKET = process.env.NEXT_PUBLIC_MINIO_BUCKET || "documents"

export interface MinIOConfig {
  endpoint: string
  port: number
  useSSL: boolean
  accessKey: string
  secretKey: string
  bucket: string
}

export function getMinIOConfig(): MinIOConfig {
  return {
    endpoint: process.env.NEXT_PUBLIC_MINIO_ENDPOINT || "localhost",
    port: parseInt(process.env.NEXT_PUBLIC_MINIO_PORT || "9000"),
    useSSL: process.env.NEXT_PUBLIC_MINIO_USESSL === "true",
    accessKey: process.env.NEXT_PUBLIC_MINIO_ACCESS_KEY || "",
    secretKey: process.env.NEXT_PUBLIC_MINIO_SECRET_KEY || "",
    bucket: BUCKET,
  }
}

export async function uploadToMinIO(
  file: File,
  onProgress?: (progress: number) => void
): Promise<string> {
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

  return `${baseUrl}/${fileName}`
}

export async function deleteFromMinIO(fileName: string): Promise<void> {
  await minioClient.removeObject(BUCKET, fileName)
}

export { minioClient }