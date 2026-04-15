"use client"

import { useState, useEffect } from "react"
import { DocumentFile } from "./file-list"
import { FileText, FileImage, FileVideo, Loader2 } from "lucide-react"

interface ViewerProps {
  file: DocumentFile
}

export function PDFViewer({ file }: ViewerProps) {
  if (!file.path) {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center bg-card rounded-lg border">
        <FileText className="size-16 text-muted-foreground mb-4" />
        <p className="text-foreground font-medium mb-2">Access Denied</p>
        <p className="text-sm text-muted-foreground">Unable to access this file. Check your MinIO credentials.</p>
      </div>
    )
  }

  return (
    <div className="flex-1 p-4">
      <iframe
        src={`/api/files?path=${encodeURIComponent(file.path)}`}
        className="w-full h-full border-0 rounded-lg"
        title={file.name}
      />
    </div>
  )
}

export function TextViewer({ file }: ViewerProps) {
  const [text, setText] = useState<string>(file.content || "")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (file.content) {
      setText(file.content)
      setLoading(false)
      setError(null)
      return
    }
    if (file.path) {
      setLoading(true)
      setError(null)
      fetch(`/api/files?path=${encodeURIComponent(file.path)}`)
        .then((res: Response) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`)
          return res.text()
        })
        .then((data: string) => {
          setText(data)
          setLoading(false)
        })
        .catch((err: Error) => {
          setError(`Failed to load: ${err.message}`)
          setLoading(false)
        })
    }
  }, [file.id, file.path, file.content])

  if (loading) {
    return (
      <div className="h-full w-full flex items-center justify-center">
        <Loader2 className="size-8 text-primary animate-spin" />
        <span className="ml-3 text-muted-foreground">Loading document...</span>
      </div>
    )
  }

  if (error) {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center gap-3">
        <FileText className="size-12 text-destructive" />
        <p className="text-destructive font-medium">{error}</p>
        {file.path && (
          <a href={`/api/files?path=${encodeURIComponent(file.path)}`} target="_blank" rel="noopener noreferrer" className="text-sm text-primary underline">
            Open in new tab
          </a>
        )}
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-auto p-6">
      <pre className="whitespace-pre-wrap font-mono text-sm text-foreground leading-relaxed bg-card p-6 rounded-lg border">
        {text || "(empty file)"}
      </pre>
    </div>
  )
}

export function ImageViewer({ file }: ViewerProps) {
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  if (!file.path) {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center bg-card rounded-lg border">
        <FileImage className="size-16 text-muted-foreground mb-4" />
        <p className="text-foreground font-medium mb-2">Access Denied</p>
        <p className="text-sm text-muted-foreground">Unable to access this file. Check your MinIO credentials.</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center bg-card rounded-lg border">
        <FileImage className="size-16 text-destructive mb-4" />
        <p className="text-destructive font-medium mb-2">Failed to load image</p>
        <p className="text-sm text-muted-foreground mb-4">{error}</p>
        <a href={`/api/files?path=${encodeURIComponent(file.path)}`} target="_blank" rel="noopener noreferrer" className="text-sm text-primary underline">
          Open in new tab
        </a>
      </div>
    )
  }

  return (
    <div className="h-full w-full flex items-center justify-center p-6 overflow-auto">
      {loading && (
        <Loader2 className="size-8 text-primary animate-spin absolute" />
      )}
      <img
        src={`/api/files?path=${encodeURIComponent(file.path)}`}
        alt={file.name}
        className="max-w-full max-h-full object-contain rounded-lg shadow-lg"
        onLoad={() => { setLoading(false); setError(null) }}
        onError={() => { setLoading(false); setError("Unable to load image") }}
        style={{ display: loading ? "none" : "block" }}
      />
    </div>
  )
}

export function VideoViewer({ file }: ViewerProps) {
  const [error, setError] = useState<string | null>(null)

  if (!file.path) {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center bg-card rounded-lg border">
        <FileVideo className="size-16 text-muted-foreground mb-4" />
        <p className="text-foreground font-medium mb-2">Access Denied</p>
        <p className="text-sm text-muted-foreground">Unable to access this file. Check your MinIO credentials.</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center bg-card rounded-lg border">
        <FileVideo className="size-16 text-destructive mb-4" />
        <p className="text-destructive font-medium mb-2">Failed to load video</p>
        <p className="text-sm text-muted-foreground mb-4">{error}</p>
        <a href={`/api/files?path=${encodeURIComponent(file.path)}`} target="_blank" rel="noopener noreferrer" className="text-sm text-primary underline">
          Open in new tab
        </a>
      </div>
    )
  }

  return (
    <div className="h-full w-full flex items-center justify-center p-6">
      <video
        src={`/api/files?path=${encodeURIComponent(file.path)}`}
        controls
        className="max-w-full max-h-full rounded-lg shadow-lg"
        onError={() => setError("Unable to load video")}
      >
        Your browser does not support the video tag.
      </video>
    </div>
  )
}

export function CSVViewer({ file }: ViewerProps) {
  const [text, setText] = useState<string>(file.content || "")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (file.content) { setText(file.content); setError(null); return }
    if (file.path) {
      setLoading(true)
      setError(null)
      fetch(`/api/files?path=${encodeURIComponent(file.path)}`)
        .then((r: Response) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.text() })
        .then((d: string) => { setText(d); setLoading(false) })
        .catch((err: Error) => { setError(err.message); setLoading(false) })
    }
  }, [file.id, file.path, file.content])

  if (loading) return <div className="h-full w-full flex items-center justify-center"><Loader2 className="size-8 text-primary animate-spin" /></div>

  if (error) return (
    <div className="h-full w-full flex flex-col items-center justify-center gap-3">
      <FileText className="size-12 text-destructive" />
      <p className="text-destructive font-medium">Failed to load: {error}</p>
      {file.path && <a href={`/api/files?path=${encodeURIComponent(file.path)}`} target="_blank" rel="noopener noreferrer" className="text-sm text-primary underline">Open in new tab</a>}
    </div>
  )

  const rows = text.split("\n").filter(Boolean).map((row: string) => row.split(","))
  const headers = rows[0] || []
  const data = rows.slice(1)

  return (
    <div className="flex-1 overflow-auto p-6">
      <div className="bg-card rounded-lg border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/50">
            <tr>{headers.map((h: string, i: number) => <th key={i} className="px-4 py-3 text-left font-semibold text-foreground border-b">{h.trim()}</th>)}</tr>
          </thead>
          <tbody>
            {data.map((row: string[], i: number) => (
              <tr key={i} className="hover:bg-muted/30 transition-colors">
                {row.map((cell: string, j: number) => <td key={j} className="px-4 py-3 text-muted-foreground border-b border-border/50">{cell.trim()}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export function ExcelViewer({ file }: ViewerProps) {
  const [XLSXModule, setXLSXModule] = useState<any>(null)
  const [rows, setRows] = useState<string[][]>([])
  const [sheetNames, setSheetNames] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!file.path) return
    setLoading(true)
    const path = file.path
    if (!path) { setLoading(false); return }
    import("xlsx").then((mod) => {
      setXLSXModule(mod)
      fetch(`/api/files?path=${encodeURIComponent(path)}`)
        .then((r: Response) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.arrayBuffer() })
        .then((buffer: ArrayBuffer) => {
          const workbook = mod.read(new Uint8Array(buffer), { type: "array" })
          setSheetNames(workbook.SheetNames)
          const firstSheet = workbook.Sheets[workbook.SheetNames[0]]
          const data = mod.utils.sheet_to_json<string[]>(firstSheet, { header: 1 })
          setRows(data.map((row: any) => row.map((cell: any) => String(cell ?? ""))))
          setLoading(false)
        })
        .catch((err: Error) => { setError(err.message); setLoading(false) })
    })
  }, [file.id, file.path])

  if (!file.path) {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center bg-card rounded-lg border">
        <FileText className="size-16 text-muted-foreground mb-4" />
        <p className="text-foreground font-medium mb-2">Access Denied</p>
        <p className="text-sm text-muted-foreground">Unable to access this file. Check your MinIO credentials.</p>
      </div>
    )
  }

  if (loading) return <div className="h-full w-full flex items-center justify-center"><Loader2 className="size-8 text-primary animate-spin" /></div>
  if (error) return <div className="h-full w-full flex flex-col items-center justify-center gap-3"><FileText className="size-12 text-destructive" /><p className="text-destructive font-medium">{error}</p></div>

  const headers = rows[0] || []
  const data = rows.slice(1)

  return (
    <div className="flex-1 overflow-auto p-6">
      {sheetNames.length > 1 && (
        <div className="mb-4 flex gap-2">
          {sheetNames.map((name) => (
            <span key={name} className="px-3 py-1 bg-muted rounded text-sm">{name}</span>
          ))}
        </div>
      )}
      <div className="bg-card rounded-lg border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-emerald-500/10">
            <tr>{headers.map((h: string, i: number) => <th key={i} className="px-4 py-3 text-left font-semibold text-foreground border-b border-emerald-500/20">{h}</th>)}</tr>
          </thead>
          <tbody>
            {data.map((row: string[], i: number) => (
              <tr key={i} className="hover:bg-muted/30">
                {row.map((cell: string, j: number) => <td key={j} className="px-4 py-3 text-muted-foreground border-b border-border/50">{cell}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export function DocViewer({ file }: ViewerProps) {
  const [html, setHtml] = useState<string>("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const path = file.path
    if (!path) return
    setLoading(true)
    import("mammoth").then((mod) => {
      fetch(`/api/files?path=${encodeURIComponent(path)}`)
        .then((r: Response) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.arrayBuffer() })
        .then((buffer: ArrayBuffer) => mod.convertToHtml({ arrayBuffer: buffer }))
        .then((result: { value: string }) => { setHtml(result.value); setLoading(false) })
        .catch((err: Error) => { setError(err.message); setLoading(false) })
    })
  }, [file.id, file.path])

  if (!file.path) {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center bg-card rounded-lg border">
        <FileText className="size-16 text-muted-foreground mb-4" />
        <p className="text-foreground font-medium mb-2">Access Denied</p>
        <p className="text-sm text-muted-foreground">Unable to access this file. Check your MinIO credentials.</p>
      </div>
    )
  }

  if (loading) return <div className="h-full w-full flex items-center justify-center"><Loader2 className="size-8 text-primary animate-spin" /></div>
  if (error) return <div className="h-full w-full flex flex-col items-center justify-center gap-3"><FileText className="size-12 text-destructive" /><p className="text-destructive font-medium">{error}</p></div>

  return (
    <div className="flex-1 overflow-auto p-6">
      <div className="bg-card rounded-lg border p-8 max-w-4xl mx-auto shadow-sm">
        <div className="prose prose-invert prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </div>
  )
}

export function PPTViewer({ file }: ViewerProps) {
  if (!file.path) {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center bg-card rounded-lg border">
        <FileText className="size-16 text-muted-foreground mb-4" />
        <p className="text-foreground font-medium mb-2">Access Denied</p>
        <p className="text-sm text-muted-foreground">Unable to access this file. Check your MinIO credentials.</p>
      </div>
    )
  }

  return (
    <div className="h-full w-full flex flex-col items-center justify-center gap-4 p-6">
      <FileText className="size-16 text-muted-foreground" />
      <p className="text-lg font-medium text-foreground">PowerPoint Presentation</p>
      <p className="text-sm text-muted-foreground text-center">
        Preview not available for this file type.<br />
        Please download to view.
      </p>
      <a
        href={`/api/files?path=${encodeURIComponent(file.path)}`}
        download={file.name}
        className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
      >
        Download File
      </a>
    </div>
  )
}

export function CodeViewer({ file }: ViewerProps) {
  if (!file.path) {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center bg-card rounded-lg border">
        <FileText className="size-16 text-muted-foreground mb-4" />
        <p className="text-foreground font-medium mb-2">Access Denied</p>
        <p className="text-sm text-muted-foreground">Unable to access this file. Check your MinIO credentials.</p>
      </div>
    )
  }

  return (
    <div className="h-full w-full flex flex-col items-center justify-center gap-4 p-6">
      <FileText className="size-16 text-muted-foreground" />
      <p className="text-lg font-medium text-foreground">Code File</p>
      <p className="text-sm text-muted-foreground text-center">
        This file type cannot be previewed directly.<br />
        Please download to view.
      </p>
      <a
        href={`/api/files?path=${encodeURIComponent(file.path)}`}
        download={file.name}
        className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
      >
        Download File
      </a>
    </div>
  )
}
