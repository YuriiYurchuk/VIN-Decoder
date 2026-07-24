import { useQuery } from "@tanstack/react-query";
import { apiGet } from "@/api/client";
import { endpoints } from "@/api/endpoints";
import type { VehicleVariableListResponse } from "@/api/types";

export function useVehicleVariables() {
	return useQuery({
		queryKey: ["vehicleVariables"],
		queryFn: () =>
			apiGet<VehicleVariableListResponse>(endpoints.vehicleVariableList()),
	});
}
