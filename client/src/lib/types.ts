export interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    borderColor?: string;
    backgroundColor?: string | string[];
  }[];
}

export interface RevenueData {
  month: string;
  actual: number;
  predicted: number;
}

export interface SegmentationData {
  name: string;
  value: number;
  color: string;
}

export interface UploadProgress {
  loaded: number;
  total: number;
  percentage: number;
}
