import { type User, type InsertUser, type Review, type InsertReview, reviews } from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createReview(review: InsertReview): Promise<Review>;
  getApprovedReviews(): Promise<Review[]>;
  getAllReviews(): Promise<Review[]>;
  getReview(id: string): Promise<Review | undefined>;
  approveReview(id: string): Promise<Review | undefined>;
  hideReview(id: string): Promise<Review | undefined>;
  unhideReview(id: string): Promise<Review | undefined>;
  deleteReview(id: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    return undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    return { ...insertUser, id };
  }

  async createReview(review: InsertReview): Promise<Review> {
    const [created] = await db.insert(reviews).values(review).returning();
    return created;
  }

  async getApprovedReviews(): Promise<Review[]> {
    return db
      .select()
      .from(reviews)
      .where(eq(reviews.approved, true))
      .orderBy(desc(reviews.createdAt));
  }

  async getAllReviews(): Promise<Review[]> {
    return db
      .select()
      .from(reviews)
      .orderBy(desc(reviews.createdAt));
  }

  async getReview(id: string): Promise<Review | undefined> {
    const [review] = await db.select().from(reviews).where(eq(reviews.id, id));
    return review;
  }

  async approveReview(id: string): Promise<Review | undefined> {
    const [updated] = await db
      .update(reviews)
      .set({ approved: true, hidden: false })
      .where(eq(reviews.id, id))
      .returning();
    return updated;
  }

  async hideReview(id: string): Promise<Review | undefined> {
    const [updated] = await db
      .update(reviews)
      .set({ hidden: true, approved: false })
      .where(eq(reviews.id, id))
      .returning();
    return updated;
  }

  async unhideReview(id: string): Promise<Review | undefined> {
    const [updated] = await db
      .update(reviews)
      .set({ hidden: false })
      .where(eq(reviews.id, id))
      .returning();
    return updated;
  }

  async deleteReview(id: string): Promise<void> {
    await db.delete(reviews).where(eq(reviews.id, id));
  }
}

export const storage = new DatabaseStorage();
