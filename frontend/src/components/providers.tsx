"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// QueryClient maneges API data and its cache
// QueryClientProvider provides the QueryClient to the React component tree
import { useState, type ReactNode } from "react";
// ReactNode is a TypeScript type representing anything React can display
import { AuthBootstrap } from "@/components/auth-bootstrap";
import { Toaster } from "@/components/ui/sonner";

export function Providers({ children }: { children: React.ReactNode }) {
    const [queryClient] = useState(
        () => 
            new QueryClient({
                defaultOptions: {
                    queries: {
                        staleTime: 30*1000,
                        retry: 1,
                    }
                },
            }),
        
    );

    return (
        <QueryClientProvider client={queryClient}>
            <AuthBootstrap />
            {children}
            <Toaster richColors position="top-right" />
        </QueryClientProvider>
    )
}