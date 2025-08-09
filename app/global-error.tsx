"use client"

import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { AlertTriangle, RefreshCw } from 'lucide-react'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error("Global Error Caught:", error)
  }, [error])

  return (
    <html lang="en">
      <body>
        <div className="flex min-h-screen items-center justify-center bg-background p-4">
          <Card className="w-full max-w-md text-center morphic-blur">
            <CardHeader>
              <AlertTriangle className="h-16 w-16 text-destructive mx-auto mb-4 animate-pulse-slow" />
              <CardTitle className="text-2xl font-bold text-destructive">Application Error</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Something went critically wrong with the application.
                We are working to fix it.
              </p>
              <details className="text-sm text-left text-muted-foreground bg-muted p-3 rounded-md cursor-pointer">
                <summary className="font-semibold text-foreground">Error Details</summary>
                <pre className="mt-2 whitespace-pre-wrap break-words text-xs">
                  <code>{error.message}</code>
                  {error.digest && <code className="block mt-2">Digest: {error.digest}</code>}
                </pre>
              </details>
              <Button onClick={() => reset()} className="btn-hover-lift">
                <RefreshCw className="h-4 w-4 mr-2" /> Try Again
              </Button>
            </CardContent>
          </Card>
        </div>
      </body>
    </html>
  )
}
