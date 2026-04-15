"use client"

import { useState, useRef, useEffect } from "react"
import { FileList, DocumentFile } from "@/components/document-viewer/file-list"
import { DocumentPreview } from "@/components/document-viewer/document-preview"
import { Button } from "@/components/ui/button"
import {
  FileUp,
  Search,
  PanelLeftClose,
  PanelLeft,
  Download,
  Maximize2,
  FileText,
  Upload,
} from "lucide-react"
import { cn } from "@/lib/utils"

export default function DocumentViewer() {
  const [files, setFiles] = useState<DocumentFile[]>([])
  const [selectedFile, setSelectedFile] = useState<DocumentFile | null>(null)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [loading, setLoading] = useState(true)
  const fileInputRef = useRef<HTMLInputElement>(null)

  function fetchFiles() {
      setLoading(true)
      fetch("/api/files")
        .then((res) => res.json())
        .then((data) => {
          if (Array.isArray(data)) {
            setFiles(data)
            if (data.length > 0 && !selectedFile) {
              setSelectedFile(data[0])
            }
          }
        })
        .catch(console.error)
        .finally(() => setLoading(false))
    }

  useEffect(() => {
    fetchFiles()
  }, [])

  const filteredFiles = files.filter((file) =>
    file.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFiles = e.target.files
    if (!uploadedFiles || uploading) return
    await processFiles(uploadedFiles)
    e.target.value = ""
  }

  // Extract basename from a path or URL to get just the filename
  const getBasename = (pathOrUrl: string): string => {
    return pathOrUrl.split("/").pop()?.split("?")[0] || pathOrUrl
  }

  const getFileType = (filename: string): DocumentFile["type"] => {
    // Use basename only so full URLs don't confuse the extension detection
    const basename = getBasename(filename)
    const ext = basename.split(".").pop()?.toLowerCase()
    const typeMap: Record<string, DocumentFile["type"]> = {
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

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + " B"
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB"
    return (bytes / (1024 * 1024)).toFixed(1) + " MB"
  }

  // Add a remote URL document (e.g. from MinIO) directly by URL
  const addRemoteDocument = (url: string) => {
    const basename = getBasename(url)
    const fileType = getFileType(basename)
    const newFile: DocumentFile = {
      id: Date.now().toString() + Math.random(),
      name: basename,
      type: fileType,
      size: "Remote",
      url: url,
      // content is intentionally left undefined — TextViewer/CSVViewer will fetch it
    }
    setFiles((prev) => [newFile, ...prev])
    setSelectedFile(newFile)
  }

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const droppedFiles = e.dataTransfer.files
    if (droppedFiles.length > 0 && !uploading) {
      await processFiles(droppedFiles)
    }
  }

  const processFiles = async (uploadedFiles: FileList) => {
    setUploading(true)
    setUploadProgress(0)

    const totalFiles = uploadedFiles.length

    for (let i = 0; i < totalFiles; i++) {
      const file = uploadedFiles[i]
      const fileType = getFileType(file.name)

      try {
        const formData = new FormData()
        formData.append("file", file)

        const response = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        })

        const result = await response.json()

        if (!response.ok) {
          throw new Error(result.error || "Upload failed")
        }

        const newFile: DocumentFile = {
          id: Date.now().toString() + Math.random(),
          name: file.name,
          type: fileType,
          size: formatFileSize(file.size),
          url: result.url,
        }
        setFiles((prev) => [newFile, ...prev])
        setSelectedFile(newFile)
        setUploadProgress(Math.round(((i + 1) / totalFiles) * 100))
      } catch (error) {
        console.error("Failed to upload file:", error)
      }
    }

    setUploading(false)
    setUploadProgress(0)
    fetchFiles()
  }

  return (
    <div
      className="h-screen flex flex-col bg-background relative"
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* Drag overlay */}
      {(isDragging || uploading) && (
        <div className="absolute inset-0 z-50 bg-background/90 backdrop-blur-sm flex items-center justify-center">
          <div className="flex flex-col items-center gap-4 p-8 border-2 border-dashed border-primary rounded-2xl bg-card">
            <Upload className={cn("size-16 text-primary", uploading && "animate-pulse")} />
            <p className="text-xl font-semibold text-foreground">
              {uploading ? "Uploading to server..." : "Drop files here to upload"}
            </p>
            <p className="text-sm text-muted-foreground">Supports PDF, DOC, PPT, CSV, Excel, Images, Videos, and more</p>
            {uploading && (
              <div className="w-48 h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            )}
          </div>
        </div>
      )}

      {/* Header */}
      <header className="h-14 border-b border-border bg-card flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-muted-foreground hover:text-foreground"
          >
            {sidebarOpen ? <PanelLeftClose className="size-5" /> : <PanelLeft className="size-5" />}
          </Button>
          <div className="flex items-center gap-2">
            <FileText className="size-6 text-primary" />
            <span className="font-semibold text-lg text-foreground">DocView</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {uploading && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-24 h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
              <span>{uploadProgress}%</span>
            </div>
          )}
          <input
            ref={fileInputRef}
            type="file"
            onChange={handleFileUpload}
            className="hidden"
            multiple
            accept=".pdf,.txt,.doc,.docx,.ppt,.pptx,.csv,.xls,.xlsx,.jpg,.jpeg,.png,.gif,.webp,.svg,.mp4,.webm,.mov,.avi,.js,.ts,.json,.html,.css,.py"
          />
          <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()} disabled={uploading} className="gap-2">
            <FileUp className="size-4" />
            {uploading ? "Uploading..." : "Upload"}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleFullscreen}
            className="text-muted-foreground hover:text-foreground"
          >
            <Maximize2 className="size-4" />
          </Button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <aside
          className={cn(
            "bg-sidebar border-r border-sidebar-border flex flex-col transition-all duration-300",
            sidebarOpen ? "w-72" : "w-0 overflow-hidden"
          )}
        >
          <div className="p-3 border-b border-sidebar-border">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search files..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-sm bg-sidebar-accent rounded-lg text-sidebar-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div className="px-4 py-2 text-xs text-muted-foreground">
            {loading ? "Loading..." : `${filteredFiles.length} files`}
          </div>

          <div className="flex-1 overflow-y-auto px-2 pb-4">
            {loading ? (
              <div className="flex items-center justify-center h-32 text-muted-foreground">
                Loading files...
              </div>
            ) : (
              <FileList files={filteredFiles} selectedFile={selectedFile} onSelectFile={setSelectedFile} />
            )}
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 flex flex-col overflow-hidden">
          {selectedFile && (
            <div className="h-12 border-b border-border bg-card/50 flex items-center justify-between px-4 shrink-0">
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-foreground truncate max-w-md">{selectedFile.name}</span>
                <span className="text-xs text-muted-foreground px-2 py-0.5 bg-muted rounded">
                  {selectedFile.type.toUpperCase()}
                </span>
                <span className="text-xs text-muted-foreground">{selectedFile.size}</span>
              </div>
              {selectedFile.url && (
                <a href={selectedFile.url} download={selectedFile.name} target="_blank" rel="noopener noreferrer">
                  <Button variant="ghost" size="sm" className="gap-2">
                    <Download className="size-4" />
                    Download
                  </Button>
                </a>
              )}
            </div>
          )}

          <div className="flex-1 min-h-0 bg-muted/30">
            <DocumentPreview file={selectedFile} />
          </div>
        </main>
      </div>
    </div>
  )
}
