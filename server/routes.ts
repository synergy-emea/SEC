import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertReviewSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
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

  return httpServer;
}
