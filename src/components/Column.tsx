import type { Column as ColumnType, Task } from '../types';
import { TaskCard } from './TaskCard';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Plus } from 'lucide-react';

interface ColumnProps {
    column: ColumnType;
    tasks: Task[];
    onAddTask: (columnId: ColumnType['id']) => void;
    onEditTask: (task: Task) => void;
}

export const Column = ({ column, tasks, onAddTask, onEditTask }: ColumnProps) => {
    const { setNodeRef } = useDroppable({
        id: column.id,
    });

    return (
        <div className="bg-neutral-900 w-80 rounded-xl flex flex-col h-full max-h-[calc(100vh-100px)] border border-neutral-800 flex-shrink-0">
            <div className="p-4 border-b border-neutral-800 flex justify-between items-center bg-neutral-900/50 backdrop-blur-sm rounded-t-xl sticky top-0 z-10">
                <h2 className="font-bold text-neutral-200 flex items-center gap-2">
                    {column.title}
                    <span className="bg-neutral-800 text-neutral-400 text-xs px-2 py-0.5 rounded-full">
                        {tasks.length}
                    </span>
                </h2>
                <button
                    onClick={() => onAddTask(column.id)}
                    className="p-1 hover:bg-neutral-800 rounded text-neutral-400 hover:text-white transition-colors"
                >
                    <Plus size={20} />
                </button>
            </div>

            <div ref={setNodeRef} className="flex-1 p-2 overflow-y-auto min-h-[150px]">
                <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
                    <div className="flex flex-col gap-2">
                        {tasks.map((task) => (
                            <TaskCard
                                key={task.id}
                                task={task}
                                onEdit={onEditTask}
                            />
                        ))}
                    </div>
                </SortableContext>

                {tasks.length === 0 && (
                    <div className="h-full flex flex-col items-center justify-center text-neutral-500 text-sm mt-8 border-2 border-dashed border-neutral-800 rounded-lg p-4">
                        No tasks yet
                    </div>
                )}
            </div>
        </div>
    );
};
