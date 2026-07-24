import { Link } from "react-router";
import type { VehicleVariable } from "@/api/types";
import { SafeHtml } from "@/shared/components/SafeHtml";
import "./VariablesList.css";

type VariablesListProps = {
	variables: VehicleVariable[];
};

export function VariablesList({ variables }: VariablesListProps) {
	return (
		<ul className="variables-list">
			{variables.map((variable) => (
				<li key={variable.ID}>
					<span className="variables-list__badge">#{variable.ID}</span>
					<Link
						to={`/variables/${variable.ID}`}
						className="variables-list__link"
					>
						{variable.Name}
					</Link>
					<SafeHtml
						html={variable.Description}
						className="variables-list__description"
					/>
					<span className="variables-list__more" aria-hidden="true">
						Детальніше &rarr;
					</span>
				</li>
			))}
		</ul>
	);
}
