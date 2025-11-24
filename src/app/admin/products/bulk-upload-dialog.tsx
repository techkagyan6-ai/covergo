'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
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
    "images": ["case-front"],
    "details": "<p>Product details here.</p>",
    "variants": [
      {
        "type": "MagSafe",
        "brands": [
          {
            "name": "Apple",
            "series": [
              {
                "name": "iPhone 15",
                "models": [
                  { "name": "Pro", "priceModifier": 0 }
                ]
              }
            ]
          }
        ]
      }
    ],
    "reviews": []
  }
]`;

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
    if (file.type !== 'application/json') {
      setError('Invalid file type. Please upload a JSON file.');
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
        const products = JSON.parse(text) as Partial<Product>[];

        if (!Array.isArray(products)) {
          throw new Error('JSON must be an array of product objects.');
        }

        let successCount = 0;
        for (const product of products) {
          // Basic validation
          if (!product.id || !product.name || !product.basePrice) {
            console.warn('Skipping invalid product object:', product);
            continue;
          }

          const docRef = doc(firestore, 'products', product.id);
          // We can add more comprehensive validation and merging logic here if needed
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
        setError(`Failed to parse or upload JSON: ${message}`);
      } finally {
        setIsUploading(false);
      }
    };
    reader.readAsText(file);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Bulk Upload Products</DialogTitle>
          <DialogDescription>
            Upload a JSON file containing an array of product objects. Any existing products with the same ID will be updated.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid w-full max-w-sm items-center gap-1.5">
            <Label htmlFor="json-file">JSON File</Label>
            <Input id="json-file" type="file" accept=".json" onChange={handleFileChange} />
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <div>
            <Label className="text-sm font-medium">Example JSON Structure</Label>
            <CodeBlock code={exampleJson} />
            <p className="text-xs text-muted-foreground mt-1">
              Ensure each product has a unique `id`. Other fields are optional but recommended.
            </p>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleUpload} disabled={isUploading || !file}>
            {isUploading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Upload className="mr-2 h-4 w-4" />}
            Upload and Process
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
