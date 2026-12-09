import { Component, type ErrorInfo, type ReactNode } from 'react'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    if (import.meta.env.DEV) {
      console.error('Vespera application error', error, info)
    }
  }

  render() {
    if (!this.state.hasError) return this.props.children

    return (
      <section className="flex min-h-screen items-center bg-ivory px-6 pt-28">
        <div className="mx-auto max-w-xl text-center">
          <p className="eyebrow text-olive">A small interruption</p>
          <h1 className="display mt-4 text-[clamp(2.6rem,6vw,4.5rem)]">The kitchen lost its rhythm.</h1>
          <p className="mt-4 text-[13px] leading-relaxed text-ink-muted">
            Something unexpected happened on this page. Nothing has been lost — your bag, saved dishes and bookings
            are kept on this device.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="border border-ink bg-ink px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-olive"
            >
              Try again
            </button>
            <a
              href="/"
              className="border border-ink/25 px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors hover:border-ink"
            >
              Return home
            </a>
          </div>
        </div>
      </section>
    )
  }
}
