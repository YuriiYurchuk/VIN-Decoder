import { useMemo, useState } from "react";
import { useVehicleVariables } from "./hooks/useVehicleVariables";
import { VariablesList } from "./components/VariablesList";
import { ErrorMessage } from "@/shared/components/ErrorMessage";
import { Spinner } from "@/shared/components/Spinner";
import { useDebounce } from "@/shared/hooks/useDebounce";
import { groupVariables } from "./helpers/groupVariables";
import "./VariablesPage.css";

export function VariablesPage() {
	const [search, setSearch] = useState("");
	const debouncedSearch = useDebounce(search, 300);

	const { data, isLoading, isError, error } = useVehicleVariables();

	const groups = useMemo(() => {
		if (!data) return [];

		const query = debouncedSearch.trim().toLowerCase();

		const filtered = query
			? data.Results.filter((variable) =>
					variable.Name.toLowerCase().includes(query),
				)
			: data.Results;

		return groupVariables(filtered);
	}, [data, debouncedSearch]);

	return (
		<section>
			<h1>Довідник параметрів</h1>
			<label htmlFor="variables-search" className="variables-search__label">
				Пошук за назвою
			</label>
			<input
				id="variables-search"
				type="search"
				value={search}
				onChange={(e) => setSearch(e.target.value)}
				placeholder="Battery, Engine, Fuel..."
				className="variables-search__input"
			/>
			{isLoading && <Spinner />}
			{isError && <ErrorMessage message={error.message} />}
			{data && groups.length === 0 && <p>Нічого не знайдено.</p>}
			{groups.map((group) => (
				<div key={group.category} className="variables-group">
					<h2>{group.category}</h2>
					<VariablesList variables={group.variables} />
				</div>
			))}
		</section>
	);
}
