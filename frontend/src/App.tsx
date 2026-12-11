import { QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter } from "react-router";
import { DemoBanner } from "@/demo/DemoBanner";
import { queryClient } from "@/lib/queryClient";
import { AppRoutes } from "./router";

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AppRoutes />
        <DemoBanner />
      </BrowserRouter>
    </QueryClientProvider>
  );
}
