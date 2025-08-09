import { Loader2 } from 'lucide-react'

interface LoadingProps {
  text?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function Loading({ text = "Loading...", size = "md" }: LoadingProps) {
  let spinnerSizeClass = "h-8 w-8";
  let textSizeClass = "text-lg";

  if (size === "sm") {
    spinnerSizeClass = "h-5 w-5";
    textSizeClass = "text-sm";
  } else if (size === "lg") {
    spinnerSizeClass = "h-12 w-12";
    textSizeClass = "text-xl";
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] bg-background text-foreground">
      <Loader2 className={`${spinnerSizeClass} animate-spin text-primary mb-4`} />
      <p className={`${textSizeClass} font-medium text-muted-foreground`}>{text}</p>
    </div>
  );
}

export function PageLoading() {
  return <Loading text="Loading page..." size="lg" />;
}
