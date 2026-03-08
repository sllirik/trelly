import clsx from "clsx";
import type { GlobalTaskListItemJsonApiData } from "../dal/api";
import styles from './TaskItem.module.css';

type Props = {
	task: GlobalTaskListItemJsonApiData
	onSetBoardId: (boardId: string) => void
	onSetSelectedTaskId: (boardId: string) => void
	selectedTaskId: string | null
}


export const TaskItem = ({task, onSetBoardId, onSetSelectedTaskId, selectedTaskId}: Props) => {
	const {id, attributes} = task;
	const {title, boardId, status, addedAt, priority} = attributes;

	const taskClassName = clsx({
		[styles.task]: true,
		[styles.default]: selectedTaskId === id ? false : true,
		[styles.selected]: selectedTaskId === id ? true : false,
		[styles.highPriority]: priority >= 2 ? true : false
	})
	const titleClassName = clsx({
		[styles.title]: status ? true : false
	})
	
  return <>
		<li key={id} 
			className={taskClassName}
			// style={{ borderColor: selectedTaskId === id ? 'blue' : 'black',
			// }}
			onClick={ ()=> { 
					onSetSelectedTaskId(id);
					onSetBoardId(boardId);
					// setSelectedTask(task);
		}}>	
			<span><b>Заголовок: </b></span>

			<span className={titleClassName}>{title}</span>

			<div>
				<span><b>Статус: </b></span>
				<input type="checkbox" checked={status}  /* onChange={()=>handleCheckbox()} *//>
			</div>
			<div>
				<span><b>Дата создания задачи: </b></span>
				<span>{new Date(addedAt).toLocaleDateString()}</span>
			</div>
		</li>
	</>
}
