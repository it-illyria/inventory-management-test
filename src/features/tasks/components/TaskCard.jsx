// const TaskCards = ({ statusCounts }) => {
//   const statuses = ['New', 'In Progress', 'On Hold', 'Cancelled', 'Completed'];
//
//   const statusColors = {
//     'New': 'bg-orange-500',
//     'In Progress': 'bg-yellow-500',
//     'On Hold': 'bg-gray-500',
//     'Cancelled': 'bg-red-500',
//     'Completed': 'bg-green-500',
//   };
//
//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 mb-8">
//       {statuses.map(status => (
//         <div
//           key={status}
//           className={`flex flex-col items-center justify-center p-6 rounded-xl shadow-md text-white transition-transform transform hover:scale-105 ${statusColors[status]}`}
//         >
//           <span className="text-4xl font-bold">{statusCounts[status]}</span>
//           <span className="mt-2 text-lg font-medium">{status}</span>
//         </div>
//       ))}
//     </div>
//   );
// };
//
//
// export default TaskCards;