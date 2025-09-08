const StatusBadge = ({ status }) => {
    const getStatusConfig = (status) => {
        switch (status) {
            case 'new':
                return {
                    label: 'New',
                    className: 'bg-status-new text-status-new-foreground'
                };
            case 'progress':
                return {
                    label: 'In Progress',
                    className: 'bg-status-progress text-status-progress-foreground'
                };
            case 'hold':
                return {
                    label: 'On Hold',
                    className: 'bg-status-hold text-status-hold-foreground'
                };
            case 'cancelled':
                return {
                    label: 'Cancelled',
                    className: 'bg-status-cancelled text-status-cancelled-foreground'
                };
            case 'completed':
                return {
                    label: 'Completed',
                    className: 'bg-status-completed text-status-completed-foreground'
                };
            default:
                return {
                    label: status,
                    className: 'bg-muted text-muted-foreground'
                };
        }
    };

    const config = getStatusConfig(status);

    return (
        <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${config.className}`}>
      {config.label}
    </span>
    );
};

export default StatusBadge;
