"use client";
import { Component, type ReactNode } from "react";

/** Drops decorative 3D content if it fails (no WebGL, blocked download) instead of taking the page down. */
export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
