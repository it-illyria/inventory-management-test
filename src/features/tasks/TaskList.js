import { TaskListProvider } from './TaskListContext';

const TaskList = () => {
  return (
    <TaskListProvider>
      <div className="task-dashboard">
        <h1>Title of the page</h1>
      </div>
    </TaskListProvider>
  );
};

export default TaskList;
