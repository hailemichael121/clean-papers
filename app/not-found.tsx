import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Frown } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="flex min-h-[calc(100vh-64px)] flex-col items-center justify-center bg-background px-4 text-center">
      <Frown className="h-24 w-24 text-primary mb-6 animate-bounce-slow" />
      <h1 className="text-5xl font-bold text-foreground mb-4 animate-fade-in">404 - Page Not Found</h1>
      <p className="text-lg text-muted-foreground mb-8 animate-fade-in delay-100">
        Oops! The page you are looking for does not exist.
      </p>
      <Link href="/">
        <Button size="lg" className="btn-hover-lift animate-fade-in delay-200">
          Go to Homepage
        </Button>
      </Link>
    </div>
  )
}
