import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import SEO from "@/components/seo";
import { Shield, Upload, Trash2, Play, Loader2, ImageIcon, Link2, Youtube } from "lucide-react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useUpload } from "@/hooks/use-upload";
import type { GalleryItem } from "@shared/schema";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const treatmentOptions = [
  "Cataract Surgery",
  "Glaucoma Treatment",
  "Retina Treatment",
  "Cornea Treatment",
  "Pediatric Eye Care",
  "Refractive Surgery",
  "Oculoplasty",
  "General Eye Care",
  "Other",
];

function extractYoutubeId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return null;
}

export default function AdminGallery() {
  const { toast } = useToast();
  const [uploadMode, setUploadMode] = useState<"file" | "youtube">("file");
  const [treatmentName, setTreatmentName] = useState("");
  const [customTreatment, setCustomTreatment] = useState("");
  const [caption, setCaption] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [youtubeUrl, setYoutubeUrl] = useState("");

  const { data: items, isLoading } = useQuery<GalleryItem[]>({
    queryKey: ["/api/gallery"],
  });

  const { uploadFile, isUploading } = useUpload({
    onError: (error) => {
      toast({ title: "Upload failed", description: error.message, variant: "destructive" });
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: { treatmentName: string; caption: string; mediaType: string; objectPath?: string; youtubeUrl?: string }) => {
      await apiRequest("POST", "/api/admin/gallery", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/gallery"] });
      toast({ title: "Media added to gallery successfully." });
      setTreatmentName("");
      setCustomTreatment("");
      setCaption("");
      setSelectedFile(null);
      setPreviewUrl(null);
      setYoutubeUrl("");
    },
    onError: () => {
      toast({ title: "Failed to save gallery item.", variant: "destructive" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/admin/gallery/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/gallery"] });
      toast({ title: "Gallery item deleted." });
    },
  });

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validTypes = ["image/jpeg", "image/png", "image/webp", "video/mp4", "video/webm", "video/quicktime"];
    if (!validTypes.includes(file.type)) {
      toast({ title: "Please select an image (JPEG, PNG, WebP) or video (MP4, WebM) file.", variant: "destructive" });
      return;
    }

    if (file.size > 50 * 1024 * 1024) {
      toast({ title: "File size must be under 50MB.", variant: "destructive" });
      return;
    }

    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleSubmit = async () => {
    const finalTreatmentName = treatmentName === "Other" ? customTreatment : treatmentName;
    if (!finalTreatmentName) {
      toast({ title: "Please select or enter a treatment name.", variant: "destructive" });
      return;
    }

    if (uploadMode === "youtube") {
      const videoId = extractYoutubeId(youtubeUrl);
      if (!videoId) {
        toast({ title: "Please enter a valid YouTube URL.", variant: "destructive" });
        return;
      }
      createMutation.mutate({
        treatmentName: finalTreatmentName,
        caption,
        mediaType: "youtube",
        youtubeUrl: youtubeUrl,
      });
    } else {
      if (!selectedFile) {
        toast({ title: "Please select a file to upload.", variant: "destructive" });
        return;
      }
      const uploadResult = await uploadFile(selectedFile);
      if (!uploadResult) return;
      createMutation.mutate({
        treatmentName: finalTreatmentName,
        caption,
        mediaType: selectedFile.type,
        objectPath: uploadResult.objectPath,
      });
    }
  };

  const isBusy = isUploading || createMutation.isPending;
  const youtubeVideoId = youtubeUrl ? extractYoutubeId(youtubeUrl) : null;

  const groupedItems = items?.reduce<Record<string, GalleryItem[]>>((acc, item) => {
    if (!acc[item.treatmentName]) acc[item.treatmentName] = [];
    acc[item.treatmentName].push(item);
    return acc;
  }, {});

  return (
    <div>
      <SEO title="Manage Gallery" description="Admin panel to manage treatment gallery photos and videos." />

      <section className="bg-card py-12 md:py-16" data-testid="section-admin-gallery-hero">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-accent rounded-full px-3 py-1 mb-4">
            <Shield className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-medium text-accent-foreground">Admin Panel</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3" data-testid="text-admin-gallery-title">
            Manage Gallery
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Upload photos and videos of treatments and surgeries. All uploads are publicly visible in the Gallery.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <Card className="mb-8" data-testid="card-upload-form">
            <CardContent className="p-5">
              <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <Upload className="w-5 h-5 text-primary" />
                Upload New Media
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <Label htmlFor="treatmentName" className="mb-1.5 block text-sm">Treatment / Surgery Name</Label>
                  <Select value={treatmentName} onValueChange={setTreatmentName}>
                    <SelectTrigger data-testid="select-trigger-treatment">
                      <SelectValue placeholder="Select treatment..." />
                    </SelectTrigger>
                    <SelectContent>
                      {treatmentOptions.map((opt) => (
                        <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {treatmentName === "Other" && (
                    <Input
                      className="mt-2"
                      placeholder="Enter treatment name..."
                      value={customTreatment}
                      onChange={(e) => setCustomTreatment(e.target.value)}
                      data-testid="input-custom-treatment"
                    />
                  )}
                </div>
                <div>
                  <Label htmlFor="caption" className="mb-1.5 block text-sm">Caption (optional)</Label>
                  <Input
                    id="caption"
                    placeholder="Brief description..."
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    data-testid="input-caption"
                  />
                </div>
              </div>

              <div className="mb-4">
                <Label className="mb-1.5 block text-sm">Media Source</Label>
                <div className="flex gap-2 mb-3">
                  <Button
                    type="button"
                    size="sm"
                    variant={uploadMode === "file" ? "default" : "outline"}
                    onClick={() => setUploadMode("file")}
                    data-testid="button-mode-file"
                    className="toggle-elevate"
                  >
                    <Upload className="w-3.5 h-3.5 mr-1.5" />
                    Upload File
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant={uploadMode === "youtube" ? "default" : "outline"}
                    onClick={() => setUploadMode("youtube")}
                    data-testid="button-mode-youtube"
                    className="toggle-elevate"
                  >
                    <Youtube className="w-3.5 h-3.5 mr-1.5" />
                    YouTube Link
                  </Button>
                </div>

                {uploadMode === "file" ? (
                  <>
                    <Input
                      id="file"
                      type="file"
                      accept="image/jpeg,image/png,image/webp,video/mp4,video/webm,video/quicktime"
                      onChange={handleFileSelect}
                      data-testid="input-file"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Accepted: JPEG, PNG, WebP, MP4, WebM. Max 50MB.
                    </p>
                  </>
                ) : (
                  <>
                    <Input
                      placeholder="https://www.youtube.com/watch?v=..."
                      value={youtubeUrl}
                      onChange={(e) => setYoutubeUrl(e.target.value)}
                      data-testid="input-youtube-url"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Paste a YouTube video URL (e.g. youtube.com/watch?v=... or youtu.be/...)
                    </p>
                  </>
                )}
              </div>

              {uploadMode === "file" && previewUrl && selectedFile && (
                <div className="mb-4 rounded-md overflow-hidden border bg-card max-w-xs">
                  {selectedFile.type.startsWith("video/") ? (
                    <video src={previewUrl} className="w-full aspect-video object-cover" controls muted />
                  ) : (
                    <img src={previewUrl} alt="Preview" className="w-full aspect-video object-cover" />
                  )}
                </div>
              )}

              {uploadMode === "youtube" && youtubeVideoId && (
                <div className="mb-4 rounded-md overflow-hidden border bg-card max-w-sm">
                  <iframe
                    src={`https://www.youtube.com/embed/${youtubeVideoId}`}
                    className="w-full aspect-video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    title="YouTube preview"
                  />
                </div>
              )}

              <Button
                onClick={handleSubmit}
                disabled={isBusy || (!treatmentName || (treatmentName === "Other" && !customTreatment)) || (uploadMode === "file" ? !selectedFile : !youtubeVideoId)}
                data-testid="button-upload-gallery"
              >
                {isBusy ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Uploading...
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4 mr-2" />
                    Upload to Gallery
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          <h2 className="text-lg font-semibold text-foreground mb-4">Existing Gallery Items</h2>

          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Loading gallery...</p>
            </div>
          ) : !items || items.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <ImageIcon className="w-10 h-10 text-muted-foreground/40 mx-auto mb-3" />
                <p className="text-muted-foreground">No gallery items yet. Upload your first photo or video above.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="flex flex-col gap-6">
              {groupedItems && Object.entries(groupedItems).map(([treatment, treatmentItems]) => (
                <div key={treatment}>
                  <h3 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                    {treatment}
                    <Badge variant="secondary" className="text-xs">{treatmentItems.length}</Badge>
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                    {treatmentItems.map((item) => (
                      <Card key={item.id} className="overflow-visible" data-testid={`card-admin-gallery-${item.id}`}>
                        <div className="relative aspect-video overflow-hidden rounded-t-md">
                          {item.mediaType === "youtube" && item.youtubeUrl ? (() => {
                            const vid = extractYoutubeId(item.youtubeUrl);
                            return vid ? (
                              <img
                                src={`https://img.youtube.com/vi/${vid}/mqdefault.jpg`}
                                alt={item.caption || item.treatmentName}
                                className="w-full h-full object-cover"
                              />
                            ) : null;
                          })() : item.mediaType.startsWith("video/") ? (
                            <>
                              <video src={item.objectPath || ""} className="w-full h-full object-cover" muted preload="metadata" />
                              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                                <Play className="w-6 h-6 text-white" />
                              </div>
                            </>
                          ) : (
                            <img src={item.objectPath || ""} alt={item.caption || item.treatmentName} className="w-full h-full object-cover" />
                          )}
                          {item.mediaType === "youtube" && (
                            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                              <Youtube className="w-6 h-6 text-red-500" />
                            </div>
                          )}
                        </div>
                        <CardContent className="p-2">
                          {item.caption && (
                            <p className="text-xs text-muted-foreground truncate mb-1">{item.caption}</p>
                          )}
                          <Button
                            size="sm"
                            variant="outline"
                            className="w-full text-destructive"
                            onClick={() => {
                              if (window.confirm("Delete this gallery item?")) {
                                deleteMutation.mutate(item.id);
                              }
                            }}
                            disabled={deleteMutation.isPending}
                            data-testid={`button-delete-gallery-${item.id}`}
                          >
                            <Trash2 className="w-3 h-3 mr-1" />
                            Delete
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
