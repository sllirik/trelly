import { useTaskDetails } from "../bll/useTaskDetails";
import styles from './TaskDetails.module.css';

type Props = {
	boardId: string | null
	selectedTaskId: string | null
}



export const TaskDetails = ({boardId, selectedTaskId}: Props) => {
	const { taskDetails } = useTaskDetails(selectedTaskId, boardId);
	
  return (
	<div className={styles.task}>
		<h2>Информация о задаче:</h2>
			{!taskDetails && !selectedTaskId && "Задача не выбрана"}
			{!taskDetails && selectedTaskId && "Загрузка..."}
			{taskDetails && selectedTaskId && taskDetails.id !== selectedTaskId && "Загрузка..."}
			{taskDetails && <ul>
								<li>Title: {taskDetails.attributes.title}</li>
								<li>Board title: {taskDetails.attributes.boardTitle}</li>
								<li>Description: {taskDetails.attributes.description === null || taskDetails.attributes.description === '' 
									? "Нет описания" 
									: taskDetails.attributes.description}</li>
							</ul> 
			}
	</div>
  )
}
