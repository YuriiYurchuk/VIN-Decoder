export type VinResultItem = {
	Value: string | null;
	ValueId: string | null;
	Variable: string;
	VariableId: number;
};

export type DecodeVinResponse = {
	Count: number;
	Message: string;
	SearchCriteria: string;
	Results: VinResultItem[];
};

export type VehicleVariable = {
	ID: number;
	Name: string;
	Description: string;
	GroupName: string | null;
};

export type VehicleVariableListResponse = {
	Count: number;
	Message: string;
	Results: VehicleVariable[];
};
