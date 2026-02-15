import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/components/seo";
import { useQuery } from "@tanstack/react-query";
import type { GalleryItem } from "@shared/schema";
import { Camera, Play, ImageIcon, Youtube } from "lucide-react";
import { useState } from "react";

function extractYoutubeId(url: string): string | null {
  const match = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

export default function Gallery() {
  const { data: items, isLoading } = useQuery<GalleryItem[]>({
    queryKey: ["/api/gallery"],
  });

  const treatments = items
    ? Array.from(new Set(items.map((item) => item.treatmentName)))
    : [];

  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  const filteredItems = activeFilter
    ? items?.filter((item) => item.treatmentName === activeFilter)
    : items;

  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  return (
    <div>
      <SEO
        title="Gallery"
        description="View photos and videos from surgeries and treatments at Singh's Eye Centre, Sirhind."
      />

      <section className="bg-card py-12 md:py-16" data-testid="section-gallery-hero">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-accent rounded-full px-3 py-1 mb-4">
            <Camera className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-medium text-accent-foreground">Our Work</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3" data-testid="text-gallery-title">
            Treatment Gallery
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Browse photos and videos from various surgeries and treatments performed at Singh's Eye Centre.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-background" data-testid="section-gallery-content">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Loading gallery...</p>
            </div>
          ) : !items || items.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <ImageIcon className="w-12 h-12 text-muted-foreground/40 mx-auto mb-4" />
                <p className="text-muted-foreground">Gallery coming soon. Check back later for photos and videos of our treatments.</p>
              </CardContent>
            </Card>
          ) : (
            <>
              {treatments.length > 1 && (
                <div className="flex flex-wrap gap-2 mb-8" data-testid="gallery-filters">
                  <button
                    onClick={() => setActiveFilter(null)}
                    className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                      activeFilter === null
                        ? "bg-primary text-primary-foreground"
                        : "bg-card text-muted-foreground hover-elevate"
                    }`}
                    data-testid="button-filter-all"
                  >
                    All
                  </button>
                  {treatments.map((t) => (
                    <button
                      key={t}
                      onClick={() => setActiveFilter(t)}
                      className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                        activeFilter === t
                          ? "bg-primary text-primary-foreground"
                          : "bg-card text-muted-foreground hover-elevate"
                      }`}
                      data-testid={`button-filter-${t.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredItems?.map((item) => {
                  const isYoutube = item.mediaType === "youtube" && item.youtubeUrl;
                  const ytId = isYoutube ? extractYoutubeId(item.youtubeUrl!) : null;

                  return (
                    <Card
                      key={item.id}
                      className="overflow-visible cursor-pointer hover-elevate"
                      onClick={() => setLightboxItem(item)}
                      data-testid={`card-gallery-${item.id}`}
                    >
                      <div className="relative aspect-video overflow-hidden rounded-t-md">
                        {isYoutube && ytId ? (
                          <>
                            <img
                              src={`https://img.youtube.com/vi/${ytId}/hqdefault.jpg`}
                              alt={item.caption || item.treatmentName}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                              <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center">
                                <Play className="w-5 h-5 text-white ml-0.5 fill-white" />
                              </div>
                            </div>
                          </>
                        ) : item.mediaType.startsWith("video/") ? (
                          <>
                            <video
                              src={item.objectPath || ""}
                              className="w-full h-full object-cover"
                              muted
                              preload="metadata"
                            />
                            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                              <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center">
                                <Play className="w-5 h-5 text-foreground ml-0.5" />
                              </div>
                            </div>
                          </>
                        ) : (
                          <img
                            src={item.objectPath || ""}
                            alt={item.caption || item.treatmentName}
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>
                      <CardContent className="p-3">
                        <p className="text-xs font-medium text-primary mb-0.5">{item.treatmentName}</p>
                        {item.caption && (
                          <p className="text-sm text-muted-foreground">{item.caption}</p>
                        )}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </section>

      {lightboxItem && (() => {
        const isYt = lightboxItem.mediaType === "youtube" && lightboxItem.youtubeUrl;
        const lightboxYtId = isYt ? extractYoutubeId(lightboxItem.youtubeUrl!) : null;

        return (
          <div
            className="fixed inset-0 z-[1000] bg-black/80 flex items-center justify-center p-4"
            onClick={() => setLightboxItem(null)}
            data-testid="lightbox-overlay"
          >
            <div
              className="max-w-4xl w-full max-h-[90vh] flex flex-col relative"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative bg-black rounded-md overflow-hidden">
                {isYt && lightboxYtId ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${lightboxYtId}?autoplay=1`}
                    className="w-full aspect-video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    title={lightboxItem.caption || lightboxItem.treatmentName}
                    data-testid="lightbox-youtube"
                  />
                ) : lightboxItem.mediaType.startsWith("video/") ? (
                  <video
                    src={lightboxItem.objectPath || ""}
                    className="w-full max-h-[75vh] object-contain"
                    controls
                    autoPlay
                    data-testid="lightbox-video"
                  />
                ) : (
                  <img
                    src={lightboxItem.objectPath || ""}
                    alt={lightboxItem.caption || lightboxItem.treatmentName}
                    className="w-full max-h-[75vh] object-contain"
                    data-testid="lightbox-image"
                  />
                )}
              </div>
              <div className="mt-3 text-center">
                <p className="text-white font-medium">{lightboxItem.treatmentName}</p>
                {lightboxItem.caption && (
                  <p className="text-white/70 text-sm mt-1">{lightboxItem.caption}</p>
                )}
              </div>
              <button
                className="absolute top-4 right-4 text-white/80 hover:text-white text-3xl font-light leading-none"
                onClick={() => setLightboxItem(null)}
                data-testid="button-close-lightbox"
              >
                &times;
              </button>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
