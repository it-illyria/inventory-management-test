import { TaskListProvider } from './TaskListContext';
import StatusCards from './components/statusCard';
import TaskTable from './components/TaskTable';
import TaskNotes from './components/TaskNotes';

const TaskList = () => {
  return (
    <TaskListProvider>
      <div className="task-dashboard">
        <h1>Title of the page</h1>
        <StatusCards />
        <TaskTable />
        <TaskNotes />
      </div>
    </TaskListProvider>
  );
};

export default TaskList;
