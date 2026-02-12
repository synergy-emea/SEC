import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import SEO from "@/components/seo";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  CalendarCheck,
  Phone,
  Clock,
  MapPin,
  CheckCircle,
  Eye,
} from "lucide-react";

export default function BookAppointment() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-background px-4">
        <Card className="max-w-md w-full">
          <CardContent className="p-8 text-center">
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-2" data-testid="text-confirmation-title">
              Appointment Request Received
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              Thank you for choosing Singh's Eye Centre. Our team will contact you shortly to
              confirm your appointment. You will receive a call on your provided phone number.
            </p>
            <div className="text-sm text-muted-foreground mb-6">
              <p className="font-medium text-foreground mb-1">Need immediate assistance?</p>
              <a href="tel:+919872302228" className="text-primary hover:underline">
                Call us at 98723-02228
              </a>
            </div>
            <Button onClick={() => setSubmitted(false)} variant="outline" data-testid="button-book-another">
              Book Another Appointment
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <SEO
        title="Book an Appointment"
        description="Book your appointment with Dr. Amarjit Singh at Singh's Eye Centre, Sirhind. Request a consultation for cataract, glaucoma, or general eye care."
      />
      <section className="bg-card py-12 md:py-16" data-testid="section-booking-hero">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-accent rounded-full px-3 py-1 mb-4">
            <CalendarCheck className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-medium text-accent-foreground">Appointment Request</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3" data-testid="text-booking-title">
            Book an Appointment
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Fill out the form below and our team will contact you to confirm your appointment.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-background" data-testid="section-booking-form">
        <div className="max-w-5xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="p-6">
                  <form onSubmit={handleSubmit} className="space-y-5" data-testid="form-booking">
                    <div className="grid grid-cols-1 sm:grid-cols-[100px_1fr_1fr] gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="title">Title *</Label>
                        <Select required>
                          <SelectTrigger data-testid="select-trigger-title">
                            <SelectValue placeholder="Title" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Mr.">Mr.</SelectItem>
                            <SelectItem value="Mrs.">Mrs.</SelectItem>
                            <SelectItem value="Ms.">Ms.</SelectItem>
                            <SelectItem value="Dr.">Dr.</SelectItem>
                            <SelectItem value="S.">S.</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="firstname">First Name *</Label>
                        <Input
                          id="firstname"
                          placeholder="First name"
                          required
                          data-testid="input-patient-firstname"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastname">Last Name *</Label>
                        <Input
                          id="lastname"
                          placeholder="Last name"
                          required
                          data-testid="input-patient-lastname"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="98XXX-XXXXX"
                          required
                          data-testid="input-phone"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email (optional)</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your@email.com"
                        data-testid="input-email"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Visit Type *</Label>
                        <Select required data-testid="select-visit-type">
                          <SelectTrigger data-testid="select-trigger-visit-type">
                            <SelectValue placeholder="Select visit type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="new">New Patient</SelectItem>
                            <SelectItem value="followup">Follow-up Visit</SelectItem>
                            <SelectItem value="cataract">Cataract Consultation</SelectItem>
                            <SelectItem value="glaucoma">Glaucoma Check</SelectItem>
                            <SelectItem value="diabetic">Diabetic Eye Screening</SelectItem>
                            <SelectItem value="paediatric">Paediatric Eye Exam</SelectItem>
                            <SelectItem value="general">General Eye Exam</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="date">Preferred Date *</Label>
                        <Input
                          id="date"
                          type="date"
                          required
                          data-testid="input-preferred-date"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Preferred Time</Label>
                      <Select data-testid="select-time">
                        <SelectTrigger data-testid="select-trigger-time">
                          <SelectValue placeholder="Select preferred time" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="morning">Morning (9:00 - 12:00)</SelectItem>
                          <SelectItem value="afternoon">Afternoon (12:00 - 3:00)</SelectItem>
                          <SelectItem value="evening">Evening (3:00 - 6:00)</SelectItem>
                          <SelectItem value="any">Any Time</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="notes">Symptoms / Notes (optional)</Label>
                      <Textarea
                        id="notes"
                        placeholder="Briefly describe your symptoms or reason for visit..."
                        className="resize-none"
                        rows={3}
                        data-testid="textarea-notes"
                      />
                    </div>

                    <Button type="submit" className="w-full" size="lg" data-testid="button-submit-booking">
                      <CalendarCheck className="w-4 h-4 mr-2" />
                      Request Appointment
                    </Button>

                    <p className="text-xs text-muted-foreground text-center">
                      By submitting this form, you agree to be contacted by Singh's Eye Centre
                      regarding your appointment.
                    </p>
                  </form>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              <Card>
                <CardContent className="p-5">
                  <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Eye className="w-4 h-4 text-primary" />
                    Clinic Information
                  </h3>
                  <div className="space-y-4 text-sm">
                    <div className="flex items-start gap-3">
                      <Phone className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                      <div>
                        <p className="font-medium text-foreground">Phone</p>
                        <a href="tel:+919872302228" className="text-muted-foreground hover:text-foreground transition-colors">
                          98723-02228
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                      <div>
                        <p className="font-medium text-foreground">Hours</p>
                        <p className="text-muted-foreground">
                          Mon - Sat: 9:00 AM - 6:00 PM
                        </p>
                        <p className="text-muted-foreground">
                          Sunday: By Appointment
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                      <div>
                        <p className="font-medium text-foreground">Address</p>
                        <p className="text-muted-foreground">
                          Old Income Tax Building, Ban Road,
                          Near Malhotra Motor, Sirhind
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-5">
                  <h3 className="font-semibold text-foreground mb-3">
                    Appointment Process
                  </h3>
                  <ol className="space-y-3 text-sm text-muted-foreground">
                    <li className="flex items-start gap-3">
                      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold shrink-0">1</span>
                      <span>Submit your appointment request using the form</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold shrink-0">2</span>
                      <span>Our team calls you to confirm date and time</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold shrink-0">3</span>
                      <span>Visit the clinic at your confirmed time</span>
                    </li>
                  </ol>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
