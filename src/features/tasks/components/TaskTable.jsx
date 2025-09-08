// import { useTaskList } from '../TaskListContext';
// import DraggableRow from './DraggableRow';
//
// const TaskTable = () => {
//   const { tasks, selectedTask, setSelectedTask } = useTaskList();
//
//   return (
//     <div className="task-table-section">
//       <h3>ID</h3>
//       <table className="task-table">
//         <thead>
//           <tr>
//             <th>Task Title</th>
//             <th>Category</th>
//             <th>Assigned To</th>
//             <th>Status</th>
//             <th>Notes</th>
//           </tr>
//         </thead>
//         <tbody>
//           {tasks.map(task => (
//             <DraggableRow
//               key={task.id}
//               task={task}
//               isSelected={selectedTask?.id === task.id}
//               onSelect={() => setSelectedTask(task)}
//             />
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };
//
// export default TaskTable;
