import { useState, useCallback, useEffect } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { Search, Plus, Download } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import EnhancedStatusSummary from './EnhancedStatusSummary';
import CreateTaskModal from './CreateTaskModal';
import DraggableTableRow from './DraggableTableRow';
import { exportTasksToPDF } from '../utils/pdfExport';
import { taskService } from '../services/tasks';
import { categoryService } from '../services/categories';
import { assigneeService } from '../services/assignee';

// Status mapping for API compatibility
const statusMapping = {
    'new': 'New',
    'progress': 'In Progress',
    'hold': 'On Hold',
    'cancelled': 'Cancelled',
    'completed': 'Completed'
};

const reverseStatusMapping = {
    'New': 'new',
    'In Progress': 'progress',
    'On Hold': 'hold',
    'Cancelled': 'cancelled',
    'Completed': 'completed'
};

const TaskTable = ({ tasks, searchTerm, statusFilter, onEdit, onDelete, onMoveTask }) => {
    // Filter tasks based on search term and status filter
    let filteredTasks = tasks.filter(task => {
        const matchesSearch = searchTerm === '' ||
            task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            task.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
            task.assignedTo.toLowerCase().includes(searchTerm.toLowerCase()) ||
            task.notes.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus = statusFilter === null || task.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    return (
        <div className="bg-card rounded-lg shadow-sm border border-border overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-muted/50">
                    <tr>
                        <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground w-8"></th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">ID</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Task Title</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Category</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Assigned To</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Status</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Notes</th>
                        <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Action</th>
                    </tr>
                    </thead>
                    <tbody>
                    {filteredTasks.map((task, index) => (
                        <DraggableTableRow
                            key={task.id}
                            task={task}
                            index={index}
                            moveTask={onMoveTask}
                            onEdit={onEdit}
                            onDelete={onDelete}
                        />
                    ))}
                    {filteredTasks.length === 0 && (
                        <tr>
                            <td colSpan="8" className="px-4 py-8 text-center text-muted-foreground">
                                No tasks found matching your criteria.
                            </td>
                        </tr>
                    )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const EnhancedTaskDashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [categories, setCategories] = useState([]);
    const [assignees, setAssignees] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState(null);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    // Fetch data on component mount
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const [tasksData, categoriesData, assigneesData] = await Promise.all([
                    taskService.getAll(),
                    categoryService.getAll(),
                    assigneeService.getAll()
                ]);

                // Transform API data to match our component expectations
                const transformedTasks = tasksData.map(task => ({
                    id: task.id,
                    title: task.title,
                    category: task.category || 'Uncategorized',
                    assignedTo: task.assignee || task.assignedTo || 'Unassigned',
                    status: reverseStatusMapping[task.status] || task.status.toLowerCase(),
                    notes: task.notes || ''
                }));

                setTasks(transformedTasks);
                setCategories(categoriesData);
                setAssignees(assigneesData);
            } catch (error) {
                console.error('Error fetching data:', error);
                toast({
                    title: "Error",
                    description: "Failed to load data. Please check if your JSON server is running on http://localhost:3001",
                    variant: "destructive",
                });
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [toast]);

    // Get filtered tasks for display and export
    const getFilteredTasks = () => {
        return tasks.filter(task => {
            const matchesSearch = searchTerm === '' ||
                task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                task.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                task.assignedTo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                task.notes.toLowerCase().includes(searchTerm.toLowerCase());

            const matchesStatus = statusFilter === null || task.status === statusFilter;

            return matchesSearch && matchesStatus;
        });
    };

    const handleEdit = (taskId) => {
        console.log('Edit task:', taskId);
        toast({
            title: "Edit Task",
            description: `Edit functionality for task ${taskId} would be implemented here.`,
        });
    };

    const handleDelete = async (taskId) => {
        try {
            await taskService.delete(taskId);
            setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
            toast({
                title: "Task Deleted",
                description: "Task has been successfully deleted.",
            });
        } catch (error) {
            console.error('Error deleting task:', error);
            toast({
                title: "Error",
                description: "Failed to delete task.",
                variant: "destructive",
            });
        }
    };

    const handleCreateTask = async (newTask) => {
        try {
            // Transform task data for API
            const apiTask = {
                title: newTask.title,
                category: newTask.category,
                assignee: newTask.assignedTo,
                status: statusMapping[newTask.status] || newTask.status,
                notes: newTask.notes,
                priority: newTask.priority || 'Medium'
            };

            const createdTask = await taskService.create(apiTask);

            // Transform back for our component
            const transformedTask = {
                id: createdTask.id,
                title: createdTask.title,
                category: createdTask.category,
                assignedTo: createdTask.assignee || createdTask.assignedTo,
                status: reverseStatusMapping[createdTask.status] || createdTask.status.toLowerCase(),
                notes: createdTask.notes
            };

            setTasks(prevTasks => [...prevTasks, transformedTask]);
            toast({
                title: "Task Created",
                description: `"${newTask.title}" has been created successfully.`,
            });
        } catch (error) {
            console.error('Error creating task:', error);
            toast({
                title: "Error",
                description: "Failed to create task.",
                variant: "destructive",
            });
        }
    };

    const handleStatusFilterChange = (newFilter) => {
        setStatusFilter(newFilter);
        if (newFilter) {
            toast({
                title: "Filter Applied",
                description: `Showing tasks with status: ${newFilter}`,
            });
        } else {
            toast({
                title: "Filter Cleared",
                description: "Showing all tasks",
            });
        }
    };

    const moveTask = useCallback((dragIndex, hoverIndex) => {
        setTasks((prevTasks) => {
            const filteredTasks = getFilteredTasks();
            const draggedTask = filteredTasks[dragIndex];
            const updatedFilteredTasks = [...filteredTasks];
            updatedFilteredTasks.splice(dragIndex, 1);
            updatedFilteredTasks.splice(hoverIndex, 0, draggedTask);

            // Map back to original tasks array maintaining order for non-filtered items
            const updatedTasks = [...prevTasks];
            const filteredIds = new Set(filteredTasks.map(t => t.id));
            const nonFilteredTasks = prevTasks.filter(t => !filteredIds.has(t.id));

            // Replace filtered tasks with reordered ones
            let filteredIndex = 0;
            for (let i = 0; i < updatedTasks.length; i++) {
                if (filteredIds.has(updatedTasks[i].id)) {
                    if (filteredIndex < updatedFilteredTasks.length) {
                        updatedTasks[i] = updatedFilteredTasks[filteredIndex];
                        filteredIndex++;
                    }
                }
            }

            return updatedTasks;
        });
    }, [searchTerm, statusFilter, tasks]);

    const handleExportPDF = () => {
        const filteredTasks = getFilteredTasks();
        const statusLabel = statusFilter ? statusFilter.charAt(0).toUpperCase() + statusFilter.slice(1) : null;
        exportTasksToPDF(filteredTasks, statusLabel);

        toast({
            title: "Export Successful",
            description: `Exported ${filteredTasks.length} tasks to PDF.`,
        });
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-background p-6 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                    <p className="text-muted-foreground">Loading tasks...</p>
                </div>
            </div>
        );
    }

    return (
        <DndProvider backend={HTML5Backend}>
            <div className="min-h-screen bg-background p-6">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="mb-6">
                        <h1 className="text-2xl font-bold text-foreground mb-2">Task Management Dashboard</h1>
                        <p className="text-muted-foreground">
                            Manage and track your team&apos;s tasks with drag-and-drop reordering, filtering, and export capabilities.
                        </p>
                    </div>

                    {/* Status Summary Cards with Filtering */}
                    <EnhancedStatusSummary
                        tasks={tasks}
                        statusFilter={statusFilter}
                        onStatusFilterChange={handleStatusFilterChange}
                    />

                    {/* Search, Export, and Create New Button */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-between items-center mb-6">
                        <div className="relative flex-1 max-w-md">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                            <Input
                                placeholder="Search across all columns..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-9"
                            />
                        </div>
                        <div className="flex gap-3">
                            <Button
                                onClick={handleExportPDF}
                                variant="outline"
                                className="flex items-center gap-2"
                            >
                                <Download className="w-4 h-4" />
                                Export PDF
                            </Button>
                            <Button onClick={() => setIsCreateModalOpen(true)} className="flex items-center gap-2">
                                <Plus className="w-4 h-4" />
                                Create New
                            </Button>
                        </div>
                    </div>

                    {/* Status Filter Indicator */}
                    {statusFilter && (
                        <div className="mb-4 flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                Filtered by status: <span className="font-medium capitalize">{statusFilter}</span>
              </span>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleStatusFilterChange(null)}
                                className="text-xs h-6 px-2"
                            >
                                Clear Filter
                            </Button>
                        </div>
                    )}

                    {/* Draggable Task Table */}
                    <TaskTable
                        tasks={tasks}
                        searchTerm={searchTerm}
                        statusFilter={statusFilter}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                        onMoveTask={moveTask}
                    />

                    {/* Results Summary */}
                    <div className="mt-4 text-sm text-muted-foreground text-center">
                        Showing {getFilteredTasks().length} of {tasks.length} tasks
                        {statusFilter && ` (filtered by ${statusFilter})`}
                        {searchTerm && ` (searched for "${searchTerm}")`}
                    </div>

                    {/* Create Task Modal */}
                    <CreateTaskModal
                        isOpen={isCreateModalOpen}
                        onClose={() => setIsCreateModalOpen(false)}
                        onCreateTask={handleCreateTask}
                        categories={categories}
                        assignees={assignees}
                    />
                </div>
            </div>
        </DndProvider>
    );
};

export default EnhancedTaskDashboard;
