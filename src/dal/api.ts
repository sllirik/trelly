// Получение всех задач
type GlobalTaskListResponse = {
	data: Array<GlobalTaskListItemJsonApiData>
}
export type GlobalTaskListItemJsonApiData = {
	id: string
	type: string
	attributes: GlobalTaskListItemDto

}
type GlobalTaskListItemDto = {
	id: string
	title: string
	boardId: string
	// status: number | Array<number>
	status: boolean
	priority: number
	addedAt: string
	attachmentsCount: number
}


const prepareHeaders = () => {
	const apiKey = import.meta.env.VITE_API_KEY
	if (!apiKey) return undefined;

	return {
		"api-key": apiKey
	}

}	

export const getTasks = () => {
	const promise: Promise<GlobalTaskListResponse> = fetch('https://trelly.it-incubator.app/api/1.0/boards/tasks', {
		headers: prepareHeaders()
	})
	.then(res => res.json())
	return promise
}


// Получение деталей задачи
type GetTaskOutput = {
	data: TaskDetailsData
} 

export type TaskDetailsData = {
	id: string | null
	type: string
	attributes: TaskDetailsDto
}
type TaskDetailsDto = {
	id: string
	title: string
	description: string | null
	boardId: string
	boardTitle: string
	order: number
	status: number | Array<number>
	priority: number | Array<number>
	startDate:  string | null
	deadline: string | null
	addedAt: string
	updatedAt: string
	attachments: Array<string>
}

export const getTaskDetail = ( boardId: string, selectedTaskId: string) => {
	const promise: Promise<GetTaskOutput> = fetch(`https://trelly.it-incubator.app/api/1.0/boards/${boardId}/tasks/${selectedTaskId}`, {
		headers: prepareHeaders()
	})
	.then(res => res.json())
	return promise
}