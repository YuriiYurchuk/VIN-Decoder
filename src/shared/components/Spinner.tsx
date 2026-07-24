import "./Spinner.css";

export function Spinner() {
	return (
		<div className="spinner-wrapper" role="status" aria-live="polite">
			<div className="spinner" />
			<span className="visually-hidden">Завантаження…</span>
		</div>
	);
}
