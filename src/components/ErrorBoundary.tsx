import { Component, type ErrorInfo, type ReactNode } from 'react'

interface Props {
    children: ReactNode
}

interface State {
    failed: boolean
}

export default class ErrorBoundary extends Component<Props, State> {
    state: State = { failed: false }

    static getDerivedStateFromError(): State {
        return { failed: true }
    }

    componentDidCatch(error: Error, info: ErrorInfo) {
        console.error(error, info.componentStack)
    }

    render() {
        if (!this.state.failed) return this.props.children
        return (
            <div className="error-fallback" role="alert">
                <h1>Что-то пошло не так</h1>
                <p>Something went wrong. Попробуйте обновить страницу.</p>
                <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>
                    Обновить / Reload
                </button>
            </div>
        )
    }
}