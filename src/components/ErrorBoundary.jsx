import { Component } from 'react';

/** Catches render errors and shows a friendly fallback instead of a blank screen. */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message ?? 'Unknown error' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '70vh',
            display: 'grid',
            placeItems: 'center',
            padding: '40px',
            textAlign: 'center',
          }}
        >
          <div>
            <h2 style={{ marginBottom: 12 }}>Something went wrong.</h2>
            <p style={{ color: '#8E8798', marginBottom: 20 }}>{this.state.message}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              style={{ padding: '10px 20px', cursor: 'pointer' }}
            >
              Reload page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
