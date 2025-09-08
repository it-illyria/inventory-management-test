import { useTaskList } from '../TaskListContext';
import React, { useState } from "react";


const TaskNotes = () => {
  const { selectedTask } = useTaskList();
  const [notes, setNotes] = useState('');

  if (!selectedTask) {
    return (
      <div className="task-notes">
        <h3>Notes</h3>
        <p>Select a task to view and edit notes</p>
      </div>
    );
  }

  return (
    <div className="task-notes">
      <h3>Notes</h3>
      <textarea
        value={notes || selectedTask.notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Double click to write here!"
        onDoubleClick={(e) => e.target.focus()}
      />
    </div>
  );
};

export default TaskNotes;
