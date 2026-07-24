import { Link, useParams } from "react-router";
import { useVehicleVariables } from "./hooks/useVehicleVariables";
import { ErrorMessage } from "@/shared/components/ErrorMessage";
import { Spinner } from "@/shared/components/Spinner";
import { SafeHtml } from "@/shared/components/SafeHtml";
import "./VariableDetailsPage.css";

export function VariableDetailsPage() {
	const { id } = useParams<{ id: string }>();
	const { data, isLoading, isError, error } = useVehicleVariables();

	if (isLoading) return <Spinner />;
	if (isError) return <ErrorMessage message={error.message} />;

	const variable = data?.Results.find((item) => String(item.ID) === id);

	if (!variable) {
		return <p>Змінну з id {id} не знайдено.</p>;
	}

	return (
		<section className="variable-detail">
			<Link to="/variables" className="variable-detail__back">
				<svg
					className="variable-detail__back-icon"
					width="14"
					height="14"
					viewBox="0 0 16 16"
					fill="none"
					aria-hidden="true"
				>
					<path
						d="M10 3L5 8L10 13"
						stroke="currentColor"
						strokeWidth="1.6"
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
				</svg>
				До довідника
			</Link>
			<p className="variable-detail__badge">#{variable.ID}</p>
			<p className="variable-detail__category">
				{(variable.GroupName ?? "Без категорії").replaceAll("/", " / ")}
			</p>
			<h1>{variable.Name}</h1>
			<SafeHtml
				html={variable.Description}
				className="variable-detail__description"
			/>
		</section>
	);
}
