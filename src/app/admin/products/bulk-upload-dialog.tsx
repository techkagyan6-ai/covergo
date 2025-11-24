'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useFirestore } from '@/firebase';
import { doc } from 'firebase/firestore';
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import type { Product } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Upload } from 'lucide-react';
import { CodeBlock } from '@/components/ui/code-block';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface BulkUploadDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

const exampleJson = `[
  {
    "id": "unique-product-id-1",
    "name": "My New Product",
    "description": "A great new item.",
    "basePrice": 39.99,
    "images": ["case-front", "case-back"],
    "details": "<p>Product details here.</p>"
  }
]`;

const exampleCsv = `id,name,description,basePrice,images,details
unique-product-id-2,"My CSV Product","Another great item, now with commas!",29.99,"case-front,case-magsafe","<p>Details from CSV.</p>"`;

// Simple CSV to JSON converter
function csvToJson(csv: string): Partial<Product>[] {
  const lines = csv.split(/\r?\n/);
  const result: Partial<Product>[] = [];
  if (lines.length < 2) return result;

  const headers = lines[0].split(',').map(h => h.trim());
  
  for (let i = 1; i < lines.length; i++) {
    if (!lines[i]) continue;
    
    const obj: any = {};
    // Use a regex that handles quoted strings to allow commas inside fields
    const currentline = lines[i].match(/(".*?"|[^",\s]+)(?=\s*,|\s*$)/g) || [];

    for (let j = 0; j < headers.length; j++) {
        let value = currentline[j] ? currentline[j].replace(/"/g, '').trim() : '';
        const header = headers[j];

        if (header === 'basePrice') {
            obj[header] = parseFloat(value) || 0;
        } else if (header === 'images') {
            obj[header] = value ? value.split(',').map(s => s.trim()) : [];
        } else {
            obj[header] = value;
        }
    }
    result.push(obj);
  }
  return result;
}


export function BulkUploadDialog({ isOpen, onClose }: BulkUploadDialogProps) {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setFile(event.target.files[0]);
      setError(null);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setError('Please select a file to upload.');
      return;
    }

    setIsUploading(true);
    setError(null);

    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const text = e.target?.result;
        if (typeof text !== 'string') {
          throw new Error('Failed to read file content.');
        }
        
        let products: Partial<Product>[];
        if (file.type === 'text/csv') {
            products = csvToJson(text);
        } else if (file.type === 'application/json') {
            products = JSON.parse(text) as Partial<Product>[];
        } else {
            throw new Error('Unsupported file type. Please upload a JSON or CSV file.');
        }

        if (!Array.isArray(products)) {
          throw new Error('Parsed data must be an array of product objects.');
        }

        let successCount = 0;
        for (const product of products) {
          if (!product.id || !product.name || typeof product.basePrice === 'undefined') {
            console.warn('Skipping invalid product object:', product);
            continue;
          }

          const docRef = doc(firestore, 'products', product.id);
          setDocumentNonBlocking(docRef, product, { merge: true });
          successCount++;
        }

        toast({
          title: 'Upload Successful',
          description: `${successCount} out of ${products.length} products were processed.`,
        });
        onClose();
      } catch (err) {
        console.error(err);
        const message = err instanceof Error ? err.message : 'An unknown error occurred.';
        setError(`Failed to parse or upload file: ${message}`);
      } finally {
        setIsUploading(false);
      }
    };
    reader.readAsText(file);
  };
  
  const resetState = () => {
      setFile(null);
      setIsUploading(false);
      setError(null);
      onClose();
  }

  return (
    <Dialog open={isOpen} onOpenChange={resetState}>
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>Bulk Upload Products</DialogTitle>
          <DialogDescription>
            Upload a JSON or CSV file containing an array of product objects. Any existing products with the same ID will be updated.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid w-full max-w-sm items-center gap-1.5">
            <Label htmlFor="file-upload">JSON or CSV File</Label>
            <Input id="file-upload" type="file" accept=".json,.csv" onChange={handleFileChange} />
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <Tabs defaultValue="csv">
            <TabsList>
                <TabsTrigger value="csv">CSV Example</TabsTrigger>
                <TabsTrigger value="json">JSON Example</TabsTrigger>
            </TabsList>
            <TabsContent value="csv">
                <Label className="text-sm font-medium">Example CSV Structure</Label>
                <CodeBlock code={exampleCsv} />
                <p className="text-xs text-muted-foreground mt-1">
                    The header row is required. The `images` column should contain comma-separated image IDs from the placeholder list.
                </p>
            </TabsContent>
            <TabsContent value="json">
                <Label className="text-sm font-medium">Example JSON Structure</Label>
                <CodeBlock code={exampleJson} />
                <p className="text-xs text-muted-foreground mt-1">
                Ensure each product has a unique `id`. Other fields are optional but recommended.
                </p>
            </TabsContent>
          </Tabs>
           <div className="flex justify-end gap-2 mt-4">
                <Button variant="outline" onClick={resetState}>
                    Cancel
                </Button>
                <Button onClick={handleUpload} disabled={isUploading || !file}>
                    {isUploading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Upload className="mr-2 h-4 w-4" />}
                    Upload and Process
                </Button>
            </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
