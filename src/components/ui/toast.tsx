import { Toaster as Sonner, toast } from "sonner";
import { useTheme } from "@/lib/theme";

function Toaster() {
  const { theme } = useTheme();
  return (
    <Sonner
      theme={theme}
      position="top-center"
      toastOptions={{
        classNames: {
          toast: "font-sans rounded-lg shadow-pop bg-surface text-foreground border-0",
          title: "text-sm font-medium",
          description: "text-sm text-muted-foreground",
        },
      }}
    />
  );
}

export { Toaster, toast };
