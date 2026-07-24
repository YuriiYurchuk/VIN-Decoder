import { useState, type SubmitEvent } from "react";
import "./VinForm.css";

const MAX_LENGTH = 17;
const VALID_VIN_PATTERN = /^[A-HJ-NPR-Z0-9]*$/;

type VinFormProps = {
	onSubmit: (vin: string) => void;
};

function validate(vin: string): string | null {
	if (vin.length === 0) return "Введіть VIN-код";
	if (vin.length > MAX_LENGTH)
		return `VIN не може перевищувати ${MAX_LENGTH} символів`;
	if (!VALID_VIN_PATTERN.test(vin))
		return "VIN може містити лише латинські літери та цифри (без I, O, Q)";
	return null;
}

export function VinForm({ onSubmit }: VinFormProps) {
	const [value, setValue] = useState("");
	const [hasSubmitted, setHasSubmitted] = useState(false);

	const error = validate(value);

	function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
		e.preventDefault();
		setHasSubmitted(true);

		if (error) return;
		onSubmit(value);
	}

	return (
		<form className="vin-form" onSubmit={handleSubmit} noValidate>
			<label htmlFor="vin-input" className="vin-form__label">
				VIN-код
			</label>
			<div className="vin-form__row">
				<input
					id="vin-input"
					name="vin"
					value={value}
					onChange={(e) => setValue(e.target.value.toUpperCase())}
					maxLength={MAX_LENGTH}
					placeholder="1FTFW1CT5DFC10312"
					autoComplete="off"
				/>
				<button type="submit">Розшифрувати</button>
			</div>
			{hasSubmitted && error && (
				<p className="vin-form__error" role="alert">
					{error}
				</p>
			)}
		</form>
	);
}
