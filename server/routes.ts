import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertReviewSchema, insertGalleryItemSchema, insertAppointmentSchema } from "@shared/schema";
import { registerObjectStorageRoutes } from "./replit_integrations/object_storage";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  registerObjectStorageRoutes(app);

  app.post("/api/reviews", async (req, res) => {
    try {
      const parsed = insertReviewSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid review data", errors: parsed.error.errors });
      }
      const review = await storage.createReview(parsed.data);
      return res.status(201).json(review);
    } catch (error) {
      return res.status(500).json({ message: "Failed to submit review" });
    }
  });

  app.get("/api/reviews", async (_req, res) => {
    try {
      const approved = await storage.getApprovedReviews();
      const visible = approved.filter((r) => !r.hidden);
      return res.json(visible);
    } catch (error) {
      return res.status(500).json({ message: "Failed to fetch reviews" });
    }
  });

  app.get("/api/admin/reviews", async (_req, res) => {
    try {
      const all = await storage.getAllReviews();
      return res.json(all);
    } catch (error) {
      return res.status(500).json({ message: "Failed to fetch reviews" });
    }
  });

  app.patch("/api/admin/reviews/:id/approve", async (req, res) => {
    try {
      const review = await storage.approveReview(req.params.id);
      if (!review) return res.status(404).json({ message: "Review not found" });
      return res.json(review);
    } catch (error) {
      return res.status(500).json({ message: "Failed to approve review" });
    }
  });

  app.patch("/api/admin/reviews/:id/hide", async (req, res) => {
    try {
      const review = await storage.hideReview(req.params.id);
      if (!review) return res.status(404).json({ message: "Review not found" });
      return res.json(review);
    } catch (error) {
      return res.status(500).json({ message: "Failed to hide review" });
    }
  });

  app.patch("/api/admin/reviews/:id/unhide", async (req, res) => {
    try {
      const review = await storage.unhideReview(req.params.id);
      if (!review) return res.status(404).json({ message: "Review not found" });
      return res.json(review);
    } catch (error) {
      return res.status(500).json({ message: "Failed to unhide review" });
    }
  });

  app.delete("/api/admin/reviews/:id", async (req, res) => {
    try {
      await storage.deleteReview(req.params.id);
      return res.json({ message: "Review deleted" });
    } catch (error) {
      return res.status(500).json({ message: "Failed to delete review" });
    }
  });

  app.get("/api/gallery", async (_req, res) => {
    try {
      const items = await storage.getAllGalleryItems();
      return res.json(items);
    } catch (error) {
      return res.status(500).json({ message: "Failed to fetch gallery items" });
    }
  });

  app.post("/api/admin/gallery", async (req, res) => {
    try {
      const parsed = insertGalleryItemSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid gallery data", errors: parsed.error.errors });
      }
      const item = await storage.createGalleryItem(parsed.data);
      return res.status(201).json(item);
    } catch (error) {
      return res.status(500).json({ message: "Failed to create gallery item" });
    }
  });

  app.patch("/api/admin/gallery/:id", async (req, res) => {
    try {
      const partial = insertGalleryItemSchema.partial().safeParse(req.body);
      if (!partial.success) {
        return res.status(400).json({ message: "Invalid gallery data", errors: partial.error.errors });
      }
      const item = await storage.updateGalleryItem(req.params.id, partial.data);
      if (!item) return res.status(404).json({ message: "Gallery item not found" });
      return res.json(item);
    } catch (error) {
      return res.status(500).json({ message: "Failed to update gallery item" });
    }
  });

  app.delete("/api/admin/gallery/:id", async (req, res) => {
    try {
      await storage.deleteGalleryItem(req.params.id);
      return res.json({ message: "Gallery item deleted" });
    } catch (error) {
      return res.status(500).json({ message: "Failed to delete gallery item" });
    }
  });

  app.post("/api/appointments", async (req, res) => {
    try {
      const parsed = insertAppointmentSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid appointment data", errors: parsed.error.errors });
      }
      const appointment = await storage.createAppointment(parsed.data);
      return res.status(201).json(appointment);
    } catch (error) {
      return res.status(500).json({ message: "Failed to submit appointment request" });
    }
  });

  app.get("/api/admin/appointments", async (_req, res) => {
    try {
      const all = await storage.getAllAppointments();
      return res.json(all);
    } catch (error) {
      return res.status(500).json({ message: "Failed to fetch appointments" });
    }
  });

  return httpServer;
}
