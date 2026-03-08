import { useEffect, useState } from "react";
import { getTasks, type GlobalTaskListItemJsonApiData } from "../dal/api";


export function useTasks() {
	// Состояние Задач
	const [tasks, setTasks] = useState<Array<GlobalTaskListItemJsonApiData> | null>(null);					

	// Запрашиваем задачи
	useEffect(()=> {
		getTasks()
			.then(data => setTasks(data.data))
	}, [])

	return {
		tasks
	}
}