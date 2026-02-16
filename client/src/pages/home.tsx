import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/components/seo";
import doctorPhoto from "@assets/WhatsApp_Image_2026-02-12_at_17.22.44_1770917035433.jpeg";
import { useQuery } from "@tanstack/react-query";
import type { Review } from "@shared/schema";
import { useState } from "react";
import {
  Phone,
  MapPin,
  CalendarCheck,
  Eye,
  Scan,
  Glasses,
  Shield,
  Stethoscope,
  Award,
  GraduationCap,
  Clock,
  ChevronRight,
  Star,
  Copy,
  Check,
  Share2,
} from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { useToast } from "@/hooks/use-toast";

const services = [
  {
    icon: Eye,
    title: "Cataract Surgery",
    description: "Advanced phacoemulsification with premium IOL options for clear vision restoration.",
  },
  {
    icon: Scan,
    title: "Glaucoma Management",
    description: "Early detection and comprehensive treatment to preserve your sight.",
  },
  {
    icon: Glasses,
    title: "Refractive Services",
    description: "Precise refraction and spectacle prescription for optimal visual clarity.",
  },
  {
    icon: Shield,
    title: "Diabetic Eye Care",
    description: "Screening and management of diabetes-related eye conditions.",
  },
  {
    icon: Stethoscope,
    title: "Comprehensive Eye Exams",
    description: "Thorough evaluation of your complete eye health with modern diagnostics.",
  },
  {
    icon: Eye,
    title: "Paediatric Ophthalmology",
    description: "Gentle, child-friendly eye care for early detection and treatment.",
  },
];

const credentials = [
  { icon: GraduationCap, label: "M.B.B.S., M.S. (PGI Chandigarh)" },
  { icon: Award, label: "20+ Years Clinical Experience" },
  { icon: Shield, label: "Consultant Eye Surgeon" },
  { icon: Star, label: "Thousands of Successful Surgeries" },
];

const testimonials = [
  {
    name: "Harpreet K.",
    text: "Dr. Singh operated on my mother's cataracts. Her vision is crystal clear now. Very professional and caring doctor.",
    rating: 5,
  },
  {
    name: "Rajinder S.",
    text: "Excellent treatment for my glaucoma. Dr. Singh explained everything clearly and the staff is very helpful.",
    rating: 5,
  },
  {
    name: "Sunita M.",
    text: "I brought my child here for an eye check-up. The doctor was very patient and thorough. Highly recommended.",
    rating: 5,
  },
];

function ShareReviewLink() {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();
  const reviewUrl = `${window.location.origin}/submit-review`;
  const whatsappMessage = `We hope you had a great experience at Singh's Eye Centre! Please share your feedback here: ${reviewUrl}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(reviewUrl);
      setCopied(true);
      toast({ title: "Link copied to clipboard" });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({ title: "Could not copy link", variant: "destructive" });
    }
  };

  const handleWhatsApp = () => {
    window.open(`https://wa.me/?text=${encodeURIComponent(whatsappMessage)}`, "_blank");
  };

  return (
    <div className="flex items-center justify-center gap-2 flex-wrap" data-testid="share-review-link">
      <span className="text-xs text-muted-foreground flex items-center gap-1">
        <Share2 className="w-3 h-3" />
        Send this form to a patient:
      </span>
      <Button
        size="sm"
        variant="outline"
        onClick={handleCopy}
        data-testid="button-copy-review-link"
      >
        {copied ? <Check className="w-3.5 h-3.5 mr-1.5" /> : <Copy className="w-3.5 h-3.5 mr-1.5" />}
        {copied ? "Copied" : "Copy Link"}
      </Button>
      <Button
        size="sm"
        variant="outline"
        onClick={handleWhatsApp}
        data-testid="button-whatsapp-review-link"
      >
        <SiWhatsapp className="w-3.5 h-3.5 mr-1.5" />
        WhatsApp
      </Button>
    </div>
  );
}

function ReviewsSection() {
  const { data: reviews } = useQuery<Review[]>({
    queryKey: ["/api/reviews"],
  });

  const displayReviews = reviews && reviews.length > 0 ? reviews : null;
  const fallbackTestimonials = testimonials;

  return (
    <section className="py-16 md:py-20 bg-background" data-testid="section-testimonials">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
            Patient Testimonials
          </h2>
          <p className="text-muted-foreground">
            Hear from our patients about their experience at Singh's Eye Centre.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {displayReviews
            ? displayReviews.slice(0, 6).map((review) => (
                <Card key={review.id} data-testid={`card-testimonial-${review.id}`}>
                  <CardContent className="p-5">
                    <div className="flex gap-0.5 mb-3">
                      {Array.from({ length: review.rating }).map((_, j) => (
                        <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-3 italic">
                      "{review.reviewText}"
                    </p>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {review.title} {review.name}
                      </p>
                      <p className="text-xs text-muted-foreground">{review.service}</p>
                    </div>
                  </CardContent>
                </Card>
              ))
            : fallbackTestimonials.map((t, i) => (
                <Card key={i} data-testid={`card-testimonial-${i}`}>
                  <CardContent className="p-5">
                    <div className="flex gap-0.5 mb-3">
                      {Array.from({ length: t.rating }).map((_, j) => (
                        <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4 italic">
                      "{t.text}"
                    </p>
                    <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  </CardContent>
                </Card>
              ))}
        </div>

        <div className="text-center mt-8 space-y-4">
          <Link href="/submit-review">
            <Button variant="outline" data-testid="button-submit-review-cta">
              <Star className="w-4 h-4 mr-2" />
              Share Your Experience
            </Button>
          </Link>
          <ShareReviewLink />
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div>
      <SEO
        title="Home"
        description="Singh's Eye Centre - Dr. Amarjit Singh, M.B.B.S., M.S. (PGI), Consultant Eye Surgeon. Expert cataract surgery, glaucoma treatment, and comprehensive eye care in Sirhind."
      />
      <section className="relative overflow-hidden" data-testid="section-hero">
        <div className="absolute inset-0">
          <img
            src="/images/hero-clinic.png"
            alt="Singh's Eye Centre"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/60 to-black/40" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 md:px-6 py-20 md:py-28 lg:py-36">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6">
              <Eye className="w-4 h-4 text-white/90" />
              <span className="text-sm text-white/90 font-medium">Trusted Eye Care Since 2000+</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
              Clear Vision,{" "}
              <span className="text-blue-300">Compassionate Care</span>
            </h1>
            <p className="text-lg text-white/85 mb-3 font-medium">
              Dr. Amarjit Singh, M.B.B.S., M.S. (PGI)
            </p>
            <p className="text-base text-white/70 mb-8 max-w-lg leading-relaxed">
              Consultant Eye Surgeon providing expert ophthalmic care with modern
              diagnostics and surgical techniques in Sirhind.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link href="/book-appointment">
                <Button size="lg" data-testid="button-hero-book">
                  <CalendarCheck className="w-4 h-4 mr-2" />
                  Book Appointment
                </Button>
              </Link>
              <a href="tel:+919872302228">
                <Button size="lg" variant="outline" className="backdrop-blur-sm bg-white/10 text-white border-white/25" data-testid="button-hero-call">
                  <Phone className="w-4 h-4 mr-2" />
                  Call Now
                </Button>
              </a>
              <a
                href="https://maps.google.com/?q=Singh's+Eye+Centre+Sirhind"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="lg" variant="outline" className="backdrop-blur-sm bg-white/10 text-white border-white/25" data-testid="button-hero-directions">
                  <MapPin className="w-4 h-4 mr-2" />
                  Directions
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-background" data-testid="section-services">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
              Our Services
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Comprehensive eye care services from routine check-ups to advanced surgical procedures.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((service) => (
              <Card key={service.title} className="hover-elevate cursor-pointer" data-testid={`card-service-${service.title.toLowerCase().replace(/\s/g, "-")}`}>
                <CardContent className="p-5">
                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-10 h-10 rounded-md bg-accent shrink-0">
                      <service.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-semibold text-foreground mb-1">{service.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link href="/services">
              <Button variant="outline" data-testid="button-view-all-services">
                View All Services
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-card" data-testid="section-credentials">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
                Why Choose Singh's Eye Centre?
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Led by Dr. Amarjit Singh, a PGI-trained ophthalmologist with decades of
                experience, our clinic combines medical expertise with a patient-first approach.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {credentials.map((cred) => (
                  <div key={cred.label} className="flex items-center gap-3" data-testid={`credential-${cred.label.substring(0, 10)}`}>
                    <div className="flex items-center justify-center w-9 h-9 rounded-md bg-primary/10 shrink-0">
                      <cred.icon className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-sm font-medium text-foreground">{cred.label}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link href="/doctor">
                  <Button variant="outline" data-testid="button-view-doctor-profile">
                    View Doctor Profile
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-md overflow-hidden">
                <img
                  src={doctorPhoto}
                  alt="Dr. Amarjit Singh"
                  className="w-full max-w-sm mx-auto object-cover rounded-md"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <ReviewsSection />

      <section className="py-16 md:py-20 bg-card" data-testid="section-location">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Visit Us
              </h2>
              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="font-medium text-foreground text-sm">Address</p>
                    <p className="text-sm text-muted-foreground">
                      Old Income Tax Building, Ban Road,<br />
                      Near Malhotra Motor, Sirhind,<br />
                      Distt. Fatehgarh Sahib
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="font-medium text-foreground text-sm">Phone</p>
                    <a href="tel:+919872302228" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                      98723-02228
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="font-medium text-foreground text-sm">Hours</p>
                    <p className="text-sm text-muted-foreground">
                      Mon - Sat: 9:00 AM - 6:00 PM<br />
                      Sunday: By Appointment Only
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="https://maps.google.com/?q=Singh's+Eye+Centre+Sirhind"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" data-testid="button-get-directions">
                    <MapPin className="w-4 h-4 mr-2" />
                    Get Directions
                  </Button>
                </a>
                <a href="tel:+919872302228">
                  <Button variant="outline" data-testid="button-call-clinic">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Clinic
                  </Button>
                </a>
              </div>
            </div>

            <div className="rounded-md overflow-hidden border bg-muted h-64 md:h-80 flex items-center justify-center">
              <iframe
                title="Singh's Eye Centre Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3435.0!2d76.39!3d30.64!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sSirhind!5e0!3m2!1sen!2sin!4v1700000000000"
                className="w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                data-testid="map-embed"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-primary" data-testid="section-cta">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-3">
            Ready to Take Care of Your Eyes?
          </h2>
          <p className="text-primary-foreground/80 mb-6 max-w-lg mx-auto">
            Schedule your consultation with Dr. Amarjit Singh today.
          </p>
          <Link href="/book-appointment">
            <Button size="lg" variant="outline" className="bg-white text-primary border-white/80" data-testid="button-cta-book">
              <CalendarCheck className="w-4 h-4 mr-2" />
              Book Your Appointment
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
