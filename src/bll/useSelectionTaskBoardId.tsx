import { useState } from "react";

export function useSelectionTaskBoardId() {
	const [selectionTaskBoardId, setSelectionTaskBoardId] = useState<string | null>(null);  				// id таблицы задачи

	return {
		selectionTaskBoardId,
		setSelectionTaskBoardId
	}
}