"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface RichTextEditorProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  minHeight?: number
  className?: string
}

export function RichTextEditor({
  value,
  onChange,
  placeholder = "Write something...",
  minHeight = 200,
  className,
}: RichTextEditorProps) {
  const editorRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== value) {
      editorRef.current.innerHTML = value
    }
  }, [value])

  const execCommand = (command: string, value?: string) => {
    document.execCommand(command, false, value)
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML)
    }
  }

  const handleInput = () => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML)
    }
  }

  const ToolbarButton = ({
    command,
    value,
    icon,
    label,
  }: {
    command: string
    value?: string
    icon: React.ReactNode
    label: string
  }) => (
    <button
      type="button"
      onMouseDown={(e) => {
        e.preventDefault()
        execCommand(command, value)
      }}
      className="inline-flex h-8 w-8 items-center justify-center rounded hover:bg-accent text-sm"
      title={label}
    >
      {icon}
    </button>
  )

  return (
    <div className={cn("rounded-md border", className)}>
      <div className="flex flex-wrap items-center gap-0.5 border-b bg-muted/50 p-1">
        <ToolbarButton command="bold" icon={<strong>B</strong>} label="Bold" />
        <ToolbarButton command="italic" icon={<em>I</em>} label="Italic" />
        <ToolbarButton command="underline" icon={<u>U</u>} label="Underline" />
        <span className="mx-1 h-5 w-px bg-border" />
        <ToolbarButton command="insertUnorderedList" icon="•" label="Bullet List" />
        <ToolbarButton command="insertOrderedList" icon="1." label="Numbered List" />
        <span className="mx-1 h-5 w-px bg-border" />
        <ToolbarButton command="formatBlock" value="h1" icon="H1" label="Heading 1" />
        <ToolbarButton command="formatBlock" value="h2" icon="H2" label="Heading 2" />
        <ToolbarButton command="formatBlock" value="p" icon="¶" label="Paragraph" />
      </div>
      <div
        ref={editorRef}
        contentEditable
        onInput={handleInput}
        className="prose prose-sm dark:prose-invert max-w-none p-3 focus:outline-none min-h-[200px]"
        style={{ minHeight }}
        data-placeholder={placeholder}
        suppressContentEditableWarning
      />
    </div>
  )
}
