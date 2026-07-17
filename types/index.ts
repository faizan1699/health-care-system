export interface Organization {
  id: string
  name: string
  slug: string
  logo?: string | null
  domain?: string | null
  settings?: OrganizationSettings | null
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface OrganizationSettings {
  brandColor?: string
  darkMode?: boolean
  timezone?: string
  dateFormat?: string
  currency?: string
  locale?: string
}

export interface User {
  id: string
  email: string
  fullName: string
  avatarUrl?: string | null
  phone?: string | null
  organizationId: string
  departmentId?: string | null
  roleId: string
  isActive: boolean
  isMfaEnabled: boolean
  lastLoginAt?: string | null
  createdAt: string
  updatedAt: string
  deletedAt?: string | null
  organization?: Organization
  role?: Role
  department?: Department
}

export interface Role {
  id: string
  name: string
  slug: string
  description?: string | null
  organizationId: string
  isSystem: boolean
  permissions: Permission[]
  createdAt: string
  updatedAt: string
}

export interface Permission {
  id: string
  name: string
  slug: string
  module: string
  description?: string | null
  createdAt: string
}

export interface Department {
  id: string
  name: string
  slug: string
  description?: string | null
  organizationId: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface Patient {
  id: string
  organizationId: string
  firstName: string
  lastName: string
  dateOfBirth: string
  gender: "male" | "female" | "other"
  phone?: string | null
  email?: string | null
  address?: string | null
  bloodGroup?: string | null
  allergies?: string | null
  medicalHistory?: string | null
  emergencyContact?: string | null
  emergencyPhone?: string | null
  avatarUrl?: string | null
  isActive: boolean
  createdAt: string
  updatedAt: string
  deletedAt?: string | null
}

export interface Doctor {
  id: string
  organizationId: string
  userId?: string | null
  firstName: string
  lastName: string
  specialization: string
  licenseNumber: string
  phone: string
  email: string
  departmentId: string
  consultationFee: number
  availableDays: string[]
  availableTimeStart?: string | null
  availableTimeEnd?: string | null
  maxPatientsPerDay: number
  qualification: string
  experience: number
  bio?: string | null
  avatarUrl?: string | null
  isActive: boolean
  createdAt: string
  updatedAt: string
  deletedAt?: string | null
  department?: Department
  user?: User
}

export interface Appointment {
  id: string
  organizationId: string
  patientId: string
  doctorId: string
  departmentId: string
  date: string
  startTime: string
  endTime: string
  status: "scheduled" | "confirmed" | "in_progress" | "completed" | "cancelled" | "no_show"
  type: "in_person" | "video" | "phone"
  reason?: string | null
  notes?: string | null
  cancellationReason?: string | null
  createdById: string
  createdAt: string
  updatedAt: string
  patient?: Patient
  doctor?: Doctor
  department?: Department
  createdBy?: User
}

export interface PharmacyItem {
  id: string
  organizationId: string
  name: string
  genericName?: string | null
  category: string
  dosageForm: string
  strength: string
  manufacturer?: string | null
  price: number
  quantity: number
  reorderLevel: number
  batchNumber?: string | null
  expiryDate?: string | null
  requiresPrescription: boolean
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface InventoryItem {
  id: string
  organizationId: string
  name: string
  category: string
  quantity: number
  unit: string
  reorderLevel: number
  price: number
  supplier?: string | null
  location?: string | null
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface Invoice {
  id: string
  organizationId: string
  invoiceNumber: string
  patientId: string
  appointmentId?: string | null
  items: InvoiceItem[]
  subtotal: number
  tax: number
  discount: number
  total: number
  status: "draft" | "pending" | "paid" | "overdue" | "cancelled" | "refunded"
  dueDate?: string | null
  paidAt?: string | null
  paymentMethod?: string | null
  notes?: string | null
  createdById: string
  createdAt: string
  updatedAt: string
  patient?: Patient
  createdBy?: User
}

export interface InvoiceItem {
  id: string
  description: string
  quantity: number
  unitPrice: number
  total: number
}

export interface LabReport {
  id: string
  organizationId: string
  patientId: string
  doctorId: string
  appointmentId?: string | null
  testName: string
  testCategory: string
  result: string
  normalRange?: string | null
  status: "ordered" | "sample_collected" | "processing" | "completed" | "cancelled"
  sampleId?: string | null
  notes?: string | null
  performedById?: string | null
  reviewedById?: string | null
  completedAt?: string | null
  createdAt: string
  updatedAt: string
  patient?: Patient
  doctor?: Doctor
  performedBy?: User
  reviewedBy?: User
}

export interface Message {
  id: string
  organizationId: string
  senderId: string
  receiverId?: string | null
  conversationId?: string | null
  content: string
  attachments?: string[]
  isRead: boolean
  readAt?: string | null
  createdAt: string
  sender?: User
  receiver?: User
}

export interface Notification {
  id: string
  organizationId: string
  userId: string
  title: string
  message: string
  type: "info" | "success" | "warning" | "error"
  link?: string | null
  isRead: boolean
  readAt?: string | null
  createdAt: string
}

export interface AuditLog {
  id: string
  organizationId: string
  userId: string
  action: string
  entity: string
  entityId: string
  changes?: Record<string, unknown> | null
  ipAddress?: string | null
  userAgent?: string | null
  createdAt: string
  user?: User
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
  hasNext: boolean
  hasPrev: boolean
}

export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export type Theme = "light" | "dark" | "system"

export type SortDirection = "asc" | "desc"

export interface TableFilter {
  field: string
  operator: "eq" | "neq" | "contains" | "gt" | "gte" | "lt" | "lte" | "in" | "between"
  value: unknown
}
