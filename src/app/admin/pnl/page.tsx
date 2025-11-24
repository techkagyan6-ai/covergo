"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";
import { Separator } from "@/components/ui/separator";

const formSchema = z.object({
  costPerProduct: z.coerce.number().min(0, "Cost must be non-negative."),
  sellingPrice: z.coerce.number().min(0, "Price must be non-negative."),
  quantitySold: z.coerce.number().int().min(0, "Quantity must be a non-negative integer."),
  extraFees: z.coerce.number().min(0, "Fees must be non-negative."),
});

type PnlResult = {
  totalInvestment: number;
  monthlyRevenue: number;
  totalProfit: number;
  profitPercentage: number;
};

export default function PnlCalculatorPage() {
  const [result, setResult] = useState<PnlResult | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      costPerProduct: 0,
      sellingPrice: 0,
      quantitySold: 0,
      extraFees: 0,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const totalInvestment = (values.costPerProduct * values.quantitySold) + values.extraFees;
    const monthlyRevenue = values.sellingPrice * values.quantitySold;
    const totalProfit = monthlyRevenue - totalInvestment;
    const profitPercentage = totalInvestment > 0 ? (totalProfit / totalInvestment) * 100 : 0;
    
    setResult({
      totalInvestment,
      monthlyRevenue,
      totalProfit,
      profitPercentage,
    });
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div>
        <h1 className="text-2xl font-bold font-headline mb-6">Profit &amp; Loss Calculator</h1>
        <Card>
          <CardHeader>
            <CardTitle>Monthly Estimates</CardTitle>
            <CardDescription>Enter your monthly figures to calculate profitability.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField control={form.control} name="costPerProduct" render={({ field }) => (
                  <FormItem><FormLabel>Cost per Product ($)</FormLabel><FormControl><Input type="number" step="0.01" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="sellingPrice" render={({ field }) => (
                  <FormItem><FormLabel>Selling Price ($)</FormLabel><FormControl><Input type="number" step="0.01" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="quantitySold" render={({ field }) => (
                  <FormItem><FormLabel>Quantity Sold (Monthly)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="extraFees" render={({ field }) => (
                  <FormItem><FormLabel>Extra Fees (Monthly)</FormLabel><FormControl><Input type="number" step="0.01" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <Button type="submit">Calculate</Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
      <div>
        <h2 className="text-xl font-bold font-headline mb-6 mt-1.5 invisible md:visible">Results</h2>
         {result && (
          <Card className="bg-muted/40">
            <CardHeader>
              <CardTitle>Calculation Result</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-lg">
                <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Monthly Investment:</span>
                    <span className="font-bold">${result.totalInvestment.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Monthly Revenue:</span>
                    <span className="font-bold">${result.monthlyRevenue.toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between items-center text-green-600 dark:text-green-400">
                    <span className="font-semibold">Total Profit:</span>
                    <span className="font-bold">${result.totalProfit.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-blue-600 dark:text-blue-400">
                    <span className="font-semibold">Profit Percentage:</span>
                    <span className="font-bold">{result.profitPercentage.toFixed(2)}%</span>
                </div>
            </CardContent>
          </Card>
         )}
      </div>
    </div>
  );
}
