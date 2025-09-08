import { useState } from 'react';
import { Search, Plus, Edit, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';
import {Button} from "./ui/Button";
import { Input } from "./ui/Input";
import { Card } from "./ui/Card";
import StatusBadge from './StatusBadge';

// Mock task data
const initialTasks = [
    {
        id: 1,
        title: "Design new landing page",
        category: "Design",
        assignedTo: "Sarah Johnson",
        status: "new",
        notes: "Create a modern, responsive landing page that converts visitors effectively. Focus on clean design and clear call-to-actions."
    },
    {
        id: 2,
        title: "Implement user authentication",
        category: "Development",
        assignedTo: "Mike Chen",
        status: "progress",
        notes: "Set up secure user authentication system with JWT tokens and password hashing for the web application."
    },
    {
        id: 3,
        title: "Database optimization",
        category: "Backend",
        assignedTo: "Alex Rodriguez",
        status: "hold",
        notes: "Optimize database queries and indexing to improve application performance. Currently blocked by infrastructure setup."
    },
    {
        id: 4,
        title: "Mobile app testing",
        category: "QA",
        assignedTo: "Lisa Wong",
        status: "cancelled",
        notes: "Comprehensive testing of mobile application features and user interface elements across different devices."
    },
    {
        id: 5,
        title: "API documentation",
        category: "Documentation",
        assignedTo: "David Kim",
        status: "completed",
        notes: "Create comprehensive API documentation with examples and integration guides for third-party developers."
    },
    {
        id: 6,
        title: "Security audit",
        category: "Security",
        assignedTo: "Emma Thompson",
        status: "new",
        notes: "Conduct thorough security audit of the application to identify and fix potential vulnerabilities."
    },
    {
        id: 7,
        title: "Performance monitoring setup",
        category: "DevOps",
        assignedTo: "Tom Wilson",
        status: "completed",
        notes: "Implement comprehensive performance monitoring and alerting system for production environment."
    }
];

const StatusSummary = ({ tasks }) => {
    const statusCounts = {
        new: tasks.filter(task => task.status === 'new').length,
        progress: tasks.filter(task => task.status === 'progress').length,
        hold: tasks.filter(task => task.status === 'hold').length,
        cancelled: tasks.filter(task => task.status === 'cancelled').length,
        completed: tasks.filter(task => task.status === 'completed').length
    };

    const statusCards = [
        { label: 'New', count: statusCounts.new, bgColor: 'bg-status-new', textColor: 'text-status-new-foreground' },
        { label: 'In Progress', count: statusCounts.progress, bgColor: 'bg-status-progress', textColor: 'text-status-progress-foreground' },
        { label: 'On Hold', count: statusCounts.hold, bgColor: 'bg-status-hold', textColor: 'text-status-hold-foreground' },
        { label: 'Cancelled', count: statusCounts.cancelled, bgColor: 'bg-status-cancelled', textColor: 'text-status-cancelled-foreground' },
        { label: 'Completed', count: statusCounts.completed, bgColor: 'bg-status-completed', textColor: 'text-status-completed-foreground' }
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
            {statusCards.map((card, index) => (
                <Card key={index} className={`${card.bgColor} ${card.textColor} p-6 rounded-lg shadow-sm border-0`}>
                    <div className="text-center">
                        <div className="text-3xl font-bold mb-1">{card.count}</div>
                        <div className="text-sm font-medium">{card.label}</div>
                    </div>
                </Card>
            ))}
        </div>
    );
};

const TaskTable = ({ tasks, searchTerm, onEdit, onDelete }) => {
    const filteredTasks = tasks.filter(task =>
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.assignedTo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.notes.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="bg-card rounded-lg shadow-sm border border-border overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-muted/50">
                    <tr>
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
                    {filteredTasks.map((task) => (
                        <tr key={task.id} className="border-b border-border hover:bg-muted/20 transition-colors">
                            <td className="px-4 py-4 text-sm font-medium text-foreground">{task.id}</td>
                            <td className="px-4 py-4 text-sm text-foreground font-medium">{task.title}</td>
                            <td className="px-4 py-4 text-sm text-muted-foreground">{task.category}</td>
                            <td className="px-4 py-4 text-sm text-muted-foreground">{task.assignedTo}</td>
                            <td className="px-4 py-4">
                                <StatusBadge status={task.status} />
                            </td>
                            <td className="px-4 py-4 text-sm text-muted-foreground max-w-xs truncate">{task.notes}</td>
                            <td className="px-4 py-4">
                                <div className="flex gap-2">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => onEdit(task.id)}
                                        className="text-primary hover:text-primary-foreground hover:bg-primary"
                                    >
                                        <Edit className="w-4 h-4" />
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => onDelete(task.id)}
                                        className="text-destructive hover:text-destructive-foreground hover:bg-destructive"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </Button>
                                </div>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

    return (
        <div className="flex items-center justify-center gap-2 mt-6">
            <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="flex items-center gap-1"
            >
                <ChevronLeft className="w-4 h-4" />
                Previous
            </Button>

            {pages.map((page) => (
                <Button
                    key={page}
                    variant={currentPage === page ? "default" : "outline"}
                    size="sm"
                    onClick={() => onPageChange(page)}
                    className="w-8 h-8 p-0"
                >
                    {page}
                </Button>
            ))}

            <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="flex items-center gap-1"
            >
                Next
                <ChevronRight className="w-4 h-4" />
            </Button>
        </div>
    );
};

const TaskDashboard = () => {
    const [tasks, setTasks] = useState(initialTasks);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const totalPages = 3; // Mock pagination

    const handleEdit = (taskId) => {
        console.log('Edit task:', taskId);
        // Implement edit functionality
    };

    const handleDelete = (taskId) => {
        console.log('Delete task:', taskId);
        // Implement delete functionality
        setTasks(tasks.filter(task => task.id !== taskId));
    };

    const handleCreateNew = () => {
        console.log('Create new task');
        // Implement create functionality
    };

    return (
        <div className="min-h-screen bg-background p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-foreground mb-2">Task Management Dashboard</h1>
                </div>

                {/* Status Summary Cards */}
                <StatusSummary tasks={tasks} />

                {/* Search and Create New Button */}
                <div className="flex flex-col sm:flex-row gap-4 justify-between items-center mb-6">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                        <Input
                            placeholder="Search..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-9"
                        />
                    </div>
                    <Button onClick={handleCreateNew} className="flex items-center gap-2">
                        <Plus className="w-4 h-4" />
                        Create New
                    </Button>
                </div>

                {/* Task Table */}
                <TaskTable
                    tasks={tasks}
                    searchTerm={searchTerm}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />

                {/* Pagination */}
                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                />
            </div>
        </div>
    );
};

export default TaskDashboard;
