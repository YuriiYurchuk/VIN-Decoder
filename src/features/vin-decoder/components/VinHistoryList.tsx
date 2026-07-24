import "./VinHistoryList.css";

type VinHistoryListProps = {
	history: string[];
	onSelect: (vin: string) => void;
};

export function VinHistoryList({ history, onSelect }: VinHistoryListProps) {
	if (history.length === 0) return null;

	return (
		<nav className="vin-history" aria-label="Історія запитів">
			<h2>Останні запити</h2>
			<ul>
				{history.map((vin) => (
					<li key={vin}>
						<button type="button" onClick={() => onSelect(vin)}>
							{vin}
						</button>
					</li>
				))}
			</ul>
		</nav>
	);
}
