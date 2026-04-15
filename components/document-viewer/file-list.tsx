"use client"

import { cn } from "@/lib/utils"
import {
  FileText,
  FileImage,
  FileVideo,
  FileSpreadsheet,
  Presentation,
  File,
  FileCode,
  Download,
} from "lucide-react"

export interface DocumentFile {
  id: string
  name: string
  type: "pdf" | "text" | "doc" | "ppt" | "csv" | "excel" | "image" | "video" | "code"
  size: string
  url?: string
  path?: string
  content?: string
}

interface FileListProps {
  files: DocumentFile[]
  selectedFile: DocumentFile | null
  onSelectFile: (file: DocumentFile) => void
}

const fileIcons = {
  pdf: FileText,
  text: FileCode,
  doc: FileText,
  ppt: Presentation,
  csv: FileSpreadsheet,
  excel: FileSpreadsheet,
  image: FileImage,
  video: FileVideo,
  code: FileCode,
}

const fileColors = {
  pdf: "text-red-400",
  text: "text-gray-400",
  doc: "text-blue-400",
  ppt: "text-orange-400",
  csv: "text-green-400",
  excel: "text-emerald-400",
  image: "text-pink-400",
  video: "text-purple-400",
  code: "text-yellow-400",
}

export function FileList({ files, selectedFile, onSelectFile }: FileListProps) {
  return (
    <div className="flex flex-col gap-1">
      {files.map((file) => {
        const Icon = fileIcons[file.type] || File
        const color = fileColors[file.type] || "text-muted-foreground"
        const isSelected = selectedFile?.id === file.id

        return (
          <button
            key={file.id}
            onClick={() => onSelectFile(file)}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all",
              "hover:bg-sidebar-accent",
              isSelected && "bg-sidebar-accent border-l-2 border-primary"
            )}
          >
            <Icon className={cn("size-5 shrink-0", color)} />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-sidebar-foreground truncate">
                {file.name}
              </p>
              <p className="text-xs text-muted-foreground">{file.size}</p>
            </div>
          </button>
        )
      })}
    </div>
  )
}
