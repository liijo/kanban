import { useState } from 'react';
import { useAppDispatch } from '../store/hooks';
import { addTask, editTask } from '../store/boardSlice';
import type { TaskStatus, Task } from '../types';

interface TaskFormProps {
    columnId?: TaskStatus;
    task?: Task;
    onClose: () => void;
}

export const TaskForm = ({ columnId, task, onClose }: TaskFormProps) => {
    const dispatch = useAppDispatch();
    const [title, setTitle] = useState(task?.title || '');
    const [description, setDescription] = useState(task?.description || '');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;

        if (task) {
            dispatch(editTask({ taskId: task.id, title, description }));
        } else if (columnId) {
            dispatch(addTask({ title, description, status: columnId }));
        }

        onClose();
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
                <label htmlFor="title" className="block text-sm font-medium text-neutral-400 mb-1">
                    Title
                </label>
                <input
                    id="title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    autoFocus
                    className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="Enter task title..."
                />
            </div>
            <div>
                <label htmlFor="description" className="block text-sm font-medium text-neutral-400 mb-1">
                    Description
                </label>
                <textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors h-24 resize-none"
                    placeholder="Add a more detailed description..."
                />
            </div>
            <div className="flex justify-end gap-2 mt-2">
                <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 text-sm font-medium text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-lg transition-colors"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    disabled={!title.trim()}
                    className="px-4 py-2 text-sm font-medium bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {task ? 'Save Changes' : 'Add Task'}
                </button>
            </div>
        </form>
    );
};
