import { Component, type ErrorInfo, type ReactNode } from 'react';
import ErrorLabel from './ErrorLabel';

type ErrorBoundaryProps = {
	children: ReactNode;
	// Hata durumunda gösterilecek özel UI. Verilmezse ErrorLabel gösterilir.
	fallback?: ReactNode;
};

type ErrorBoundaryState = {
	error: Error | null;
};

// Error Boundary, alt ağaçtaki render/lifecycle sırasında oluşan hataları yakalar.
// Örn: lazy() ile yüklenen chunk network hatası nedeniyle indirilemezse Suspense hatayı yakalayamaz,
// hata yukarı fırlatılır ve tüm uygulama beyaz ekrana düşer. Error Boundary bunu engeller.
// Not: Error Boundary şu an sadece class component ile yazılabilir (hook karşılığı yoktur).
// Event handler ve async (setTimeout, fetch vb.) hatalarını yakalamaz.
class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
	state: ErrorBoundaryState = { error: null };

	// Hata oluştuğunda render öncesi state'i günceller, böylece fallback UI gösterilir.
	static getDerivedStateFromError(error: Error): ErrorBoundaryState {
		return { error };
	}

	// Hata loglama için kullanılır.
	componentDidCatch(error: Error, info: ErrorInfo) {
		console.error('ErrorBoundary caught an error:', error, info.componentStack);
	}

	render() {
		if (this.state.error) {
			return (
				this.props.fallback ?? <ErrorLabel message={this.state.error.message} />
			);
		}

		return this.props.children;
	}
}

export default ErrorBoundary;
