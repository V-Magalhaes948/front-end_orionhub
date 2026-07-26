import { AppRoutes } from "@/routes/Index";
import { Toaster } from "@/components/ui/sonner";

export default function App() {
  return (
    <>
      <AppRoutes />
      <Toaster richColors position="top-right" />
    </>
  );
}
