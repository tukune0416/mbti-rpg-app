
import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
    children: ReactNode;
}

interface State {
    hasError: boolean;
    error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
    public state: State = {
        hasError: false,
        error: null
    };

    public static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error };
    }

    public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error('Uncaught error:', error, errorInfo);
    }

    public render() {
        if (this.state.hasError) {
            return (
                <div style={{ padding: '20px', color: 'white', background: '#2d1b2e', height: '100vh', fontFamily: 'monospace' }}>
                    <h1>Something went wrong.</h1>
                    <h2 style={{ color: '#ff4444' }}>{this.state.error?.message}</h2>
                    <pre style={{ background: '#000', padding: '10px', overflow: 'auto' }}>
                        {this.state.error?.stack}
                    </pre>
                    <button onClick={() => window.location.assign('/')} style={{ marginTop: '20px', padding: '10px' }}>
                        Return to Title
                    </button>
                </div>
            );
        }

        return this.props.children;
    }
}
