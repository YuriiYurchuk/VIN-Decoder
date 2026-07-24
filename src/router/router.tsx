import { createBrowserRouter } from "react-router";
import { Layout } from "@/shared/components/Layout";
import { VinDecoderPage } from "@/features/vin-decoder/VinDecoderPage";
import { VariablesPage } from "@/features/variables/VariablesPage";
import { VariableDetailsPage } from "@/features/variables/VariableDetailsPage";

export const router = createBrowserRouter([
	{
		path: "/",
		element: <Layout />,
		children: [
			{ index: true, element: <VinDecoderPage /> },
			{ path: "variables", element: <VariablesPage /> },
			{ path: "variables/:id", element: <VariableDetailsPage /> },
		],
	},
]);
