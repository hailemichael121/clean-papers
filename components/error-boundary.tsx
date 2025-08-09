"use client"

import React, { Component, ErrorInfo, ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { AlertCircle, RefreshCw } from 'lucide-react'

interface ErrorBoundaryProps {
  children: ReactNode
  fallback?: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
  error: Error | null
  errorInfo: ErrorInfo | null
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props)
    this.state = { hasError: false, error: null, errorInfo: null }
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    // Update state so the next render will show the fallback UI.
    return { hasError: true, error, errorInfo: null }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // You can also log the error to an error reporting service
    console.error("Error Boundary caught an error:", error, errorInfo)
    this.setState({ errorInfo })
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null })
    // Optionally, reload the page or navigate to home
    window.location.reload()
  }

  render() {
    if (this.state.hasError) {
      // You can render any custom fallback UI
      return (
        <div className="flex min-h-screen items-center justify-center bg-background p-4">
          <Card className="w-full max-w-md text-center morphic-blur">
            <CardHeader>
              <AlertCircle className="h-16 w-16 text-destructive mx-auto mb-4 animate-pulse-slow" />
              <CardTitle className="text-2xl font-bold text-destructive">Oops! Something went wrong.</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                We're sorry, but an unexpected error occurred. Please try again.
              </p>
              {this.state.error && (
                <details className="text-sm text-left text-muted-foreground bg-muted p-3 rounded-md cursor-pointer">
                  <summary className="font-semibold text-foreground">Error Details</summary>
                  <pre className="mt-2 whitespace-pre-wrap break-words text-xs">
                    <code>{this.state.error.message}</code>
                    {this.state.errorInfo?.componentStack && (
                      <code className="block mt-2">{this.state.errorInfo.componentStack}</code>
                    )}
                  </pre>
                </details>
              )}
              <Button onClick={this.handleReset} className="btn-hover-lift">
                <RefreshCw className="h-4 w-4 mr-2" /> Try Again
              </Button>
            </CardContent>
          </Card>
        </div>
      )
    }

    return this.props.children
  }
}
