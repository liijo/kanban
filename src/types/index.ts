export type TaskStatus = 'todo' | 'in-progress' | 'done';

export interface Task {
    id: string;
    title: string;
    description?: string;
    status: TaskStatus;
    createdAt: string;
}

export interface Column {
    id: TaskStatus;
    title: string;
    taskIds: string[];
}

export interface BoardState {
    columns: Record<TaskStatus, Column>;
    tasks: Record<string, Task>; // Normalized state is easier for drag & drop
    columnOrder: TaskStatus[];
}
