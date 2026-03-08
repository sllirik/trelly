import { useEffect, useState } from "react";
import { getTaskDetail, type TaskDetailsData } from "../dal/api";

export function useTaskDetails(selectedTaskId: string | null, boardId: string | null) {
	const [taskDetails, setSelectedTask] = useState<TaskDetailsData | null>(null);		// Выбранная задача

	//Запрашиваем детальную информацию
	useEffect(()=>{
		if(!selectedTaskId || !boardId) {
			return
		}
		
		getTaskDetail(boardId, selectedTaskId)
			.then(data => setSelectedTask(data.data))
		}, [selectedTaskId]
	)

	return {
		taskDetails
	}
}