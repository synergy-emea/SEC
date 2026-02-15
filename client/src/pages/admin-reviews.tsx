import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/components/seo";
import { Star, Eye, EyeOff, Trash2, CheckCircle, Shield } from "lucide-react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Review } from "@shared/schema";
import { Badge } from "@/components/ui/badge";

export default function AdminReviews() {
  const { toast } = useToast();

  const { data: reviews, isLoading } = useQuery<Review[]>({
    queryKey: ["/api/admin/reviews"],
  });

  const approveMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("PATCH", `/api/admin/reviews/${id}/approve`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/reviews"] });
      queryClient.invalidateQueries({ queryKey: ["/api/reviews"] });
      toast({ title: "Review approved and now visible on the website." });
    },
  });

  const hideMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("PATCH", `/api/admin/reviews/${id}/hide`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/reviews"] });
      queryClient.invalidateQueries({ queryKey: ["/api/reviews"] });
      toast({ title: "Review hidden from the website." });
    },
  });

  const unhideMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("PATCH", `/api/admin/reviews/${id}/unhide`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/reviews"] });
      queryClient.invalidateQueries({ queryKey: ["/api/reviews"] });
      toast({ title: "Review is now visible again." });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/admin/reviews/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/reviews"] });
      queryClient.invalidateQueries({ queryKey: ["/api/reviews"] });
      toast({ title: "Review permanently deleted." });
    },
  });

  const getStatusBadge = (review: Review) => {
    if (review.hidden) return <Badge variant="destructive">Hidden</Badge>;
    if (review.approved) return <Badge variant="default">Approved</Badge>;
    return <Badge variant="secondary">Pending</Badge>;
  };

  return (
    <div>
      <SEO title="Manage Reviews" description="Admin panel to manage patient reviews." />
      <section className="bg-card py-12 md:py-16" data-testid="section-admin-hero">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-accent rounded-full px-3 py-1 mb-4">
            <Shield className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-medium text-accent-foreground">Admin Panel</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3" data-testid="text-admin-title">
            Manage Patient Reviews
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Approve, hide, or delete patient reviews. Only approved reviews appear on the website.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-background" data-testid="section-admin-reviews">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Loading reviews...</p>
            </div>
          ) : !reviews || reviews.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <p className="text-muted-foreground">No reviews have been submitted yet.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="flex flex-col gap-4">
              <p className="text-sm text-muted-foreground mb-2">
                {reviews.length} review{reviews.length !== 1 ? "s" : ""} total
              </p>
              {reviews.map((review) => (
                <Card key={review.id} data-testid={`card-admin-review-${review.id}`}>
                  <CardContent className="p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-foreground">
                            {review.title} {review.firstName} {review.lastName}
                          </h3>
                          {getStatusBadge(review)}
                        </div>
                        <div className="flex items-center gap-1 mb-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`w-4 h-4 ${
                                star <= review.rating
                                  ? "fill-yellow-400 text-yellow-400"
                                  : "text-muted-foreground/30"
                              }`}
                            />
                          ))}
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {review.service} | {review.relation} | Visited: {review.dateOfVisit} | Phone: {review.phone}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm text-foreground leading-relaxed mb-4">
                      "{review.reviewText}"
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {!review.approved && !review.hidden && (
                        <Button
                          size="sm"
                          onClick={() => approveMutation.mutate(review.id)}
                          disabled={approveMutation.isPending}
                          data-testid={`button-approve-${review.id}`}
                        >
                          <CheckCircle className="w-3.5 h-3.5 mr-1.5" />
                          Approve
                        </Button>
                      )}
                      {!review.hidden ? (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => hideMutation.mutate(review.id)}
                          disabled={hideMutation.isPending}
                          data-testid={`button-hide-${review.id}`}
                        >
                          <EyeOff className="w-3.5 h-3.5 mr-1.5" />
                          Hide
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => unhideMutation.mutate(review.id)}
                          disabled={unhideMutation.isPending}
                          data-testid={`button-unhide-${review.id}`}
                        >
                          <Eye className="w-3.5 h-3.5 mr-1.5" />
                          Unhide
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-destructive"
                        onClick={() => {
                          if (window.confirm("Are you sure you want to permanently delete this review?")) {
                            deleteMutation.mutate(review.id);
                          }
                        }}
                        disabled={deleteMutation.isPending}
                        data-testid={`button-delete-${review.id}`}
                      >
                        <Trash2 className="w-3.5 h-3.5 mr-1.5" />
                        Delete
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
