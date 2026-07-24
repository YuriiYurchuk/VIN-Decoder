import "./VinPlate.css";

type VinPlateProps = {
	vin: string;
};

const SEGMENTS = [
	{ key: "wmi", label: "WMI", start: 0, end: 3 },
	{ key: "vds", label: "VDS", start: 3, end: 9 },
	{ key: "vis", label: "VIS", start: 9, end: 17 },
] as const;

export function VinPlate({ vin }: VinPlateProps) {
	const visibleSegments = SEGMENTS.map((segment) => ({
		...segment,
		value: vin.slice(segment.start, segment.end),
	})).filter((segment) => segment.value.length > 0);

	return (
		<div className="vin-plate">
			<div className="vin-plate__code" role="img" aria-label={`VIN: ${vin}`}>
				{visibleSegments.map((segment) => (
					<div
						className="vin-plate__group"
						key={segment.key}
						aria-hidden="true"
					>
						<span className="vin-plate__segment">{segment.value}</span>
						<span className="vin-plate__label">{segment.label}</span>
					</div>
				))}
			</div>
		</div>
	);
}
