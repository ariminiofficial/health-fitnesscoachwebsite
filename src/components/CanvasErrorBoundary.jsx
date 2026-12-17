import React from 'react';

export default class CanvasErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          className="p-8 rounded-3xl border text-center space-y-2"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-secondary)',
          }}
        >
          <p className="text-sm font-bold" style={{ color: 'var(--accent-gold)' }}>
            {this.props.fallbackTitle || 'Interactive Wellness View'}
          </p>
          <p className="text-xs">
            Your browser restricted 3D graphics; all coaching services and booking tools remain active below.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}
