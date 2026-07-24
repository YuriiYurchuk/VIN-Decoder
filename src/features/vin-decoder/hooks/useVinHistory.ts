import { useLocalStorage } from "@/shared/hooks/useLocalStorage";

const HISTORY_KEY = "vin-decoder:history";
const HISTORY_LIMIT = 3;

export function useVinHistory() {
	const [history, setHistory] = useLocalStorage<string[]>(HISTORY_KEY, []);

	function addToHistory(vin: string) {
		setHistory((prev) => {
			const withoutDuplicate = prev.filter((item) => item !== vin);
			return [vin, ...withoutDuplicate].slice(0, HISTORY_LIMIT);
		});
	}

	return { history, addToHistory };
}
