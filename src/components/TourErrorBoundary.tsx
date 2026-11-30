"use client";
import { Component, type ReactNode } from "react";

export function TourFallback() {
  return (
    <div role="alert" className="flex h-full w-full flex-col items-center justify-center gap-2 bg-black p-6 text-center text-white">
      <p className="text-lg font-medium">The tour could not be loaded.</p>
      <p className="text-sm text-white/70">Your browser or device may not support WebGL. Try another browser.</p>
    </div>
  );
}

export class TourErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: unknown) {
    console.error("tour failed", error);
  }
  render() {
    return this.state.failed ? <TourFallback /> : this.props.children;
  }
}
