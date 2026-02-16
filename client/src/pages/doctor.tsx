import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/components/seo";
import { useState } from "react";
import doctorPhoto from "@assets/Doctor_pic_1771170721140.jpeg";
import indiaBookOfRecordsImg from "@assets/India_book_of_records_1771258062849.png";
import schoolCampImg from "@assets/School_Camp_Ludhiana_1771258062850.png";
import newResearchImg from "@assets/New_Research_instrument_1771258062851.jpeg";
import northZoneAwardImg from "@assets/North_Zone_SICS_Award_-_Amritsar_1771258062851.png";
import {
  GraduationCap,
  Award,
  Briefcase,
  CalendarCheck,
  Heart,
  Eye,
  Shield,
  ChevronRight,
  Trophy,
  Newspaper,
  Medal,
  X,
} from "lucide-react";

const timeline = [
  {
    year: "M.B.B.S.",
    title: "Medical Degree",
    description: "Completed undergraduate medical education with distinction.",
  },
  {
    year: "M.S. (Ophthalmology)",
    title: "Post Graduate Institute, Chandigarh",
    description: "Specialized training in ophthalmology from one of India's premier medical institutions (PGI Chandigarh).",
  },
  {
    year: "Fellowship",
    title: "Advanced Surgical Training",
    description: "Specialized in cataract surgery, glaucoma management, and comprehensive ophthalmic care.",
  },
  {
    year: "2000s",
    title: "Singh's Eye Centre Established",
    description: "Founded Singh's Eye Centre in Sirhind to bring quality eye care closer to the community.",
  },
];

const specialInterests = [
  { icon: Eye, label: "Cataract Surgery (Phacoemulsification)" },
  { icon: Shield, label: "Glaucoma Diagnosis & Management" },
  { icon: Heart, label: "Diabetic Retinopathy Screening" },
  { icon: GraduationCap, label: "Paediatric Ophthalmology" },
  { icon: Briefcase, label: "Comprehensive Eye Examinations" },
  { icon: Award, label: "Refractive Error Correction" },
];

const awards = [
  {
    image: indiaBookOfRecordsImg,
    title: "India Book of Records",
    description: "Recognized for performing the first cataract surgery by Manual Small Incision of 2.8 mm — a pioneering achievement in ophthalmic surgery.",
    type: "award" as const,
  },
  {
    image: northZoneAwardImg,
    title: "North Zone SICS Award — Amritsar",
    description: "Honoured with a prestigious award at the North Zone Ophthalmology Conference for excellence in Small Incision Cataract Surgery (SICS).",
    type: "award" as const,
  },
  {
    image: newResearchImg,
    title: "Featured in Media — Pioneering Research",
    description: "Major newspaper coverage highlighting Dr. Singh's innovation in making cataract surgery 10x more affordable and his self-modified micro-surgical instruments presented at a World Conference.",
    type: "news" as const,
  },
  {
    image: schoolCampImg,
    title: "Community Eye Camp — School Screening",
    description: "News coverage of Dr. Singh conducting free eye screening camps at St. Paul's International School, Mohali — bringing eye care awareness to children and the community.",
    type: "news" as const,
  },
];

export default function Doctor() {
  const [lightboxImg, setLightboxImg] = useState<{ src: string; alt: string } | null>(null);

  return (
    <div>
      <SEO
        title="Dr. Amarjit Singh - Consultant Eye Surgeon"
        description="Dr. Amarjit Singh, M.B.B.S., M.S. (PGI Chandigarh) - Consultant Eye Surgeon with 20+ years of experience in cataract surgery, glaucoma management, and comprehensive eye care."
      />
      <section className="bg-card py-12 md:py-16" data-testid="section-doctor-hero">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
            <div className="lg:col-span-1">
              <div className="rounded-md overflow-hidden">
                <img
                  src={doctorPhoto}
                  alt="Dr. Amarjit Singh"
                  className="w-full max-w-xs mx-auto lg:max-w-full object-cover rounded-md"
                  data-testid="img-doctor"
                />
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="inline-flex items-center gap-2 bg-accent rounded-full px-3 py-1 mb-4">
                <Eye className="w-3.5 h-3.5 text-primary" />
                <span className="text-xs font-medium text-accent-foreground">Consultant Eye Surgeon</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2" data-testid="text-doctor-name">
                Dr. Amarjit Singh
              </h1>
              <p className="text-lg text-muted-foreground mb-6">
                M.B.B.S., M.S. (PGI Chandigarh)
              </p>

              <p className="text-muted-foreground leading-relaxed mb-4">
                Dr. Amarjit Singh is a highly qualified and experienced Consultant Eye
                Surgeon based in Sirhind, Punjab. He completed his postgraduate training
                in Ophthalmology from the prestigious Post Graduate Institute of Medical
                Education & Research (PGI), Chandigarh — one of India's foremost medical
                institutions.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                With over two decades of clinical experience, Dr. Singh has performed
                thousands of successful eye surgeries and is committed to delivering
                world-class ophthalmic care to patients of all ages. His patient-centric
                approach, combined with continuous learning and adoption of modern
                techniques, has earned him the trust of the community.
              </p>

              <Link href="/book-appointment">
                <Button data-testid="button-doctor-book">
                  <CalendarCheck className="w-4 h-4 mr-2" />
                  Book Consultation
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-background" data-testid="section-special-interests">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3 text-center">
            Areas of Expertise
          </h2>
          <p className="text-muted-foreground text-center mb-10 max-w-xl mx-auto">
            Dr. Singh offers specialized care across a wide range of ophthalmic conditions.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {specialInterests.map((item) => (
              <Card key={item.label} data-testid={`card-expertise-${item.label.substring(0, 10)}`}>
                <CardContent className="p-5 flex items-center gap-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-md bg-accent shrink-0">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="font-medium text-foreground text-sm">{item.label}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-card" data-testid="section-timeline">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3 text-center">
            Education & Experience
          </h2>
          <p className="text-muted-foreground text-center mb-10 max-w-xl mx-auto">
            A career built on rigorous training and dedication to patient care.
          </p>

          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />

              <div className="flex flex-col gap-8">
                {timeline.map((item, i) => (
                  <div key={i} className="relative pl-12" data-testid={`timeline-item-${i}`}>
                    <div className="absolute left-2 top-1 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-primary-foreground" />
                    </div>
                    <div className="inline-flex items-center bg-accent rounded-full px-3 py-0.5 mb-2">
                      <span className="text-xs font-semibold text-primary">{item.year}</span>
                    </div>
                    <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-background" data-testid="section-awards">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-accent rounded-full px-3 py-1 mb-4">
              <Trophy className="w-3.5 h-3.5 text-primary" />
              <span className="text-xs font-medium text-accent-foreground">Recognition</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
              Awards & Recognition
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Dr. Singh's dedication to innovation and community service has earned national recognition and media coverage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {awards.map((item, i) => (
              <Card key={i} data-testid={`card-award-${i}`}>
                <CardContent className="p-0">
                  <div
                    className="relative cursor-pointer overflow-hidden rounded-t-md"
                    onClick={() => setLightboxImg({ src: item.image, alt: item.title })}
                    data-testid={`img-award-wrapper-${i}`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-64 object-cover object-top transition-transform duration-300 hover:scale-[1.02]"
                      data-testid={`img-award-${i}`}
                    />
                    <div className="absolute top-3 left-3">
                      {item.type === "award" ? (
                        <span className="inline-flex items-center gap-1.5 bg-primary text-primary-foreground rounded-full px-2.5 py-1 text-xs font-medium">
                          <Medal className="w-3 h-3" />
                          Award
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 bg-foreground text-background rounded-full px-2.5 py-1 text-xs font-medium">
                          <Newspaper className="w-3 h-3" />
                          In the News
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold text-foreground mb-2" data-testid={`text-award-title-${i}`}>
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {lightboxImg && (
        <div
          className="fixed inset-0 z-[1000] bg-black/85 flex items-center justify-center p-4"
          onClick={() => setLightboxImg(null)}
          data-testid="lightbox-award-overlay"
        >
          <div
            className="max-w-4xl w-full max-h-[90vh] flex flex-col relative"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxImg.src}
              alt={lightboxImg.alt}
              className="w-full max-h-[85vh] object-contain rounded-md"
              data-testid="lightbox-award-image"
            />
            <p className="text-white text-center mt-3 font-medium">{lightboxImg.alt}</p>
            <button
              className="absolute top-2 right-2 bg-black/50 rounded-full p-1.5 text-white/80 hover:text-white transition-colors"
              onClick={() => setLightboxImg(null)}
              data-testid="button-close-award-lightbox"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      <section className="py-12 bg-primary" data-testid="section-doctor-cta">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <h2 className="text-2xl font-bold text-primary-foreground mb-3">
            Consult with Dr. Amarjit Singh
          </h2>
          <p className="text-primary-foreground/80 mb-6 max-w-md mx-auto">
            Take the first step towards better eye health. Book your appointment today.
          </p>
          <Link href="/book-appointment">
            <Button size="lg" variant="outline" className="bg-white text-primary border-white/80" data-testid="button-doctor-cta-book">
              <CalendarCheck className="w-4 h-4 mr-2" />
              Book Appointment
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
