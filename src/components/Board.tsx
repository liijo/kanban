import { useState } from 'react';
import {
    DndContext,
    DragOverlay,
    closestCorners,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    type DragStartEvent,
    type DragOverEvent,
    type DragEndEvent,
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { moveTask } from '../store/boardSlice';
import { Column } from './Column';
import { TaskCard } from './TaskCard';
import { Modal } from './Modal';
import { TaskForm } from './TaskForm';
import type { TaskStatus, Task } from '../types';


export const Board = () => {
    const dispatch = useAppDispatch();
    const { columns, tasks, columnOrder } = useAppSelector((state) => state.board);
    const [activeId, setActiveId] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [addingToColumn, setAddingToColumn] = useState<TaskStatus | null>(null);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 8, // Require 8px movement before drag starts (prevents accidental clicks)
            },
        }),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const handleDragStart = (event: DragStartEvent) => {
        setActiveId(event.active.id as string);
    };

    const handleDragOver = (event: DragOverEvent) => {
        const { active, over } = event;
        if (!over) return;

        const activeId = active.id as string;
        const overId = over.id as string;

        if (activeId === overId) return;

        // Ensure we are dragging a task
        const isActiveTask = active.data.current?.type === 'Task';
        if (!isActiveTask) return;

        // We can add optimistic UI updates here later if needed
    };

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;
        setActiveId(null);

        if (!over) return;

        const activeId = active.id as string;
        const overId = over.id as string;

        if (activeId === overId) return;

        dispatch(moveTask({ activeId, overId }));
    };

    const handleAddTask = (columnId: TaskStatus) => {
        setAddingToColumn(columnId);
        setIsModalOpen(true);
    };



    // Changing state to support editing
    const [editingTask, setEditingTask] = useState<Task | null>(null);

    const openEditModal = (task: Task) => {
        setEditingTask(task);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setAddingToColumn(null);
        setEditingTask(null);
    };

    const activeTask = activeId ? tasks[activeId] : null;

    return (
        <div className="flex flex-col h-full w-full max-w-7xl mx-auto p-4">
            <div className="flex gap-4 h-full overflow-x-auto pb-4 items-start justify-center">
                <DndContext
                    sensors={sensors}
                    collisionDetection={closestCorners}
                    onDragStart={handleDragStart}
                    onDragOver={handleDragOver}
                    onDragEnd={handleDragEnd}
                >
                    {columnOrder.map((columnId) => {
                        const column = columns[columnId];
                        const columnTasks = column.taskIds.map((taskId) => tasks[taskId]);

                        return (
                            <Column
                                key={column.id}
                                column={column}
                                tasks={columnTasks}
                                onAddTask={handleAddTask}
                                onEditTask={openEditModal}
                            />
                        );
                    })}

                    <DragOverlay>
                        {activeTask ? <TaskCard task={activeTask} onEdit={() => { }} /> : null}
                    </DragOverlay>
                </DndContext>
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                title={editingTask ? 'Edit Task' : `Add Task to ${addingToColumn ? columns[addingToColumn].title : ''}`}
            >
                {(addingToColumn || editingTask) && (
                    <TaskForm
                        columnId={addingToColumn || (editingTask ? editingTask.status : 'todo')}
                        task={editingTask || undefined}
                        onClose={handleCloseModal}
                    />
                )}
            </Modal>
        </div>
    );
};
