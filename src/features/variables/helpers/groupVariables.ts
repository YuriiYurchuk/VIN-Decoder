import type { VehicleVariable } from "@/api/types";

const UNCATEGORIZED_LABEL = "Без категорії";

export type VariableGroup = {
	category: string;
	variables: VehicleVariable[];
};

export function groupVariables(variables: VehicleVariable[]): VariableGroup[] {
	const groups = new Map<string, VehicleVariable[]>();

	for (const variable of variables) {
		const category = variable.GroupName?.split("/")[0] ?? UNCATEGORIZED_LABEL;
		const existing = groups.get(category) ?? [];
		existing.push(variable);
		groups.set(category, existing);
	}

	return Array.from(groups.entries())
		.map(([category, items]) => ({
			category,
			variables: [...items].sort((a, b) => a.Name.localeCompare(b.Name)),
		}))
		.sort((a, b) => {
			if (a.category === UNCATEGORIZED_LABEL) return 1;
			if (b.category === UNCATEGORIZED_LABEL) return -1;
			return a.category.localeCompare(b.category);
		});
}
