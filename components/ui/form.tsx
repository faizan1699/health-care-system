"use client"

import * as React from "react"
import type { Control, FieldPath, FieldValues } from "react-hook-form"
import { useController } from "react-hook-form"
import { Label } from "./label"
import { Input, type InputProps } from "./input"
import { Textarea, type TextareaProps } from "./textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./select"
import { Checkbox } from "./checkbox"
import { Switch } from "./switch"
import { cn } from "@/lib/utils"

function FormFieldWrapper({
  label,
  description,
  required,
  error,
  children,
}: {
  label?: string
  description?: string
  required?: boolean
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-2">
      {label && (
        <Label>
          {label}
          {required && <span className="ml-1 text-destructive">*</span>}
        </Label>
      )}
      {children}
      {description && !error && <p className="text-xs text-muted-foreground">{description}</p>}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  )
}

interface FormFieldProps<T extends FieldValues> {
  control: Control<T>
  name: FieldPath<T>
  label?: string
  description?: string
  required?: boolean
}

export function FormInput<T extends FieldValues>({
  control,
  name,
  label,
  description,
  required,
  ...props
}: FormFieldProps<T> & InputProps) {
  const { field, fieldState } = useController({ control, name })
  return (
    <FormFieldWrapper label={label} description={description} required={required} error={fieldState.error?.message}>
      <Input {...field} {...props} id={name} />
    </FormFieldWrapper>
  )
}

export function FormPassword<T extends FieldValues>({
  control,
  name,
  label,
  description,
  required,
  ...props
}: FormFieldProps<T> & Omit<InputProps, "type">) {
  const [show, setShow] = React.useState(false)
  const { field, fieldState } = useController({ control, name })
  return (
    <FormFieldWrapper label={label} description={description} required={required} error={fieldState.error?.message}>
      <div className="relative">
        <Input {...field} {...props} id={name} type={show ? "text" : "password"} />
        <button
          type="button"
          onClick={() => setShow(!show)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground hover:text-foreground"
        >
          {show ? "Hide" : "Show"}
        </button>
      </div>
    </FormFieldWrapper>
  )
}

export function FormTextarea<T extends FieldValues>({
  control,
  name,
  label,
  description,
  required,
  ...props
}: FormFieldProps<T> & TextareaProps) {
  const { field, fieldState } = useController({ control, name })
  return (
    <FormFieldWrapper label={label} description={description} required={required} error={fieldState.error?.message}>
      <Textarea {...field} {...props} id={name} />
    </FormFieldWrapper>
  )
}

export function FormSelect<T extends FieldValues>({
  control,
  name,
  label,
  description,
  required,
  placeholder,
  options,
}: FormFieldProps<T> & { placeholder?: string; options: { value: string; label: string }[] }) {
  const { field, fieldState } = useController({ control, name })
  return (
    <FormFieldWrapper label={label} description={description} required={required} error={fieldState.error?.message}>
      <Select onValueChange={field.onChange} value={field.value || ""}>
        <SelectTrigger>
          <SelectValue placeholder={placeholder || "Select..."} />
        </SelectTrigger>
        <SelectContent>
          {options.map((opt) => (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </FormFieldWrapper>
  )
}

export function FormCheckbox<T extends FieldValues>({
  control,
  name,
  label,
  description,
}: FormFieldProps<T>) {
  const { field, fieldState } = useController({ control, name })
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <Checkbox id={name} checked={field.value} onCheckedChange={field.onChange} />
        {label && (
          <Label htmlFor={name} className="text-sm font-normal">
            {label}
          </Label>
        )}
      </div>
      {description && <p className="text-xs text-muted-foreground">{description}</p>}
      {fieldState.error && <p className="text-xs text-destructive">{fieldState.error.message}</p>}
    </div>
  )
}

export function FormSwitch<T extends FieldValues>({
  control,
  name,
  label,
  description,
}: FormFieldProps<T>) {
  const { field, fieldState } = useController({ control, name })
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <Switch id={name} checked={field.value} onCheckedChange={field.onChange} />
        {label && (
          <Label htmlFor={name} className="text-sm font-normal">
            {label}
          </Label>
        )}
      </div>
      {description && <p className="text-xs text-muted-foreground">{description}</p>}
      {fieldState.error && <p className="text-xs text-destructive">{fieldState.error.message}</p>}
    </div>
  )
}

export function FormPhone<T extends FieldValues>({
  control,
  name,
  label,
  description,
  required,
  ...props
}: FormFieldProps<T> & Omit<InputProps, "type">) {
  const { field, fieldState } = useController({ control, name })

  const formatPhone = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 10)
    if (digits.length <= 3) return digits
    if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`
  }

  return (
    <FormFieldWrapper label={label} description={description} required={required} error={fieldState.error?.message}>
      <Input
        {...field}
        {...props}
        id={name}
        type="tel"
        value={formatPhone(field.value || "")}
        onChange={(e) => field.onChange(e.target.value.replace(/\D/g, "").slice(0, 10))}
        placeholder="(555) 123-4567"
      />
    </FormFieldWrapper>
  )
}

export function FormOTP<T extends FieldValues>({
  control,
  name,
  label,
  description,
  length = 6,
}: FormFieldProps<T> & { length?: number }) {
  const { field, fieldState } = useController({ control, name })
  const [values, setValues] = React.useState<string[]>(Array(length).fill(""))
  const inputsRef = React.useRef<(HTMLInputElement | null)[]>([])

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return
    const newValues = [...values]
    newValues[index] = value
    setValues(newValues)
    field.onChange(newValues.join(""))

    if (value && index < length - 1) {
      inputsRef.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !values[index] && index > 0) {
      inputsRef.current[index - 1]?.focus()
    }
  }

  return (
    <FormFieldWrapper label={label} description={description} error={fieldState.error?.message}>
      <div className="flex gap-2 justify-center">
        {Array.from({ length }).map((_, i) => (
          <input
            key={i}
            ref={(el) => { inputsRef.current[i] = el }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={values[i]}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            className="h-12 w-10 rounded-md border border-input bg-transparent text-center text-lg shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          />
        ))}
      </div>
    </FormFieldWrapper>
  )
}
