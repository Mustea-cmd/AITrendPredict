import { useState, useRef } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { CloudUpload, X, CheckCircle, AlertCircle } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

interface UploadState {
  file: File | null;
  uploading: boolean;
  progress: number;
  error: string | null;
  success: boolean;
}

export default function FileUpload() {
  const [uploadState, setUploadState] = useState<UploadState>({
    file: null,
    uploading: false,
    progress: 0,
    error: null,
    success: false,
  });

  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const uploadMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append("file", file);

      const response = await apiRequest("POST", "/api/upload", formData);
      return response.json();
    },
    onSuccess: () => {
      setUploadState(prev => ({ ...prev, uploading: false, success: true, progress: 100 }));
      toast({
        title: "Upload successful",
        description: "Your file has been uploaded and is being processed.",
      });
      
      // Invalidate relevant queries
      queryClient.invalidateQueries({ queryKey: ["/api/datasets"] });
      queryClient.invalidateQueries({ queryKey: ["/api/transactions"] });
      
      // Reset after 3 seconds
      setTimeout(() => {
        setUploadState({
          file: null,
          uploading: false,
          progress: 0,
          error: null,
          success: false,
        });
      }, 3000);
    },
    onError: (error) => {
      setUploadState(prev => ({ 
        ...prev, 
        uploading: false, 
        error: error.message,
        progress: 0 
      }));
      toast({
        title: "Upload failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleFileSelect = (file: File) => {
    // Validate file type
    const validTypes = ["text/csv", "application/json"];
    if (!validTypes.includes(file.type)) {
      setUploadState(prev => ({ 
        ...prev, 
        error: "Only CSV and JSON files are supported" 
      }));
      return;
    }

    // Validate file size (10MB limit)
    if (file.size > 10 * 1024 * 1024) {
      setUploadState(prev => ({ 
        ...prev, 
        error: "File size must be less than 10MB" 
      }));
      return;
    }

    setUploadState({
      file,
      uploading: false,
      progress: 0,
      error: null,
      success: false,
    });
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleUpload = () => {
    if (!uploadState.file) return;

    setUploadState(prev => ({ ...prev, uploading: true, error: null, progress: 0 }));
    
    // Simulate progress
    const progressInterval = setInterval(() => {
      setUploadState(prev => {
        if (prev.progress >= 90) {
          clearInterval(progressInterval);
          return prev;
        }
        return { ...prev, progress: prev.progress + 10 };
      });
    }, 200);

    uploadMutation.mutate(uploadState.file);
  };

  const handleRemoveFile = () => {
    setUploadState({
      file: null,
      uploading: false,
      progress: 0,
      error: null,
      success: false,
    });
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full" data-testid="file-upload">
      <input
        ref={fileInputRef}
        type="file"
        accept=".csv,.json"
        onChange={handleFileInputChange}
        className="hidden"
        data-testid="file-input"
      />

      {!uploadState.file ? (
        <Card
          className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary hover:bg-blue-50 transition-colors cursor-pointer"
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onClick={openFileDialog}
          data-testid="drop-zone"
        >
          <CloudUpload className="text-gray-400 text-2xl mb-2 w-8 h-8 mx-auto" />
          <p className="text-sm text-gray-600">Upload Data Files</p>
          <p className="text-xs text-gray-500">CSV, JSON supported</p>
          <p className="text-xs text-gray-400 mt-1">Drag and drop or click to browse</p>
        </Card>
      ) : (
        <Card className="p-4" data-testid="file-preview">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-3">
              <div className="flex-shrink-0">
                {uploadState.success ? (
                  <CheckCircle className="w-5 h-5 text-success" />
                ) : uploadState.error ? (
                  <AlertCircle className="w-5 h-5 text-red-500" />
                ) : (
                  <CloudUpload className="w-5 h-5 text-primary" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-gray-900 truncate" data-testid="file-name">
                  {uploadState.file.name}
                </p>
                <p className="text-xs text-gray-500">
                  {(uploadState.file.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleRemoveFile}
              disabled={uploadState.uploading}
              data-testid="button-remove-file"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          {uploadState.uploading && (
            <div className="mb-3">
              <Progress value={uploadState.progress} className="h-2" />
              <p className="text-xs text-gray-500 mt-1">Uploading... {uploadState.progress}%</p>
            </div>
          )}

          {uploadState.error && (
            <div className="mb-3 p-2 bg-red-50 border border-red-200 rounded text-sm text-red-600" data-testid="error-message">
              {uploadState.error}
            </div>
          )}

          {uploadState.success && (
            <div className="mb-3 p-2 bg-green-50 border border-green-200 rounded text-sm text-green-600" data-testid="success-message">
              File uploaded successfully and is being processed!
            </div>
          )}

          {!uploadState.uploading && !uploadState.success && !uploadState.error && (
            <Button
              onClick={handleUpload}
              className="w-full"
              data-testid="button-upload"
            >
              Upload File
            </Button>
          )}
        </Card>
      )}
    </div>
  );
}
