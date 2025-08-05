import type { Express, Request } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import multer from "multer";
import { z } from "zod";
import { insertDatasetSchema, insertTransactionSchema } from "@shared/schema";

interface MulterRequest extends Request {
  file?: Express.Multer.File;
}

const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

export async function registerRoutes(app: Express): Promise<Server> {
  // KPI Metrics
  app.get("/api/kpi-metrics", async (req, res) => {
    try {
      const metrics = await storage.getKpiMetrics();
      res.json(metrics);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch KPI metrics" });
    }
  });

  // Transactions
  app.get("/api/transactions", async (req, res) => {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;
      
      const result = await storage.getTransactionsPaginated(page, limit);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch transactions" });
    }
  });

  app.post("/api/transactions", async (req, res) => {
    try {
      const validatedData = insertTransactionSchema.parse(req.body);
      const transaction = await storage.createTransaction(validatedData);
      res.json(transaction);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid transaction data", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to create transaction" });
      }
    }
  });

  // ML Models
  app.get("/api/ml-models", async (req, res) => {
    try {
      const models = await storage.getMlModels();
      res.json(models);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch ML models" });
    }
  });

  // Insights
  app.get("/api/insights", async (req, res) => {
    try {
      const insights = await storage.getInsights();
      res.json(insights);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch insights" });
    }
  });

  // Data upload
  app.post("/api/upload", upload.single("file"), async (req: MulterRequest, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No file uploaded" });
      }

      const file = req.file;
      const fileType = file.mimetype === "application/json" ? "json" : "csv";
      
      // Validate file type
      if (!["text/csv", "application/json"].includes(file.mimetype)) {
        return res.status(400).json({ error: "Only CSV and JSON files are supported" });
      }

      // Create dataset record
      const dataset = await storage.createDataset({
        name: file.originalname,
        filename: file.originalname,
        type: fileType,
        size: file.size,
        status: "pending"
      });

      // Simulate processing
      setTimeout(async () => {
        await storage.updateDatasetStatus(dataset.id, "processing");
        
        // Simulate data processing and transaction creation
        setTimeout(async () => {
          try {
            const content = file.buffer.toString();
            let data: any[] = [];

            if (fileType === "json") {
              data = JSON.parse(content);
            } else {
              // Simple CSV parsing
              const lines = content.split('\n');
              const headers = lines[0].split(',').map((h: string) => h.trim());
              
              for (let i = 1; i < lines.length; i++) {
                if (lines[i].trim()) {
                  const values = lines[i].split(',').map((v: string) => v.trim());
                  const row: any = {};
                  headers.forEach((header: string, index: number) => {
                    row[header] = values[index] || '';
                  });
                  data.push(row);
                }
              }
            }

            // Process data and create transactions
            for (const row of data.slice(0, 50)) { // Limit to 50 records
              if (row.customer && row.amount) {
                await storage.createTransaction({
                  transactionId: row.transactionId || `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                  customer: row.customer,
                  amount: (parseFloat(row.amount) || 0).toString(),
                  status: row.status || "completed",
                  prediction: row.prediction || "processed"
                });
              }
            }

            await storage.updateDatasetStatus(dataset.id, "completed", new Date());
          } catch (error) {
            await storage.updateDatasetStatus(dataset.id, "failed");
          }
        }, 3000);
      }, 1000);

      res.json({ 
        message: "File uploaded successfully", 
        dataset: dataset
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to upload file" });
    }
  });

  // Datasets
  app.get("/api/datasets", async (req, res) => {
    try {
      const datasets = await storage.getDatasets();
      res.json(datasets);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch datasets" });
    }
  });

  // Chart data endpoints
  app.get("/api/chart-data/revenue", async (req, res) => {
    try {
      // Generate mock revenue data for chart
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];
      const actualRevenue = [1200, 1900, 1800, 2200, 2400, 2100, 2600];
      const predictedRevenue = [1100, 1850, 1950, 2150, 2350, 2200, 2700];
      
      res.json({
        labels: months,
        datasets: [
          {
            label: "Actual Revenue",
            data: actualRevenue,
            borderColor: "hsl(207, 90%, 54%)",
            backgroundColor: "hsla(207, 90%, 54%, 0.1)"
          },
          {
            label: "Predicted Revenue", 
            data: predictedRevenue,
            borderColor: "hsl(24, 95%, 53%)",
            backgroundColor: "hsla(24, 95%, 53%, 0.1)"
          }
        ]
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch revenue data" });
    }
  });

  app.get("/api/chart-data/segmentation", async (req, res) => {
    try {
      res.json({
        labels: ['Enterprise', 'SMB', 'Individual', 'Non-Profit'],
        datasets: [{
          data: [35, 30, 25, 10],
          backgroundColor: [
            'hsl(207, 90%, 54%)',
            'hsl(24, 95%, 53%)',
            'hsl(142, 76%, 36%)',
            'hsl(262, 83%, 58%)'
          ]
        }]
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch segmentation data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
