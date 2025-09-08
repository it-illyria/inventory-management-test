import { Card } from "@/components/ui/card";

const EnhancedStatusSummary = ({ tasks, statusFilter, onStatusFilterChange }) => {
    const statusCounts = {
        new: tasks.filter(task => task.status === 'new').length,
        progress: tasks.filter(task => task.status === 'progress').length,
        hold: tasks.filter(task => task.status === 'hold').length,
        cancelled: tasks.filter(task => task.status === 'cancelled').length,
        completed: tasks.filter(task => task.status === 'completed').length
    };

    const statusCards = [
        {
            key: 'new',
            label: 'New',
            count: statusCounts.new,
            bgColor: 'bg-status-new',
            textColor: 'text-status-new-foreground',
            hoverColor: 'hover:bg-status-new/90'
        },
        {
            key: 'progress',
            label: 'In Progress',
            count: statusCounts.progress,
            bgColor: 'bg-status-progress',
            textColor: 'text-status-progress-foreground',
            hoverColor: 'hover:bg-status-progress/90'
        },
        {
            key: 'hold',
            label: 'On Hold',
            count: statusCounts.hold,
            bgColor: 'bg-status-hold',
            textColor: 'text-status-hold-foreground',
            hoverColor: 'hover:bg-status-hold/90'
        },
        {
            key: 'cancelled',
            label: 'Cancelled',
            count: statusCounts.cancelled,
            bgColor: 'bg-status-cancelled',
            textColor: 'text-status-cancelled-foreground',
            hoverColor: 'hover:bg-status-cancelled/90'
        },
        {
            key: 'completed',
            label: 'Completed',
            count: statusCounts.completed,
            bgColor: 'bg-status-completed',
            textColor: 'text-status-completed-foreground',
            hoverColor: 'hover:bg-status-completed/90'
        }
    ];

    const handleCardClick = (statusKey) => {
        // If clicking the same status, reset filter; otherwise set new filter
        const newFilter = statusFilter === statusKey ? null : statusKey;
        onStatusFilterChange(newFilter);
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
            {statusCards.map((card) => {
                const isActive = statusFilter === card.key;
                const cardClasses = isActive
                    ? `${card.bgColor} ${card.textColor} ring-2 ring-ring ring-offset-2 ring-offset-background`
                    : `${card.bgColor} ${card.textColor} ${card.hoverColor}`;

                return (
                    <Card
                        key={card.key}
                        className={`${cardClasses} p-6 rounded-lg shadow-sm border-0 cursor-pointer transition-all duration-200 transform hover:scale-105`}
                        onClick={() => handleCardClick(card.key)}
                    >
                        <div className="text-center">
                            <div className="text-3xl font-bold mb-1">{card.count}</div>
                            <div className="text-sm font-medium">{card.label}</div>
                            {isActive && (
                                <div className="text-xs mt-1 opacity-90">Click to clear filter</div>
                            )}
                        </div>
                    </Card>
                );
            })}
        </div>
    );
};

export default EnhancedStatusSummary;
