"use client"

import * as React from "react"
import { Search, X } from "lucide-react"
import { Input } from "./input"
import { Button } from "./button"
import { cn } from "@/lib/utils"
import { DEBOUNCE_DELAY, SEARCH_DEBOUNCE_DELAY } from "@/lib/constants"

interface SearchInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  value: string
  onChange: (value: string) => void
  debounceMs?: number
  placeholder?: string
}

export function SearchInput({
  value,
  onChange,
  debounceMs = SEARCH_DEBOUNCE_DELAY,
  placeholder = "Search...",
  className,
  ...props
}: SearchInputProps) {
  const [localValue, setLocalValue] = React.useState(value)

  React.useEffect(() => {
    setLocalValue(value)
  }, [value])

  React.useEffect(() => {
    const timer = setTimeout(() => {
      if (localValue !== value) {
        onChange(localValue)
      }
    }, debounceMs)
    return () => clearTimeout(timer)
  }, [localValue, debounceMs, onChange, value])

  return (
    <div className={cn("relative", className)}>
      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
      <Input
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
        placeholder={placeholder}
        className="pl-8 pr-8"
        {...props}
      />
      {localValue && (
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-0 top-0 h-9 w-9"
          onClick={() => {
            setLocalValue("")
            onChange("")
          }}
        >
          <X className="h-4 w-4" />
        </Button>
      )}
    </div>
  )
}
