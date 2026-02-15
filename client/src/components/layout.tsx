import { Link, useLocation } from "wouter";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Phone, MapPin, Menu, X, Eye } from "lucide-react";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Doctor", href: "/doctor" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Patient Info", href: "/patient-info" },
  { label: "Contact", href: "/contact" },
];

function Header() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-[999] bg-background/95 backdrop-blur-sm border-b">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-6">
          <Link href="/" data-testid="link-home-logo">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-10 h-10 rounded-md bg-primary">
                <Eye className="w-6 h-6 text-primary-foreground" />
              </div>
              <div className="flex flex-col">
                <span className="text-base font-bold leading-tight tracking-tight text-foreground">Singh's Eye Centre</span>
                <span className="text-xs text-muted-foreground leading-tight hidden sm:block">Dr. Amarjit Singh, M.S. (PGI)</span>
              </div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1" data-testid="nav-desktop">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <Button
                  variant={location === item.href ? "secondary" : "ghost"}
                  size="sm"
                  data-testid={`link-nav-${item.label.toLowerCase().replace(/\s/g, "-")}`}
                >
                  {item.label}
                </Button>
              </Link>
            ))}
            <Link href="/book-appointment">
              <Button size="sm" data-testid="button-book-appointment-nav">
                Book Appointment
              </Button>
            </Link>
          </nav>

          <div className="flex items-center gap-2 lg:hidden">
            <a href="tel:+919872302228" data-testid="link-call-mobile">
              <Button size="icon" variant="ghost">
                <Phone className="w-4 h-4" />
              </Button>
            </a>
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t px-4 py-3 bg-background" data-testid="nav-mobile">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setMobileMenuOpen(false)}>
                  <Button
                    variant={location === item.href ? "secondary" : "ghost"}
                    className="w-full justify-start"
                    data-testid={`link-mobile-nav-${item.label.toLowerCase().replace(/\s/g, "-")}`}
                  >
                    {item.label}
                  </Button>
                </Link>
              ))}
              <Link href="/book-appointment" onClick={() => setMobileMenuOpen(false)}>
                <Button className="w-full mt-2" data-testid="button-book-appointment-mobile">
                  Book Appointment
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

function QuickActions() {
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-2 md:hidden" data-testid="quick-actions">
      <a href="tel:+919872302228" data-testid="link-quick-call">
        <Button size="icon" className="shadow-lg">
          <Phone className="w-5 h-5" />
        </Button>
      </a>
      <a
        href="https://maps.google.com/?q=Singh's+Eye+Centre+Sirhind"
        target="_blank"
        rel="noopener noreferrer"
        data-testid="link-quick-directions"
      >
        <Button size="icon" variant="outline" className="shadow-lg bg-background">
          <MapPin className="w-5 h-5" />
        </Button>
      </a>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-card border-t" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center justify-center w-8 h-8 rounded-md bg-primary">
                <Eye className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-foreground">Singh's Eye Centre</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Providing compassionate, expert eye care to the Sirhind community and surrounding areas.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-3 text-sm">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href}>
                  <span className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                    {item.label}
                  </span>
                </Link>
              ))}
              <Link href="/book-appointment">
                <span className="text-sm text-primary font-medium hover:underline cursor-pointer">
                  Book Appointment
                </span>
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-3 text-sm">Contact</h4>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <div className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-0.5 shrink-0" />
                <a href="tel:+919872302228" className="hover:text-foreground transition-colors" data-testid="link-footer-phone">
                  98723-02228
                </a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>Old Income Tax Building, Ban Road, Near Malhotra Motor, Sirhind, Distt. Fatehgarh Sahib</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t">
          <div className="flex flex-wrap items-center justify-center gap-3 mb-4">
            <span className="text-xs text-muted-foreground">Admin:</span>
            <Link href="/admin/reviews">
              <span className="text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer" data-testid="link-admin-reviews">
                Manage Reviews
              </span>
            </Link>
            <span className="text-xs text-muted-foreground">|</span>
            <Link href="/admin/gallery">
              <span className="text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer" data-testid="link-admin-gallery">
                Manage Gallery
              </span>
            </Link>
            <span className="text-xs text-muted-foreground">|</span>
            <Link href="/admin/appointments">
              <span className="text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer" data-testid="link-admin-appointments">
                View Appointments
              </span>
            </Link>
          </div>
          <p className="text-xs text-muted-foreground text-center">
            &copy; {new Date().getFullYear()} Singh's Eye Centre. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground mt-1 text-center">
            Medical Disclaimer: This website is for informational purposes only and does not constitute medical advice.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <QuickActions />
    </div>
  );
}
