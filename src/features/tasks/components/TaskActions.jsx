import Button from '../../ui/Button';

const TaskActions = () => {
  return (
    <div className="task-actions">
      <h3>Question Name:</h3>
      <div className="action-buttons">
        {['Edit', 'Delete'].map((action, index) => (
          <Button key={index} variant="outline">
            {action}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default TaskActions;
