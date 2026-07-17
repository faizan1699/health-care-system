import { prisma } from "../config/prisma"
import { AppError } from "../middleware/errorHandler"

interface CreatePatientInput {
  organizationId: string
  firstName: string
  lastName: string
  dateOfBirth: string
  gender: "male" | "female" | "other"
  phone?: string
  email?: string
  address?: string
  bloodGroup?: string
  allergies?: string
  medicalHistory?: string
  emergencyContact?: string
  emergencyPhone?: string
}

class PatientService {
  async create(data: CreatePatientInput) {
    return prisma.patient.create({
      data: {
        organizationId: data.organizationId,
        firstName: data.firstName,
        lastName: data.lastName,
        dateOfBirth: new Date(data.dateOfBirth),
        gender: data.gender,
        phone: data.phone,
        email: data.email,
        address: data.address,
        bloodGroup: data.bloodGroup,
        allergies: data.allergies,
        medicalHistory: data.medicalHistory,
        emergencyContact: data.emergencyContact,
        emergencyPhone: data.emergencyPhone,
      },
    })
  }

  async findByOrganization(
    organizationId: string,
    options: { page?: number; limit?: number; search?: string },
  ) {
    const page = options.page || 1
    const limit = options.limit || 10
    const skip = (page - 1) * limit

    const where: any = { organizationId, deletedAt: null }

    if (options.search) {
      where.OR = [
        { firstName: { contains: options.search, mode: "insensitive" } },
        { lastName: { contains: options.search, mode: "insensitive" } },
        { phone: { contains: options.search } },
        { email: { contains: options.search, mode: "insensitive" } },
      ]
    }

    const [data, total] = await Promise.all([
      prisma.patient.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: "desc" },
        include: {
          _count: { select: { appointments: true, invoices: true } },
        },
      }),
      prisma.patient.count({ where }),
    ])

    return { data, total, page, limit, totalPages: Math.ceil(total / limit) }
  }

  async findById(id: string, organizationId: string) {
    const patient = await prisma.patient.findFirst({
      where: { id, organizationId, deletedAt: null },
      include: {
        appointments: {
          orderBy: { date: "desc" },
          take: 10,
          include: {
            doctor: { select: { firstName: true, lastName: true, specialization: true } },
          },
        },
        labReports: {
          orderBy: { createdAt: "desc" },
          take: 10,
        },
        invoices: {
          orderBy: { createdAt: "desc" },
          take: 10,
        },
      },
    })

    if (!patient) throw new AppError(404, "Patient not found")
    return patient
  }

  async softDelete(id: string, organizationId: string) {
    const patient = await prisma.patient.findFirst({
      where: { id, organizationId },
    })
    if (!patient) throw new AppError(404, "Patient not found")

    return prisma.patient.update({
      where: { id },
      data: { deletedAt: new Date() },
    })
  }
}

export const patientService = new PatientService()
