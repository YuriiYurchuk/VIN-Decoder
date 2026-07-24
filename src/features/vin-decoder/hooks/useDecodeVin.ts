import { useQuery } from "@tanstack/react-query";
import { apiGet } from "@/api/client";
import { endpoints } from "@/api/endpoints";
import type { DecodeVinResponse } from "@/api/types";

export function useDecodeVin(vin: string) {
	return useQuery({
		queryKey: ["decodeVin", vin],
		queryFn: () => apiGet<DecodeVinResponse>(endpoints.decodeVin(vin)),
		enabled: vin.length > 0,
	});
}
