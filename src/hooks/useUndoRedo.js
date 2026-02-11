import { useState, useCallback } from 'react';

export const useUndoRedo = (initialState = { nodes: [], edges: [] }) => {
    const [history, setHistory] = useState([initialState]);
    const [currentIndex, setCurrentIndex] = useState(0);

    const addToHistory = useCallback((state) => {
        setHistory((prev) => {
            const newHistory = prev.slice(0, currentIndex + 1);
            newHistory.push(state);
            // Limit history to 50 items
            if (newHistory.length > 50) {
                newHistory.shift();
                return newHistory;
            }
            return newHistory;
        });
        setCurrentIndex((prev) => Math.min(prev + 1, 49));
    }, [currentIndex]);

    const undo = useCallback(() => {
        if (currentIndex > 0) {
            setCurrentIndex((prev) => prev - 1);
            return history[currentIndex - 1];
        }
        return null;
    }, [currentIndex, history]);

    const redo = useCallback(() => {
        if (currentIndex < history.length - 1) {
            setCurrentIndex((prev) => prev + 1);
            return history[currentIndex + 1];
        }
        return null;
    }, [currentIndex, history]);

    const canUndo = currentIndex > 0;
    const canRedo = currentIndex < history.length - 1;

    return {
        addToHistory,
        undo,
        redo,
        canUndo,
        canRedo,
        currentState: history[currentIndex],
    };
};
