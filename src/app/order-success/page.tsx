"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from 'next/navigation'

export default function OrderSuccessPage() {
    const searchParams = useSearchParams();
    const orderId = searchParams.get('orderId');

    return (
        <div className="container flex items-center justify-center py-20">
            <Card className="w-full max-w-lg text-center">
                <CardHeader>
                    <div className="mx-auto bg-green-100 dark:bg-green-900/50 rounded-full h-16 w-16 flex items-center justify-center">
                        <CheckCircle className="h-10 w-10 text-green-500" />
                    </div>
                    <CardTitle className="font-headline text-2xl mt-4">Order Placed Successfully!</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <p className="text-muted-foreground">Thank you for your purchase. Your order is being processed and you will receive a confirmation email shortly.</p>
                    {orderId && (
                        <div className="bg-muted/50 p-4 rounded-md">
                            <p className="text-sm">Your Order ID</p>
                            <p className="font-bold text-lg text-primary">{orderId}</p>
                        </div>
                    )}
                     <div className="text-sm">
                        <p>You can track your order status here:</p>
                        <Link href="#" className="text-primary font-semibold hover:underline">
                            View Tracking Details
                        </Link>
                    </div>
                    <Button asChild>
                        <Link href="/">Continue Shopping</Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
