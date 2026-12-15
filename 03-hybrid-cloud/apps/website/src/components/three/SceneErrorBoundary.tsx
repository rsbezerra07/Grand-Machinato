import { Component, type ErrorInfo, type ReactNode } from 'react'

export class SceneErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch(error: Error, info: ErrorInfo) { console.error('3D scene fallback activated', error, info.componentStack) }
  render() { return this.state.failed ? this.props.fallback : this.props.children }
}
