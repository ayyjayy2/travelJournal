import { Component } from 'react'

export default class ErrorBoundary extends Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  render() {
    if (this.state.error) {
      return (
        <div className="flex items-center justify-center min-h-screen p-6 text-center">
          <div>
            <p className="text-4xl mb-4">💥</p>
            <p className="font-semibold text-stone-800 mb-2">Something went wrong</p>
            <p className="text-sm text-red-600 font-mono bg-red-50 p-3 rounded-lg mb-4 text-left max-w-lg">
              {this.state.error.message}
            </p>
            <button
              onClick={() => { this.setState({ error: null }); window.location.href = '/' }}
              className="btn-primary"
            >
              Back to Home
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}
