import { Header } from './Header.tsx';
import { PageTitle } from './PageTitle.tsx';
import { TasksList } from './TasksList.tsx';
import { TaskDetails } from './TaskDetails.tsx';
import { Footer } from './Footer.tsx';
import { useSelectionTaskId } from '../bll/useSelectionTaskId.tsx';
import { useSelectionTaskBoardId } from '../bll/useSelectionTaskBoardId.tsx';

import styles from './MainPage.module.css';



export const MainPage = () => {
	const { selectionTaskId, setSelectionTaskId } = useSelectionTaskId();
	const { selectionTaskBoardId, setSelectionTaskBoardId } = useSelectionTaskBoardId();


	const handleBoardId = (id: string): void => {
		setSelectionTaskBoardId(id);
	}

	const handleSelectedTaskId = (id: string | null): void => {
		setSelectionTaskId(id)
	}

	return (
		<div>
			<Header />
			<PageTitle />
			<div className={styles.container}>
				<TasksList 
					setBoardId={handleBoardId}
					selectedTaskId={selectionTaskId}
					setSelectedTaskId={handleSelectedTaskId}
				/>
				<TaskDetails 
					boardId={selectionTaskBoardId}
					selectedTaskId={selectionTaskId}
				/>
			</div>
			<Footer />
		</div>
	)
}

