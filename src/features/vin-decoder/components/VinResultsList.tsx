import type { VinResultItem } from "@/api/types";
import { VinPlate } from "./VinPlate";
import "./VinResultsList.css";

type VinResultsListProps = {
	vin: string;
	results: VinResultItem[];
};

const IGNORED_VARIABLES = [
	"Error Code",
	"Error Text",
	"Additional Error Text",
	"Suggested VIN",
	"Possible Values",
];

export function VinResultsList({ vin, results }: VinResultsListProps) {
	const filled = results.filter((item) => {
		if (!item.Value) return false;

		if (item.Value === "Not Applicable") return false;

		if (IGNORED_VARIABLES.includes(item.Variable)) return false;

		return true;
	});

	if (filled.length === 0) {
		return <p className="vin-results__empty">Даних для відображення немає.</p>;
	}

	return (
		<div>
			<VinPlate vin={vin} />
			<dl className="vin-results">
				{filled.map((item) => (
					<div className="vin-results__item" key={item.VariableId}>
						<dt>{item.Variable}</dt>
						<dd>{item.Value}</dd>
					</div>
				))}
			</dl>
		</div>
	);
}
