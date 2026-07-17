import { prisma } from "../config/prisma"
import { AppError } from "../middleware/errorHandler"

interface CreateAppointmentInput {
  organizationId: string
  patientId: string
  doctorId: string
  departmentId: string
  date: string
  startTime: string
  endTime: string
  type: "in_person" | "video" | "phone"
  reason?: string
  notes?: string
  createdById: string
}

class AppointmentService {
  async create(data: CreateAppointmentInput) {
    const doctor = await prisma.doctor.findFirst({
      where: { id: data.doctorId, organizationId: data.organizationId },
    })

    if (!doctor) {
      throw new AppError(404, "Doctor not found")
    }

    const appointment = await prisma.appointment.create({
      data: {
        organizationId: data.organizationId,
        patientId: data.patientId,
        doctorId: data.doctorId,
        departmentId: data.departmentId,
        date: new Date(data.date),
        startTime: data.startTime,
        endTime: data.endTime,
        type: data.type,
        reason: data.reason,
        notes: data.notes,
        createdById: data.createdById,
      },
      include: {
        patient: { select: { id: true, firstName: true, lastName: true } },
        doctor: { select: { id: true, firstName: true, lastName: true, specialization: true } },
        department: { select: { id: true, name: true } },
      },
    })

    return appointment
  }

  async findByOrganization(
    organizationId: string,
    options: { page?: number; limit?: number; status?: string; date?: string },
  ) {
    const page = options.page || 1
    const limit = options.limit || 10
    const skip = (page - 1) * limit

    const where: any = { organizationId }
    if (options.status) where.status = options.status
    if (options.date) where.date = new Date(options.date)

    const [data, total] = await Promise.all([
      prisma.appointment.findMany({
        where,
        skip,
        take: limit,
        orderBy: { date: "desc" },
        include: {
          patient: { select: { id: true, firstName: true, lastName: true, phone: true } },
          doctor: { select: { id: true, firstName: true, lastName: true, specialization: true } },
          department: { select: { id: true, name: true } },
        },
      }),
      prisma.appointment.count({ where }),
    ])

    return { data, total, page, limit, totalPages: Math.ceil(total / limit) }
  }

  async updateStatus(id: string, organizationId: string, status: string) {
    const appointment = await prisma.appointment.findFirst({
      where: { id, organizationId },
    })

    if (!appointment) {
      throw new AppError(404, "Appointment not found")
    }

    return prisma.appointment.update({
      where: { id },
      data: { status: status as any },
      include: {
        patient: { select: { id: true, firstName: true, lastName: true } },
        doctor: { select: { id: true, firstName: true, lastName: true } },
      },
    })
  }
}

export const appointmentService = new AppointmentService()
