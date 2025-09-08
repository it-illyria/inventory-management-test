import { useRef } from 'react';
import { useDrag, useDrop } from 'react-dnd';
import { Edit, Trash2, GripVertical } from 'lucide-react';
import { Button } from "@/components/ui/button";
import StatusBadge from './StatusBadge';

const DraggableTableRow = ({ task, index, moveTask, onEdit, onDelete }) => {
    const ref = useRef(null);

    const [{ handlerId }, drop] = useDrop({
        accept: 'task',
        collect(monitor) {
            return {
                handlerId: monitor.getHandlerId(),
            };
        },
        hover(item, monitor) {
            if (!ref.current) {
                return;
            }
            const dragIndex = item.index;
            const hoverIndex = index;

            if (dragIndex === hoverIndex) {
                return;
            }

            const hoverBoundingRect = ref.current?.getBoundingClientRect();
            const hoverMiddleY = (hoverBoundingRect.bottom - hoverBoundingRect.top) / 2;
            const clientOffset = monitor.getClientOffset();
            const hoverClientY = clientOffset.y - hoverBoundingRect.top;

            if (dragIndex < hoverIndex && hoverClientY < hoverMiddleY) {
                return;
            }
            if (dragIndex > hoverIndex && hoverClientY > hoverMiddleY) {
                return;
            }

            moveTask(dragIndex, hoverIndex);
            item.index = hoverIndex;
        },
    });

    const [{ isDragging }, drag, preview] = useDrag({
        type: 'task',
        item: () => {
            return { id: task.id, index };
        },
        collect: (monitor) => ({
            isDragging: monitor.isDragging(),
        }),
    });

    const opacity = isDragging ? 0.5 : 1;

    preview(drop(ref));

    // Strip HTML tags for display in table
    const stripHtml = (html) => {
        const tmp = document.createElement('div');
        tmp.innerHTML = html;
        return tmp.textContent || tmp.innerText || '';
    };

    return (
        <tr
            ref={ref}
            style={{ opacity }}
            className="border-b border-border hover:bg-muted/20 transition-colors group"
            data-handler-id={handlerId}
        >
            <td className="px-4 py-4">
                <div
                    ref={drag}
                    className="cursor-grab active:cursor-grabbing p-1 opacity-50 group-hover:opacity-100 transition-opacity"
                >
                    <GripVertical className="w-4 h-4 text-muted-foreground" />
                </div>
            </td>
            <td className="px-4 py-4 text-sm font-medium text-foreground">{task.id}</td>
            <td className="px-4 py-4 text-sm text-foreground font-medium">{task.title}</td>
            <td className="px-4 py-4 text-sm text-muted-foreground">{task.category}</td>
            <td className="px-4 py-4 text-sm text-muted-foreground">{task.assignedTo}</td>
            <td className="px-4 py-4">
                <StatusBadge status={task.status} />
            </td>
            <td className="px-4 py-4 text-sm text-muted-foreground max-w-xs truncate">
                {stripHtml(task.notes)}
            </td>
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
    );
};

export default DraggableTableRow;
