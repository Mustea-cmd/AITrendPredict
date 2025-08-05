import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, decimal, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  name: text("name").notNull(),
  role: text("role").notNull().default("analyst"),
});

export const datasets = pgTable("datasets", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  filename: text("filename").notNull(),
  type: text("type").notNull(), // csv, json
  size: integer("size").notNull(),
  uploadedAt: timestamp("uploaded_at").defaultNow(),
  processedAt: timestamp("processed_at"),
  status: text("status").notNull().default("pending"), // pending, processing, completed, failed
});

export const transactions = pgTable("transactions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  transactionId: text("transaction_id").notNull(),
  customer: text("customer").notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  status: text("status").notNull(), // completed, pending, failed
  prediction: text("prediction"), // high_value, low_risk, fraud_risk, etc.
  date: timestamp("date").defaultNow(),
});

export const kpiMetrics = pgTable("kpi_metrics", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  value: text("value").notNull(),
  change: text("change").notNull(),
  changeType: text("change_type").notNull(), // increase, decrease
  icon: text("icon").notNull(),
  color: text("color").notNull(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const mlModels = pgTable("ml_models", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  type: text("type").notNull(), // linear_regression, random_forest, lstm
  accuracy: decimal("accuracy", { precision: 5, scale: 2 }).notNull(),
  status: text("status").notNull().default("active"), // active, training, inactive
  lastTrainedAt: timestamp("last_trained_at").defaultNow(),
});

export const insights = pgTable("insights", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  type: text("type").notNull(), // opportunity, warning, trend
  confidence: text("confidence").notNull(), // high, medium, low
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).omit({ id: true });
export const insertDatasetSchema = createInsertSchema(datasets).omit({ id: true, uploadedAt: true, processedAt: true });
export const insertTransactionSchema = createInsertSchema(transactions).omit({ id: true, date: true });
export const insertKpiMetricSchema = createInsertSchema(kpiMetrics).omit({ id: true, updatedAt: true });
export const insertMlModelSchema = createInsertSchema(mlModels).omit({ id: true, lastTrainedAt: true });
export const insertInsightSchema = createInsertSchema(insights).omit({ id: true, createdAt: true });

export type User = typeof users.$inferSelect;
export type Dataset = typeof datasets.$inferSelect;
export type Transaction = typeof transactions.$inferSelect;
export type KpiMetric = typeof kpiMetrics.$inferSelect;
export type MlModel = typeof mlModels.$inferSelect;
export type Insight = typeof insights.$inferSelect;

export type InsertUser = z.infer<typeof insertUserSchema>;
export type InsertDataset = z.infer<typeof insertDatasetSchema>;
export type InsertTransaction = z.infer<typeof insertTransactionSchema>;
export type InsertKpiMetric = z.infer<typeof insertKpiMetricSchema>;
export type InsertMlModel = z.infer<typeof insertMlModelSchema>;
export type InsertInsight = z.infer<typeof insertInsightSchema>;
