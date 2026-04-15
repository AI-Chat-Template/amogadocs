"use client"

import { DocumentFile } from "./file-list"
import {
  PDFViewer,
  TextViewer,
  ImageViewer,
  VideoViewer,
  CSVViewer,
  ExcelViewer,
  DocViewer,
  PPTViewer,
  CodeViewer,
} from "./viewers"
import { FileQuestion } from "lucide-react"

interface DocumentPreviewProps {
  file: DocumentFile | null
}

export function DocumentPreview({ file }: DocumentPreviewProps) {
  if (!file) {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center text-muted-foreground">
        <FileQuestion className="size-16 mb-4 opacity-50" />
        <p className="text-lg font-medium">No document selected</p>
        <p className="text-sm">Select a file from the sidebar to preview</p>
      </div>
    )
  }

  const viewers: Record<string, React.ComponentType<{ file: DocumentFile }>> = {
    pdf: PDFViewer,
    text: TextViewer,
    image: ImageViewer,
    video: VideoViewer,
    csv: CSVViewer,
    excel: ExcelViewer,
    doc: DocViewer,
    ppt: PPTViewer,
    code: CodeViewer,
  }

  const Viewer = viewers[file.type] || TextViewer

  return (
    <div className="h-full w-full flex flex-col">
      <Viewer file={file} />
    </div>
  )
}
