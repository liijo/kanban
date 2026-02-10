import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { BoardState, Task, TaskStatus } from '../types';
import { v4 as uuidv4 } from 'uuid';

const initialState: BoardState = {
    columns: {
        todo: {
            id: 'todo',
            title: 'To Do',
            taskIds: [],
        },
        'in-progress': {
            id: 'in-progress',
            title: 'In Progress',
            taskIds: [],
        },
        done: {
            id: 'done',
            title: 'Done',
            taskIds: [],
        },
    },
    tasks: {},
    columnOrder: ['todo', 'in-progress', 'done'],
};

const boardSlice = createSlice({
    name: 'board',
    initialState,
    reducers: {
        addTask: (state, action: PayloadAction<{ title: string; description?: string; status: TaskStatus }>) => {
            const { title, description, status } = action.payload;
            const id = uuidv4();
            const newTask: Task = {
                id,
                title,
                description,
                status,
                createdAt: new Date().toISOString(),
            };

            state.tasks[id] = newTask;
            state.columns[status].taskIds.push(id);
        },
        moveTask: (state, action: PayloadAction<{ activeId: string; overId: string }>) => {
            const { activeId, overId } = action.payload;

            const activeTask = state.tasks[activeId];
            if (!activeTask) return;

            const sourceColumnId = activeTask.status;
            let destColumnId = overId as TaskStatus;

            // If dropped over a task, find that task's column
            if (state.tasks[overId]) {
                destColumnId = state.tasks[overId].status;
            }

            // If dropped over a column directly
            if (state.columns[destColumnId]) {
                // Good
            } else {
                // Find if overId is a column
                const isColumn = Object.keys(state.columns).includes(overId);
                if (!isColumn) return; // Dropped on something else
            }

            // Moving logic
            if (sourceColumnId === destColumnId) {
                // Reordering in same column
                const column = state.columns[sourceColumnId];
                const oldIndex = column.taskIds.indexOf(activeId);
                const newIndex = column.taskIds.indexOf(overId);

                if (newIndex !== -1 && oldIndex !== -1) {
                    column.taskIds.splice(oldIndex, 1);
                    column.taskIds.splice(newIndex, 0, activeId);
                }
            } else {
                // Moving to different column
                const sourceColumn = state.columns[sourceColumnId];
                const destColumn = state.columns[destColumnId];

                sourceColumn.taskIds = sourceColumn.taskIds.filter(id => id !== activeId);

                // If dropped over a task, insert at that position
                if (state.tasks[overId]) {
                    const newIndex = destColumn.taskIds.indexOf(overId);
                    if (newIndex !== -1) {
                        destColumn.taskIds.splice(newIndex, 0, activeId);
                    } else {
                        destColumn.taskIds.push(activeId);
                    }
                } else {
                    // Dropped on column, append
                    destColumn.taskIds.push(activeId);
                }

                // Update task status
                state.tasks[activeId].status = destColumnId;
            }
        },
        deleteTask: (state, action: PayloadAction<{ taskId: string }>) => {
            const { taskId } = action.payload;
            const task = state.tasks[taskId];
            if (!task) return;

            const columnId = task.status;
            const column = state.columns[columnId];

            column.taskIds = column.taskIds.filter(id => id !== taskId);
            delete state.tasks[taskId];
        },
        editTask: (state, action: PayloadAction<{ taskId: string; title: string; description?: string }>) => {
            const { taskId, title, description } = action.payload;
            const task = state.tasks[taskId];
            if (task) {
                task.title = title;
                task.description = description;
            }
        },
    },
});

export const { addTask, moveTask, deleteTask, editTask } = boardSlice.actions;
export default boardSlice.reducer;
