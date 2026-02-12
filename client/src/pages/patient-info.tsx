import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/components/seo";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Eye,
  ClipboardList,
  CalendarCheck,
  AlertTriangle,
  CreditCard,
  HelpCircle,
  CheckCircle,
} from "lucide-react";

const checklist = [
  "Any previous eye records, prescriptions, or test reports",
  "List of current medications (eye drops and general)",
  "Your current spectacles or contact lenses",
  "Valid ID proof for registration",
  "Insurance card (if applicable)",
  "A companion/driver if you expect your eyes to be dilated",
];

const faqs = [
  {
    q: "How long does a comprehensive eye exam take?",
    a: "A thorough eye examination typically takes 30 to 45 minutes. If dilation drops are used, please allow an additional 20-30 minutes for the drops to take effect.",
  },
  {
    q: "Will I be able to drive after my appointment?",
    a: "If your eyes are dilated during the examination, your near vision and light sensitivity will be temporarily affected for 4-6 hours. We recommend arranging for someone to drive you home, or using public transport.",
  },
  {
    q: "How often should I get my eyes checked?",
    a: "Adults over 40 should have a comprehensive eye exam every 1-2 years. Diabetic patients should be screened annually. Children should have their first eye exam by age 3, and then before starting school.",
  },
  {
    q: "Do I need a referral to see Dr. Singh?",
    a: "No referral is necessary. You can directly book an appointment with our clinic. However, if you are being referred by another doctor, please bring the referral letter.",
  },
  {
    q: "What types of cataract lenses (IOLs) are available?",
    a: "We offer a range of IOLs including standard monofocal lenses, multifocal lenses for both distance and near vision, and toric lenses for patients with astigmatism. Dr. Singh will recommend the best option during your consultation.",
  },
  {
    q: "Is cataract surgery painful?",
    a: "No. Cataract surgery is performed under local anaesthesia (numbing drops). Most patients feel only mild pressure during the procedure. The surgery itself typically takes 15-20 minutes.",
  },
  {
    q: "What should I do if I experience a sudden change in vision?",
    a: "Any sudden loss of vision, flashes of light, a shower of new floaters, or a curtain-like shadow in your field of view should be treated as an emergency. Contact our clinic immediately or visit the nearest emergency department.",
  },
  {
    q: "Do you treat children?",
    a: "Yes. Dr. Singh provides paediatric ophthalmology services including screening for lazy eye, squint, and refractive errors in children. Early detection is crucial for effective treatment.",
  },
];

export default function PatientInfo() {
  return (
    <div>
      <SEO
        title="Patient Information"
        description="Prepare for your visit to Singh's Eye Centre. First visit checklist, dilation notice, payment info, and frequently asked questions about eye care."
      />
      <section className="bg-card py-12 md:py-16" data-testid="section-patient-hero">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-accent rounded-full px-3 py-1 mb-4">
            <HelpCircle className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-medium text-accent-foreground">Patient Information</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3" data-testid="text-patient-info-title">
            Preparing for Your Visit
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Everything you need to know before, during, and after your appointment at Singh's Eye Centre.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-background" data-testid="section-checklist">
        <div className="max-w-3xl mx-auto px-4 md:px-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center justify-center w-10 h-10 rounded-md bg-accent shrink-0">
              <ClipboardList className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-foreground">First Visit Checklist</h2>
          </div>

          <Card>
            <CardContent className="p-5">
              <p className="text-sm text-muted-foreground mb-4">
                Please bring the following items to your first appointment to help us serve you better:
              </p>
              <ul className="space-y-3">
                {checklist.map((item, i) => (
                  <li key={i} className="flex items-start gap-3" data-testid={`checklist-item-${i}`}>
                    <CheckCircle className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    <span className="text-sm text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-card" data-testid="section-dilation-note">
        <div className="max-w-3xl mx-auto px-4 md:px-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center justify-center w-10 h-10 rounded-md bg-accent shrink-0">
              <AlertTriangle className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-foreground">Dilation Notice</h2>
          </div>

          <Card>
            <CardContent className="p-5">
              <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                During your eye examination, Dr. Singh may administer dilating eye drops to
                get a better view of the internal structures of your eye, including the retina
                and optic nerve. This is a routine and painless part of a comprehensive eye check-up.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                <strong className="text-foreground">Important:</strong> Dilation causes temporary
                blurring of near vision and increased light sensitivity for approximately 4-6 hours.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                We strongly recommend bringing sunglasses and arranging for someone to drive you
                home after your appointment if dilation is anticipated.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-background" data-testid="section-payment">
        <div className="max-w-3xl mx-auto px-4 md:px-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center justify-center w-10 h-10 rounded-md bg-accent shrink-0">
              <CreditCard className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-foreground">Payment Information</h2>
          </div>

          <Card>
            <CardContent className="p-5">
              <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                We accept cash payments and major digital payment methods (UPI, Google Pay, PhonePe).
                Payment is expected at the time of service.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                For surgical procedures, a detailed cost estimate will be provided during your
                pre-operative consultation. Please feel free to discuss any financial concerns
                with our staff — we are committed to making quality eye care accessible.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-card" data-testid="section-faqs">
        <div className="max-w-3xl mx-auto px-4 md:px-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center justify-center w-10 h-10 rounded-md bg-accent shrink-0">
              <HelpCircle className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-foreground">Frequently Asked Questions</h2>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} data-testid={`faq-item-${i}`}>
                <AccordionTrigger className="text-left text-sm font-medium">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="py-12 bg-primary" data-testid="section-patient-cta">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <h2 className="text-2xl font-bold text-primary-foreground mb-3">
            Have More Questions?
          </h2>
          <p className="text-primary-foreground/80 mb-6 max-w-md mx-auto">
            Our staff is happy to help. Contact us or book your appointment directly.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/book-appointment">
              <Button size="lg" variant="outline" className="bg-white text-primary border-white/80" data-testid="button-patient-cta-book">
                <CalendarCheck className="w-4 h-4 mr-2" />
                Book Appointment
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="text-primary-foreground border-primary-foreground/30 backdrop-blur-sm bg-white/10" data-testid="button-patient-cta-contact">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
