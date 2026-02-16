import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import SEO from "@/components/seo";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Star, CheckCircle, Send, Copy, Check, Share2 } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

function ShareBar() {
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
    <div className="flex items-center justify-center gap-2 flex-wrap mt-4" data-testid="share-review-bar">
      <span className="text-xs text-muted-foreground flex items-center gap-1">
        <Share2 className="w-3 h-3" />
        Share this form:
      </span>
      <Button
        size="sm"
        variant="outline"
        onClick={handleCopy}
        data-testid="button-copy-review-link-page"
      >
        {copied ? <Check className="w-3.5 h-3.5 mr-1.5" /> : <Copy className="w-3.5 h-3.5 mr-1.5" />}
        {copied ? "Copied" : "Copy Link"}
      </Button>
      <Button
        size="sm"
        variant="outline"
        onClick={handleWhatsApp}
        data-testid="button-whatsapp-review-link-page"
      >
        <SiWhatsapp className="w-3.5 h-3.5 mr-1.5" />
        WhatsApp
      </Button>
    </div>
  );
}

export default function SubmitReview() {
  const [submitted, setSubmitted] = useState(false);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [title, setTitle] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [dateOfVisit, setDateOfVisit] = useState("");
  const [relation, setRelation] = useState("");
  const [reviewText, setReviewText] = useState("");
  const { toast } = useToast();

  const submitMutation = useMutation({
    mutationFn: async () => {
      const res = await apiRequest("POST", "/api/reviews", {
        title,
        name,
        phone,
        service,
        rating,
        reviewText,
        dateOfVisit,
        relation,
      });
      return res.json();
    },
    onSuccess: () => {
      setSubmitted(true);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to submit review. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) {
      toast({
        title: "Rating Required",
        description: "Please select a star rating before submitting.",
        variant: "destructive",
      });
      return;
    }
    submitMutation.mutate();
  };

  if (submitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-background px-4">
        <Card className="max-w-md w-full">
          <CardContent className="p-8 text-center">
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-2" data-testid="text-review-success">
              Thank You for Your Feedback
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              Your review has been submitted successfully. It will appear on our website once approved by our team.
            </p>
            <Button onClick={() => {
              setSubmitted(false);
              setRating(0);
              setTitle("");
              setName("");
              setPhone("");
              setService("");
              setDateOfVisit("");
              setRelation("");
              setReviewText("");
            }} variant="outline" data-testid="button-submit-another-review">
              Submit Another Review
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <SEO
        title="Share Your Experience"
        description="Share your experience at Singh's Eye Centre. Your feedback helps us improve and helps other patients make informed decisions."
      />
      <section className="bg-card py-12 md:py-16" data-testid="section-review-hero">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-accent rounded-full px-3 py-1 mb-4">
            <Star className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-medium text-accent-foreground">Patient Feedback</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3" data-testid="text-review-title">
            Share Your Experience
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Your feedback is valuable to us. Please share your experience so we can continue to improve our services.
          </p>
          <ShareBar />
        </div>
      </section>

      <section className="py-12 md:py-16 bg-background" data-testid="section-review-form">
        <div className="max-w-2xl mx-auto px-4 md:px-6">
          <Card>
            <CardContent className="p-6">
              <form onSubmit={handleSubmit} className="space-y-5" data-testid="form-review">
                <div className="grid grid-cols-1 sm:grid-cols-[100px_1fr] gap-4">
                  <div className="space-y-2">
                    <Label>Title *</Label>
                    <Select required value={title} onValueChange={setTitle}>
                      <SelectTrigger data-testid="select-trigger-review-title">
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
                    <Label htmlFor="review-name">Name *</Label>
                    <Input
                      id="review-name"
                      placeholder="Full name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      data-testid="input-review-name"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="review-phone">Phone *</Label>
                    <Input
                      id="review-phone"
                      type="tel"
                      placeholder="98XXX-XXXXX"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      data-testid="input-review-phone"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Relation to Patient *</Label>
                    <Select required value={relation} onValueChange={setRelation}>
                      <SelectTrigger data-testid="select-trigger-review-relation">
                        <SelectValue placeholder="Select relation" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Self">Self (Patient)</SelectItem>
                        <SelectItem value="Family Member">Family Member</SelectItem>
                        <SelectItem value="Caregiver">Caregiver</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Service Received *</Label>
                    <Select required value={service} onValueChange={setService}>
                      <SelectTrigger data-testid="select-trigger-review-service">
                        <SelectValue placeholder="Select service" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Cataract Surgery">Cataract Surgery</SelectItem>
                        <SelectItem value="Glaucoma Treatment">Glaucoma Treatment</SelectItem>
                        <SelectItem value="Comprehensive Eye Exam">Comprehensive Eye Exam</SelectItem>
                        <SelectItem value="Diabetic Eye Screening">Diabetic Eye Screening</SelectItem>
                        <SelectItem value="Paediatric Eye Care">Paediatric Eye Care</SelectItem>
                        <SelectItem value="Refraction & Spectacles">Refraction & Spectacles</SelectItem>
                        <SelectItem value="Dry Eye Treatment">Dry Eye Treatment</SelectItem>
                        <SelectItem value="Corneal Treatment">Corneal Treatment</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="review-date">Date of Visit *</Label>
                    <Input
                      id="review-date"
                      type="date"
                      required
                      value={dateOfVisit}
                      onChange={(e) => setDateOfVisit(e.target.value)}
                      data-testid="input-review-date"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Your Rating *</Label>
                  <div className="flex items-center gap-1" data-testid="rating-stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="p-0.5 transition-colors"
                        data-testid={`button-star-${star}`}
                      >
                        <Star
                          className={`w-7 h-7 ${
                            star <= (hoverRating || rating)
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-muted-foreground/30"
                          }`}
                        />
                      </button>
                    ))}
                    {rating > 0 && (
                      <span className="text-sm text-muted-foreground ml-2">
                        {rating === 1 && "Poor"}
                        {rating === 2 && "Fair"}
                        {rating === 3 && "Good"}
                        {rating === 4 && "Very Good"}
                        {rating === 5 && "Excellent"}
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="review-text">Your Experience *</Label>
                  <Textarea
                    id="review-text"
                    placeholder="Please describe your experience with Dr. Singh and the clinic..."
                    className="resize-none"
                    rows={5}
                    required
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    data-testid="textarea-review"
                  />
                </div>

                <p className="text-xs text-muted-foreground">
                  Your phone number will not be displayed publicly. Your name and review will be shown on our website once approved.
                </p>

                <Button
                  type="submit"
                  className="w-full"
                  disabled={submitMutation.isPending}
                  data-testid="button-submit-review"
                >
                  {submitMutation.isPending ? (
                    "Submitting..."
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Submit Review
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
