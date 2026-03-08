import { useState } from "react";

export function useSelectionTaskId() {
	const [selectionTaskId, setSelectionTaskId] = useState<string | null>(null);	// id выбранной задачи

	return {
		selectionTaskId,
		setSelectionTaskId
	}
}