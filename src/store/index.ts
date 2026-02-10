import { configureStore } from '@reduxjs/toolkit';
import boardReducer from './boardSlice';

const loadState = () => {
    try {
        const serializedState = localStorage.getItem('kanban-board');
        if (serializedState === null) {
            return undefined;
        }
        return JSON.parse(serializedState);
    } catch (err) {
        return undefined;
    }
};

const saveState = (state: RootState) => {
    try {
        const serializedState = JSON.stringify(state);
        localStorage.setItem('kanban-board', serializedState);
    } catch {
        // ignore write errors
    }
};

const preloadedState = loadState();

export const store = configureStore({
    reducer: {
        board: boardReducer,
    },
    preloadedState: preloadedState ? { board: preloadedState.board } : undefined,
});

store.subscribe(() => {
    saveState(store.getState());
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
