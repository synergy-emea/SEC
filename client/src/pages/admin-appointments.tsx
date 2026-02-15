import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import SEO from "@/components/seo";
import {
  CalendarCheck,
  Phone,
  Mail,
  Clock,
  User,
  Loader2,
  CalendarDays,
  FileText,
  CheckCircle,
} from "lucide-react";
import type { Appointment } from "@shared/schema";

const visitTypeLabels: Record<string, string> = {
  new: "New Patient",
  followup: "Follow-up Visit",
  cataract: "Cataract Consultation",
  glaucoma: "Glaucoma Check",
  diabetic: "Diabetic Eye Screening",
  paediatric: "Paediatric Eye Exam",
  general: "General Eye Exam",
  other: "Other",
};

const timeLabels: Record<string, string> = {
  morning: "Morning (9:00 - 12:00)",
  afternoon: "Afternoon (12:00 - 3:00)",
  evening: "Evening (3:00 - 6:00)",
  any: "Any Time",
};

export default function AdminAppointments() {
  const { data: appointments, isLoading } = useQuery<Appointment[]>({
    queryKey: ["/api/admin/appointments"],
  });

  return (
    <div>
      <SEO title="Manage Appointments" description="Admin panel for managing appointment requests at Singh's Eye Centre." />

      <section className="bg-card py-10 md:py-14">
        <div className="max-w-5xl mx-auto px-4 md:px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-accent rounded-full px-3 py-1 mb-4">
            <CalendarCheck className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-medium text-accent-foreground">Admin Panel</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2" data-testid="text-admin-appointments-title">
            Appointment Requests
          </h1>
          <p className="text-muted-foreground text-sm">
            View all appointment booking requests submitted by patients.
          </p>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-background">
        <div className="max-w-5xl mx-auto px-4 md:px-6">
          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-6 h-6 animate-spin text-primary" />
            </div>
          ) : !appointments || appointments.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <CalendarDays className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground" data-testid="text-no-appointments">
                  No appointment requests yet.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground mb-2" data-testid="text-appointment-count">
                {appointments.length} appointment request{appointments.length !== 1 ? "s" : ""}
              </p>
              {appointments.map((appt) => (
                <Card key={appt.id} data-testid={`card-appointment-${appt.id}`}>
                  <CardContent className="p-5">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-primary shrink-0" />
                        <span className="font-semibold text-foreground" data-testid={`text-patient-name-${appt.id}`}>
                          {appt.title} {appt.firstName} {appt.lastName}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge variant="secondary" data-testid={`badge-visit-type-${appt.id}`}>
                          {visitTypeLabels[appt.visitType] || appt.visitType}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          Submitted {new Date(appt.createdAt).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
                      <div className="flex items-center gap-2">
                        <Phone className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                        <a href={`tel:${appt.phone}`} className="text-foreground hover:text-primary transition-colors" data-testid={`text-phone-${appt.id}`}>
                          {appt.phone}
                        </a>
                      </div>
                      {appt.email && (
                        <div className="flex items-center gap-2">
                          <Mail className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                          <a href={`mailto:${appt.email}`} className="text-foreground hover:text-primary transition-colors truncate" data-testid={`text-email-${appt.id}`}>
                            {appt.email}
                          </a>
                        </div>
                      )}
                      <div className="flex items-center gap-2">
                        <CalendarDays className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                        <span className="text-foreground" data-testid={`text-date-${appt.id}`}>
                          {new Date(appt.preferredDate + "T00:00:00").toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                      </div>
                      {appt.preferredTime && (
                        <div className="flex items-center gap-2">
                          <Clock className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                          <span className="text-foreground" data-testid={`text-time-${appt.id}`}>
                            {timeLabels[appt.preferredTime] || appt.preferredTime}
                          </span>
                        </div>
                      )}
                    </div>

                    {appt.notes && (
                      <div className="mt-3 pt-3 border-t">
                        <div className="flex items-start gap-2">
                          <FileText className="w-3.5 h-3.5 text-muted-foreground mt-0.5 shrink-0" />
                          <p className="text-sm text-muted-foreground" data-testid={`text-notes-${appt.id}`}>
                            {appt.notes}
                          </p>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
