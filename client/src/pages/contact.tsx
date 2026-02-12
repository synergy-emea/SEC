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
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  MessageSquare,
} from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <SEO
        title="Contact Us"
        description="Contact Singh's Eye Centre - Phone: 98723-02228. Located at Old Income Tax Building, Ban Road, Near Malhotra Motor, Sirhind, Distt. Fatehgarh Sahib."
      />
      <section className="bg-card py-12 md:py-16" data-testid="section-contact-hero">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-accent rounded-full px-3 py-1 mb-4">
            <MessageSquare className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-medium text-accent-foreground">Get In Touch</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3" data-testid="text-contact-title">
            Contact Us
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Have a question or need directions? We're here to help.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-background" data-testid="section-contact-main">
        <div className="max-w-5xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-2 space-y-4">
              <Card>
                <CardContent className="p-5">
                  <h3 className="font-semibold text-foreground mb-4">Clinic Details</h3>
                  <div className="space-y-4 text-sm">
                    <div className="flex items-start gap-3">
                      <Phone className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                      <div>
                        <p className="font-medium text-foreground">Phone</p>
                        <a
                          href="tel:+919872302228"
                          className="text-muted-foreground hover:text-foreground transition-colors"
                          data-testid="link-contact-phone"
                        >
                          98723-02228
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                      <div>
                        <p className="font-medium text-foreground">Address</p>
                        <p className="text-muted-foreground">
                          Old Income Tax Building,<br />
                          Ban Road, Near Malhotra Motor,<br />
                          Sirhind, Distt. Fatehgarh Sahib
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                      <div>
                        <p className="font-medium text-foreground">Clinic Hours</p>
                        <div className="text-muted-foreground space-y-0.5">
                          <p>Monday - Saturday: 9:00 AM - 6:00 PM</p>
                          <p>Sunday: By Appointment Only</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-col gap-2">
                    <a href="tel:+919872302228" className="w-full">
                      <Button variant="outline" className="w-full" data-testid="button-contact-call">
                        <Phone className="w-4 h-4 mr-2" />
                        Call Now
                      </Button>
                    </a>
                    <a
                      href="https://maps.google.com/?q=Singh's+Eye+Centre+Sirhind"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full"
                    >
                      <Button variant="outline" className="w-full" data-testid="button-contact-directions">
                        <MapPin className="w-4 h-4 mr-2" />
                        Get Directions
                      </Button>
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-3">
              <Card>
                <CardContent className="p-6">
                  {submitted ? (
                    <div className="text-center py-8" data-testid="contact-confirmation">
                      <div className="flex items-center justify-center w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 mx-auto mb-4">
                        <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
                      </div>
                      <h3 className="text-lg font-bold text-foreground mb-2">
                        Message Sent
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Thank you for reaching out. We'll get back to you as soon as possible.
                      </p>
                      <Button
                        variant="outline"
                        onClick={() => setSubmitted(false)}
                        data-testid="button-send-another"
                      >
                        Send Another Message
                      </Button>
                    </div>
                  ) : (
                    <>
                      <h3 className="font-semibold text-foreground mb-4">Send Us a Message</h3>
                      <form onSubmit={handleSubmit} className="space-y-4" data-testid="form-contact">
                        <div className="grid grid-cols-1 sm:grid-cols-[100px_1fr_1fr] gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="contact-title">Title *</Label>
                            <Select required>
                              <SelectTrigger data-testid="select-trigger-contact-title">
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
                            <Label htmlFor="contact-firstname">First Name *</Label>
                            <Input
                              id="contact-firstname"
                              placeholder="First name"
                              required
                              data-testid="input-contact-firstname"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="contact-lastname">Last Name *</Label>
                            <Input
                              id="contact-lastname"
                              placeholder="Last name"
                              required
                              data-testid="input-contact-lastname"
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="contact-phone">Phone *</Label>
                            <Input
                              id="contact-phone"
                              type="tel"
                              placeholder="98XXX-XXXXX"
                              required
                              data-testid="input-contact-phone"
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="contact-email">Email (optional)</Label>
                          <Input
                            id="contact-email"
                            type="email"
                            placeholder="your@email.com"
                            data-testid="input-contact-email"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="contact-subject">Subject</Label>
                          <Input
                            id="contact-subject"
                            placeholder="What is your enquiry about?"
                            data-testid="input-contact-subject"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="contact-message">Message *</Label>
                          <Textarea
                            id="contact-message"
                            placeholder="Please describe your enquiry..."
                            className="resize-none"
                            rows={4}
                            required
                            data-testid="textarea-contact-message"
                          />
                        </div>

                        <Button type="submit" className="w-full" data-testid="button-submit-contact">
                          <Send className="w-4 h-4 mr-2" />
                          Send Message
                        </Button>
                      </form>
                    </>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-card" data-testid="section-map">
        <div className="max-w-5xl mx-auto px-4 md:px-6 py-12 md:py-16">
          <h2 className="text-xl md:text-2xl font-bold text-foreground mb-4 text-center">
            Find Us
          </h2>
          <div className="rounded-md overflow-hidden border h-72 md:h-96">
            <iframe
              title="Singh's Eye Centre Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3435.0!2d76.39!3d30.64!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sSirhind!5e0!3m2!1sen!2sin!4v1700000000000"
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              data-testid="map-embed-contact"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
