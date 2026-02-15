import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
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
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  CalendarCheck,
  Phone,
  Clock,
  MapPin,
  CheckCircle,
  Eye,
  Loader2,
} from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { insertAppointmentSchema } from "@shared/schema";

const bookingFormSchema = insertAppointmentSchema.extend({
  title: z.string().min(1, "Please select a title"),
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  visitType: z.string().min(1, "Please select a visit type"),
  preferredDate: z.string().min(1, "Please select a preferred date"),
});

type BookingFormValues = z.infer<typeof bookingFormSchema>;

export default function BookAppointment() {
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      title: "",
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      visitType: "",
      preferredDate: "",
      preferredTime: "",
      notes: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: BookingFormValues) => {
      const res = await apiRequest("POST", "/api/appointments", data);
      return res.json();
    },
    onSuccess: () => {
      setSubmitted(true);
    },
    onError: (error: Error) => {
      toast({
        title: "Booking Failed",
        description: error.message || "Something went wrong. Please try again or call us directly.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: BookingFormValues) => {
    mutation.mutate(data);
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
              Thank you for choosing Singh's Eye Centre. Your appointment request has been
              saved successfully. Our team will contact you shortly to confirm your appointment.
              You will receive a call on your provided phone number.
            </p>
            <div className="text-sm text-muted-foreground mb-6">
              <p className="font-medium text-foreground mb-1">Need immediate assistance?</p>
              <a href="tel:+919872302228" className="text-primary hover:underline">
                Call us at 98723-02228
              </a>
            </div>
            <Button
              onClick={() => {
                setSubmitted(false);
                form.reset();
              }}
              variant="outline"
              data-testid="button-book-another"
            >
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
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5" data-testid="form-booking">
                      <div className="grid grid-cols-1 sm:grid-cols-[100px_1fr_1fr] gap-4">
                        <FormField
                          control={form.control}
                          name="title"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Title *</FormLabel>
                              <Select onValueChange={field.onChange} value={field.value}>
                                <FormControl>
                                  <SelectTrigger data-testid="select-trigger-title">
                                    <SelectValue placeholder="Title" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="Mr.">Mr.</SelectItem>
                                  <SelectItem value="Mrs.">Mrs.</SelectItem>
                                  <SelectItem value="Ms.">Ms.</SelectItem>
                                  <SelectItem value="Dr.">Dr.</SelectItem>
                                  <SelectItem value="S.">S.</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="firstName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>First Name *</FormLabel>
                              <FormControl>
                                <Input placeholder="First name" data-testid="input-patient-firstname" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="lastName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Last Name *</FormLabel>
                              <FormControl>
                                <Input placeholder="Last name" data-testid="input-patient-lastname" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Phone Number *</FormLabel>
                              <FormControl>
                                <Input type="tel" placeholder="98XXX-XXXXX" data-testid="input-phone" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email (optional)</FormLabel>
                              <FormControl>
                                <Input type="email" placeholder="your@email.com" data-testid="input-email" {...field} value={field.value ?? ""} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="visitType"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Visit Type *</FormLabel>
                              <Select onValueChange={field.onChange} value={field.value}>
                                <FormControl>
                                  <SelectTrigger data-testid="select-trigger-visit-type">
                                    <SelectValue placeholder="Select visit type" />
                                  </SelectTrigger>
                                </FormControl>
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
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="preferredDate"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Preferred Date *</FormLabel>
                              <FormControl>
                                <Input type="date" data-testid="input-preferred-date" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="preferredTime"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Preferred Time</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value ?? ""}>
                              <FormControl>
                                <SelectTrigger data-testid="select-trigger-time">
                                  <SelectValue placeholder="Select preferred time" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="morning">Morning (9:00 - 12:00)</SelectItem>
                                <SelectItem value="afternoon">Afternoon (12:00 - 3:00)</SelectItem>
                                <SelectItem value="evening">Evening (3:00 - 6:00)</SelectItem>
                                <SelectItem value="any">Any Time</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="notes"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Symptoms / Notes (optional)</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Briefly describe your symptoms or reason for visit..."
                                className="resize-none"
                                rows={3}
                                data-testid="textarea-notes"
                                {...field}
                                value={field.value ?? ""}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button
                        type="submit"
                        className="w-full"
                        size="lg"
                        disabled={mutation.isPending}
                        data-testid="button-submit-booking"
                      >
                        {mutation.isPending ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          <>
                            <CalendarCheck className="w-4 h-4 mr-2" />
                            Request Appointment
                          </>
                        )}
                      </Button>

                      <p className="text-xs text-muted-foreground text-center">
                        By submitting this form, you agree to be contacted by Singh's Eye Centre
                        regarding your appointment.
                      </p>
                    </form>
                  </Form>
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
