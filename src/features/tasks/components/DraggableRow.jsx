import { useTaskList } from '../TaskListContext';

const DraggableRow = ({ task, isSelected, onSelect }) => {
  const { updateTaskStatus } = useTaskList();

  const handleStatusChange = (newStatus) => {
    updateTaskStatus(task.id, newStatus);
  };

  return (
    <tr 
      className={isSelected ? 'selected' : ''}
      onClick={onSelect}
    >
      <td>{task.title}</td>
      <td>{task.category}</td>
      <td>{task.assignedTo}</td>
      <td>
        <select 
          value={task.status} 
          onChange={(e) => handleStatusChange(e.target.value)}
          onClick={(e) => e.stopPropagation()}
        >
          <option value="New">New</option>
          <option value="In Progress">In Progress</option>
          <option value="On Hold">On Hold</option>
          <option value="Cancelled">Cancelled</option>
          <option value="Completed">Completed</option>
        </select>
      </td>
      <td>{task.notes}</td>
    </tr>
  );
};

export default DraggableRow;
