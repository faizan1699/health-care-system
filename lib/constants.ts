export const APP_NAME = "HealthCare Pro"
export const APP_DESCRIPTION = "Enterprise Multi-Tenant Healthcare SaaS Platform"

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  LIMIT_OPTIONS: [10, 25, 50, 100],
} as const

export const DEBOUNCE_DELAY = 300
export const SEARCH_DEBOUNCE_DELAY = 400

export const DATE_FORMATS = {
  DISPLAY: "MMM dd, yyyy",
  DISPLAY_TIME: "MMM dd, yyyy h:mm a",
  ISO: "yyyy-MM-dd",
  TIME: "h:mm a",
  TIME_24: "HH:mm",
}

export const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"]

export const GENDERS = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "other", label: "Other" },
] as const

export const APPOINTMENT_STATUSES = [
  { value: "scheduled", label: "Scheduled", color: "bg-blue-500" },
  { value: "confirmed", label: "Confirmed", color: "bg-green-500" },
  { value: "in_progress", label: "In Progress", color: "bg-yellow-500" },
  { value: "completed", label: "Completed", color: "bg-gray-500" },
  { value: "cancelled", label: "Cancelled", color: "bg-red-500" },
  { value: "no_show", label: "No Show", color: "bg-orange-500" },
] as const

export const APPOINTMENT_TYPES = [
  { value: "in_person", label: "In Person" },
  { value: "video", label: "Video Call" },
  { value: "phone", label: "Phone Call" },
] as const

export const WEEKDAYS = [
  "monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday",
]

export const INVENTORY_CATEGORIES = [
  "medication",
  "equipment",
  "supplies",
  "lab_reagents",
  "personal_protective",
  "furniture",
  "other",
] as const

export const LAB_TEST_CATEGORIES = [
  "blood",
  "urine",
  "imaging",
  "cardiology",
  "pathology",
  "microbiology",
  "other",
] as const
