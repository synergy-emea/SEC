import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Layout from "@/components/layout";
import Home from "@/pages/home";
import Doctor from "@/pages/doctor";
import Services from "@/pages/services";
import PatientInfo from "@/pages/patient-info";
import BookAppointment from "@/pages/book-appointment";
import Contact from "@/pages/contact";
import SubmitReview from "@/pages/submit-review";
import AdminReviews from "@/pages/admin-reviews";
import Gallery from "@/pages/gallery";
import AdminGallery from "@/pages/admin-gallery";
import AdminAppointments from "@/pages/admin-appointments";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/doctor" component={Doctor} />
        <Route path="/services" component={Services} />
        <Route path="/gallery" component={Gallery} />
        <Route path="/patient-info" component={PatientInfo} />
        <Route path="/book-appointment" component={BookAppointment} />
        <Route path="/contact" component={Contact} />
        <Route path="/submit-review" component={SubmitReview} />
        <Route path="/admin/reviews" component={AdminReviews} />
        <Route path="/admin/gallery" component={AdminGallery} />
        <Route path="/admin/appointments" component={AdminAppointments} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
}

export default App;
