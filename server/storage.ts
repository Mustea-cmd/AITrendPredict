import { 
  type User, 
  type InsertUser, 
  type Dataset,
  type InsertDataset,
  type Transaction,
  type InsertTransaction,
  type KpiMetric,
  type InsertKpiMetric,
  type MlModel,
  type InsertMlModel,
  type Insight,
  type InsertInsight
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Dataset methods
  getDatasets(): Promise<Dataset[]>;
  getDataset(id: string): Promise<Dataset | undefined>;
  createDataset(dataset: InsertDataset): Promise<Dataset>;
  updateDatasetStatus(id: string, status: string, processedAt?: Date): Promise<void>;

  // Transaction methods
  getTransactions(): Promise<Transaction[]>;
  createTransaction(transaction: InsertTransaction): Promise<Transaction>;
  getTransactionsPaginated(page: number, limit: number): Promise<{ transactions: Transaction[], total: number }>;

  // KPI methods
  getKpiMetrics(): Promise<KpiMetric[]>;
  updateKpiMetric(id: string, metric: Partial<InsertKpiMetric>): Promise<void>;

  // ML Model methods
  getMlModels(): Promise<MlModel[]>;
  updateMlModelAccuracy(id: string, accuracy: number): Promise<void>;

  // Insights methods
  getInsights(): Promise<Insight[]>;
  createInsight(insight: InsertInsight): Promise<Insight>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private datasets: Map<string, Dataset>;
  private transactions: Map<string, Transaction>;
  private kpiMetrics: Map<string, KpiMetric>;
  private mlModels: Map<string, MlModel>;
  private insights: Map<string, Insight>;

  constructor() {
    this.users = new Map();
    this.datasets = new Map();
    this.transactions = new Map();
    this.kpiMetrics = new Map();
    this.mlModels = new Map();
    this.insights = new Map();
    
    this.initializeData();
  }

  private initializeData() {
    // Initialize with sample user
    const defaultUser: User = {
      id: randomUUID(),
      username: "mustapha.lawal",
      password: "password",
      name: "Mustapha Lawal",
      role: "Data Analyst"
    };
    this.users.set(defaultUser.id, defaultUser);

    // Initialize KPI metrics
    const kpis: KpiMetric[] = [
      {
        id: randomUUID(),
        name: "Total Revenue",
        value: "$2.4M",
        change: "+12.5%",
        changeType: "increase",
        icon: "dollar-sign",
        color: "primary",
        updatedAt: new Date()
      },
      {
        id: randomUUID(),
        name: "Active Users",
        value: "48.2K",
        change: "+8.1%",
        changeType: "increase",
        icon: "users",
        color: "accent",
        updatedAt: new Date()
      },
      {
        id: randomUUID(),
        name: "Conversion Rate",
        value: "3.24%",
        change: "-2.3%",
        changeType: "decrease",
        icon: "percentage",
        color: "success",
        updatedAt: new Date()
      },
      {
        id: randomUUID(),
        name: "Prediction Accuracy",
        value: "94.7%",
        change: "+1.2%",
        changeType: "increase",
        icon: "brain",
        color: "purple",
        updatedAt: new Date()
      }
    ];

    kpis.forEach(kpi => this.kpiMetrics.set(kpi.id, kpi));

    // Initialize ML models
    const models: MlModel[] = [
      {
        id: randomUUID(),
        name: "Revenue Prediction",
        type: "Linear Regression",
        accuracy: "94.2",
        status: "active",
        lastTrainedAt: new Date()
      },
      {
        id: randomUUID(),
        name: "Churn Analysis",
        type: "Random Forest",
        accuracy: "87.8",
        status: "active",
        lastTrainedAt: new Date()
      },
      {
        id: randomUUID(),
        name: "Demand Forecast",
        type: "LSTM Neural Network",
        accuracy: "76.5",
        status: "active",
        lastTrainedAt: new Date()
      }
    ];

    models.forEach(model => this.mlModels.set(model.id, model));

    // Initialize insights
    const insightsData: Insight[] = [
      {
        id: randomUUID(),
        title: "Revenue Opportunity",
        description: "Predicted 15% increase in Q4 revenue based on seasonal trends",
        type: "opportunity",
        confidence: "high",
        createdAt: new Date()
      },
      {
        id: randomUUID(),
        title: "Churn Risk Alert",
        description: "23 users showing high churn probability in enterprise segment",
        type: "warning",
        confidence: "medium",
        createdAt: new Date()
      },
      {
        id: randomUUID(),
        title: "Market Trend",
        description: "Mobile usage increased 34% - recommend mobile-first strategy",
        type: "trend",
        confidence: "high",
        createdAt: new Date()
      }
    ];

    insightsData.forEach(insight => this.insights.set(insight.id, insight));
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getDatasets(): Promise<Dataset[]> {
    return Array.from(this.datasets.values());
  }

  async getDataset(id: string): Promise<Dataset | undefined> {
    return this.datasets.get(id);
  }

  async createDataset(dataset: InsertDataset): Promise<Dataset> {
    const id = randomUUID();
    const newDataset: Dataset = { 
      ...dataset, 
      id, 
      uploadedAt: new Date(),
      processedAt: null
    };
    this.datasets.set(id, newDataset);
    return newDataset;
  }

  async updateDatasetStatus(id: string, status: string, processedAt?: Date): Promise<void> {
    const dataset = this.datasets.get(id);
    if (dataset) {
      dataset.status = status;
      if (processedAt) {
        dataset.processedAt = processedAt;
      }
      this.datasets.set(id, dataset);
    }
  }

  async getTransactions(): Promise<Transaction[]> {
    return Array.from(this.transactions.values()).sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }

  async createTransaction(transaction: InsertTransaction): Promise<Transaction> {
    const id = randomUUID();
    const newTransaction: Transaction = { 
      ...transaction, 
      id, 
      date: new Date()
    };
    this.transactions.set(id, newTransaction);
    return newTransaction;
  }

  async getTransactionsPaginated(page: number, limit: number): Promise<{ transactions: Transaction[], total: number }> {
    const allTransactions = await this.getTransactions();
    const total = allTransactions.length;
    const start = (page - 1) * limit;
    const transactions = allTransactions.slice(start, start + limit);
    
    return { transactions, total };
  }

  async getKpiMetrics(): Promise<KpiMetric[]> {
    return Array.from(this.kpiMetrics.values());
  }

  async updateKpiMetric(id: string, metric: Partial<InsertKpiMetric>): Promise<void> {
    const existing = this.kpiMetrics.get(id);
    if (existing) {
      const updated = { ...existing, ...metric, updatedAt: new Date() };
      this.kpiMetrics.set(id, updated);
    }
  }

  async getMlModels(): Promise<MlModel[]> {
    return Array.from(this.mlModels.values());
  }

  async updateMlModelAccuracy(id: string, accuracy: number): Promise<void> {
    const model = this.mlModels.get(id);
    if (model) {
      model.accuracy = accuracy;
      model.lastTrainedAt = new Date();
      this.mlModels.set(id, model);
    }
  }

  async getInsights(): Promise<Insight[]> {
    return Array.from(this.insights.values()).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async createInsight(insight: InsertInsight): Promise<Insight> {
    const id = randomUUID();
    const newInsight: Insight = { 
      ...insight, 
      id, 
      createdAt: new Date()
    };
    this.insights.set(id, newInsight);
    return newInsight;
  }
}

export const storage = new MemStorage();
