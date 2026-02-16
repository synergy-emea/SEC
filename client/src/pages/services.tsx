import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/components/seo";
import cataractSurgeryImg from "@assets/Cataract_Surgery_1771170859482.jpeg";
import glaucomaSurgeryImg from "@assets/Glaucoma_Management_1771170999548.jpeg";
import comprehensiveEyeImg from "@assets/Comprehensive_eye_1771255151467.jpeg";
import diabeticEyeImg from "@assets/Diabetic_eye_1771255290466.jpeg";
import refractionImg from "@assets/Refraction_1771255367980.jpeg";
import {
  Eye,
  Scan,
  Glasses,
  Shield,
  Stethoscope,
  Heart,
  CalendarCheck,
  ChevronRight,
  Baby,
  Droplets,
  Sun,
} from "lucide-react";

const serviceCategories = [
  {
    category: "Surgical Services",
    services: [
      {
        icon: Eye,
        title: "Cataract Surgery",
        overview: "State-of-the-art cataract removal using phacoemulsification (small-incision, stitch-less surgery) with premium intraocular lens (IOL) implantation.",
        whoIsItFor: "Adults (typically 50+) experiencing cloudy or blurred vision, glare sensitivity, or faded colours.",
        symptoms: ["Blurred or hazy vision", "Increased glare from lights", "Difficulty reading or driving at night", "Fading of colours"],
        whatToExpect: "A brief outpatient procedure under local anaesthesia. Most patients notice improved vision within days.",
        image: cataractSurgeryImg,
        imageAlt: "Patients recovering after successful cataract surgery at Singh's Eye Centre",
      },
      {
        icon: Scan,
        title: "Glaucoma Surgery",
        overview: "When medications and laser are not sufficient, surgical intervention to reduce intraocular pressure and prevent further optic nerve damage.",
        whoIsItFor: "Patients with advanced or uncontrolled glaucoma not responding to other treatments.",
        symptoms: ["Gradual loss of peripheral vision", "Eye pain or redness", "Halos around lights"],
        whatToExpect: "Day-care procedure followed by regular monitoring and medication adjustments.",
        image: glaucomaSurgeryImg,
        imageAlt: "Patients recovering after glaucoma surgery at Singh's Eye Centre",
      },
    ],
  },
  {
    category: "Medical Eye Care",
    services: [
      {
        icon: Stethoscope,
        title: "Comprehensive Eye Examination",
        overview: "Complete evaluation of eye health including visual acuity, refraction, eye pressure measurement, retinal examination, and screening for eye diseases.",
        whoIsItFor: "All age groups — recommended annually for adults over 40, or anyone experiencing vision changes.",
        symptoms: ["Routine check-up", "Headaches related to vision", "Difficulty seeing at various distances"],
        whatToExpect: "A thorough, painless examination lasting 30-45 minutes. Dilation drops may be used.",
        image: comprehensiveEyeImg,
        imageAlt: "Dr. Amarjit Singh performing a comprehensive eye examination on a patient at Singh's Eye Centre",
      },
      {
        icon: Shield,
        title: "Diabetic Eye Screening",
        overview: "Specialized examination for patients with diabetes to detect and manage diabetic retinopathy and other diabetes-related eye complications.",
        whoIsItFor: "All diabetes patients — annual screening is strongly recommended.",
        symptoms: ["Floaters or dark spots", "Blurred vision", "Difficulty with colour perception"],
        whatToExpect: "Dilated fundus examination and possible retinal imaging. Results discussed same day.",
        image: diabeticEyeImg,
        imageAlt: "Dr. Amarjit Singh performing a diabetic eye screening examination at Singh's Eye Centre",
      },
      {
        icon: Scan,
        title: "Glaucoma Management",
        overview: "Early detection through intraocular pressure measurement, visual field testing, and optic nerve assessment. Treatment via medication, laser, or surgery.",
        whoIsItFor: "Individuals over 40, those with family history of glaucoma, or patients with elevated eye pressure.",
        symptoms: ["Often asymptomatic in early stages", "Gradual peripheral vision loss", "Eye pain or headaches"],
        whatToExpect: "Regular monitoring visits with painless diagnostic tests to track disease progression.",
      },
    ],
  },
  {
    category: "Specialty Services",
    services: [
      {
        icon: Glasses,
        title: "Refraction & Spectacle Prescription",
        overview: "Precise measurement of refractive errors and prescription of corrective glasses or contact lenses.",
        whoIsItFor: "Anyone with difficulty seeing clearly at distance or near.",
        symptoms: ["Squinting", "Eye strain", "Headaches after reading", "Difficulty seeing road signs"],
        whatToExpect: "A quick refraction test followed by spectacle prescription. No dilation needed.",
        image: refractionImg,
        imageAlt: "Dr. Amarjit Singh performing a refraction test for spectacle prescription at Singh's Eye Centre",
      },
      {
        icon: Baby,
        title: "Paediatric Ophthalmology",
        overview: "Child-friendly eye examinations, detection of lazy eye (amblyopia), squint (strabismus), and congenital eye conditions.",
        whoIsItFor: "Children from infancy through teenage years, especially those with family history of eye problems.",
        symptoms: ["Squinting or head tilting", "Sitting too close to screens", "Difficulty in school", "Eye misalignment"],
        whatToExpect: "A gentle, engaging examination using age-appropriate techniques and tools.",
      },
      {
        icon: Droplets,
        title: "Dry Eye Treatment",
        overview: "Diagnosis and management of dry eye syndrome through tear evaluation, lifestyle guidance, and appropriate medical therapy.",
        whoIsItFor: "Individuals experiencing chronic eye discomfort, especially screen users and contact lens wearers.",
        symptoms: ["Burning or stinging sensation", "Grittiness or foreign body feeling", "Watery eyes", "Eye fatigue"],
        whatToExpect: "Assessment of tear quality and quantity followed by a tailored treatment plan.",
      },
      {
        icon: Sun,
        title: "Corneal & External Eye Diseases",
        overview: "Diagnosis and treatment of infections, allergies, injuries, and other conditions affecting the cornea and external eye.",
        whoIsItFor: "Patients with eye infections, injuries, allergic eye disease, or corneal conditions.",
        symptoms: ["Redness and discharge", "Pain or irritation", "Light sensitivity", "Swollen eyelids"],
        whatToExpect: "Detailed examination and same-day initiation of treatment in most cases.",
      },
    ],
  },
];

export default function Services() {
  return (
    <div>
      <SEO
        title="Eye Care Services"
        description="Comprehensive eye care services at Singh's Eye Centre - cataract surgery, glaucoma management, diabetic eye screening, paediatric ophthalmology, and more."
      />
      <section className="bg-card py-12 md:py-16" data-testid="section-services-hero">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-accent rounded-full px-3 py-1 mb-4">
            <Eye className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-medium text-accent-foreground">Comprehensive Eye Care</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3" data-testid="text-services-title">
            Our Services
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            From routine eye examinations to advanced surgical procedures, Singh's Eye Centre
            offers a full spectrum of ophthalmic services under one roof.
          </p>
        </div>
      </section>

      {serviceCategories.map((cat, catIdx) => (
        <section
          key={cat.category}
          className={catIdx % 2 === 0 ? "py-12 md:py-16 bg-background" : "py-12 md:py-16 bg-card"}
          data-testid={`section-service-category-${catIdx}`}
        >
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <h2 className="text-xl md:text-2xl font-bold text-foreground mb-6">{cat.category}</h2>
            <div className="flex flex-col gap-6">
              {cat.services.map((service) => (
                <Card key={service.title} data-testid={`card-service-detail-${service.title.toLowerCase().replace(/\s/g, "-")}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="flex items-center justify-center w-10 h-10 rounded-md bg-accent shrink-0">
                        <service.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">{service.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{service.overview}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 pl-0 md:pl-14">
                      <div>
                        <p className="text-xs font-semibold text-foreground uppercase tracking-wide mb-1">Who Is It For</p>
                        <p className="text-sm text-muted-foreground leading-relaxed">{service.whoIsItFor}</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-foreground uppercase tracking-wide mb-1">Common Symptoms</p>
                        <ul className="text-sm text-muted-foreground space-y-0.5">
                          {service.symptoms.map((s) => (
                            <li key={s} className="flex items-start gap-1.5">
                              <ChevronRight className="w-3 h-3 mt-1 text-primary shrink-0" />
                              <span>{s}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-foreground uppercase tracking-wide mb-1">What to Expect</p>
                        <p className="text-sm text-muted-foreground leading-relaxed">{service.whatToExpect}</p>
                      </div>
                    </div>

                    {"image" in service && service.image && (
                      <div className="mt-5 pl-0 md:pl-14">
                        <div className="rounded-md overflow-hidden">
                          <img
                            src={service.image}
                            alt={("imageAlt" in service && service.imageAlt) || service.title}
                            className="w-full rounded-md"
                            data-testid={`img-service-${service.title.toLowerCase().replace(/\s/g, "-")}`}
                          />
                        </div>
                      </div>
                    )}

                    <div className="mt-5 pl-0 md:pl-14 flex flex-wrap gap-3">
                      <Link href="/book-appointment">
                        <Button size="sm" data-testid={`button-book-${service.title.toLowerCase().replace(/\s/g, "-")}`}>
                          <CalendarCheck className="w-3.5 h-3.5 mr-1.5" />
                          Book Appointment
                        </Button>
                      </Link>
                      <Link href="/contact">
                        <Button size="sm" variant="outline" data-testid={`button-enquire-${service.title.toLowerCase().replace(/\s/g, "-")}`}>
                          Enquire
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="py-12 bg-primary" data-testid="section-services-cta">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <h2 className="text-2xl font-bold text-primary-foreground mb-3">
            Not Sure Which Service You Need?
          </h2>
          <p className="text-primary-foreground/80 mb-6 max-w-md mx-auto">
            Book a comprehensive eye examination and let Dr. Singh guide you to the right care.
          </p>
          <Link href="/book-appointment">
            <Button size="lg" variant="outline" className="bg-white text-primary border-white/80" data-testid="button-services-cta-book">
              <CalendarCheck className="w-4 h-4 mr-2" />
              Book Examination
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
