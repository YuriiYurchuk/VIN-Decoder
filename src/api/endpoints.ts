export const API_BASE_URL = "https://vpic.nhtsa.dot.gov/api";

export const endpoints = {
	decodeVin: (vin: string) => `/vehicles/decodevin/${vin}?format=json`,
	vehicleVariableList: () => `/vehicles/getvehiclevariablelist?format=json`,
} as const;
