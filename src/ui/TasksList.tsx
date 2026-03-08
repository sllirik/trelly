import { useTasks } from '../bll/useTasks';
import { TaskItem} from './TaskItem';

type Props = {
	setBoardId: (boardId: string) => void
	selectedTaskId: string | null
	setSelectedTaskId: (selectedTaskId: string | null) => void
}





export const TasksList = ({setBoardId, selectedTaskId, setSelectedTaskId}: Props) => {
	const { tasks } = useTasks();

	// Если задач нет
	if(tasks === null) {
		return (
			<>
				<h1>Список дел:</h1>
				<span>Загрузка...</span>
			</>
		)
	}

	// Если список пуст
	if(tasks.length === 0) {
		return (
			<>
				<h1>Список дел:</h1>
				<span>Список пуст</span>
			</>
		)
	}


	return (
		<div>
			<button
				onClick={()=> setSelectedTaskId(null)}
			>
				Сбросить выделение
			</button>
			<ul className="tasksList">
				{ tasks.map(task => 
					<TaskItem 
						key={task.id}
						task={task}
						onSetBoardId={setBoardId}
						selectedTaskId={selectedTaskId}
						onSetSelectedTaskId={setSelectedTaskId}
					/>
				)}
			</ul>
		</div>
	)
}
