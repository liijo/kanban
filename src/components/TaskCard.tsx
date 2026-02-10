import type { Task } from '../types';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Trash2, Edit2 } from 'lucide-react';
import { useAppDispatch } from '../store/hooks';
import { deleteTask } from '../store/boardSlice';

interface TaskCardProps {
    task: Task;
    onEdit: (task: Task) => void;
}

export const TaskCard = ({ task, onEdit }: TaskCardProps) => {
    const dispatch = useAppDispatch();
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: task.id, data: { type: 'Task', task } });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
    };

    const handleDelete = () => {
        dispatch(deleteTask({ taskId: task.id }));
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...attributes}
            {...listeners}
            className="bg-neutral-800 p-4 rounded-lg shadow-sm border border-neutral-700 hover:border-neutral-500 cursor-grab active:cursor-grabbing mb-2 group relative"
        >
            <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-auto">
                <button
                    onClick={() => onEdit(task)}
                    className="p-1.5 text-neutral-500 hover:text-blue-400 hover:bg-neutral-700/50 rounded"
                    onPointerDown={(e) => e.stopPropagation()}
                >
                    <Edit2 size={16} />
                </button>
                <button
                    onClick={handleDelete}
                    className="p-1.5 text-neutral-500 hover:text-red-400 hover:bg-neutral-700/50 rounded"
                    onPointerDown={(e) => e.stopPropagation()}
                >
                    <Trash2 size={16} />
                </button>
            </div>

            <div className="flex justify-between items-start pr-16">
                <h3 className="font-medium text-neutral-100 break-words">{task.title}</h3>
            </div>
            {task.description && (
                <p className="text-sm text-neutral-400 mt-2 line-clamp-2 break-words">{task.description}</p>
            )}
        </div>
    );
};
