"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";

interface CmsMediaErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
}

interface CmsMediaErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

/**
 * Resilient Error Boundary specifically for CMS-driven media (images, videos, hero banners).
 * Prevents optional media loading or image configuration errors from crashing
 * the parent layout or taking down the entire page.
 */
export class CmsMediaErrorBoundary extends Component<
  CmsMediaErrorBoundaryProps,
  CmsMediaErrorBoundaryState
> {
  public state: CmsMediaErrorBoundaryState = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): CmsMediaErrorBoundaryState {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        "[CmsMediaErrorBoundary] Isolated media render failure caught safely:",
        error.message,
        errorInfo,
      );
    }
    this.props.onError?.(error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null;
    }

    return this.props.children;
  }
}
