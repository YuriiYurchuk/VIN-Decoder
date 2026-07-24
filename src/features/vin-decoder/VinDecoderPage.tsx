import { useState } from "react";
import { useDecodeVin } from "./hooks/useDecodeVin";
import { useVinHistory } from "./hooks/useVinHistory";
import { VinForm } from "./components/VinForm";
import { VinHistoryList } from "./components/VinHistoryList";
import { VinResultsList } from "./components/VinResultsList";
import { ErrorMessage } from "@/shared/components/ErrorMessage";
import { Spinner } from "@/shared/components/Spinner";
import "./VinDecoderPage.css";

export function VinDecoderPage() {
	const [vin, setVin] = useState("");
	const { history, addToHistory } = useVinHistory();
	const { data, isLoading, isError, error } = useDecodeVin(vin);

	function handleSubmit(nextVin: string) {
		setVin(nextVin);
		addToHistory(nextVin);
	}

	return (
		<section>
			<h1>Розшифровка VIN-коду</h1>
			<VinForm onSubmit={handleSubmit} />
			<VinHistoryList history={history} onSelect={setVin} />
			{isLoading && <Spinner />}
			{isError && <ErrorMessage message={error.message} />}
			{data?.Message && <p className="vin-decoder__message">{data.Message}</p>}
			{data && <VinResultsList vin={vin} results={data.Results} />}
		</section>
	);
}
