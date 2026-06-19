"use client";
import { FC, useState } from 'react';

type ColumnId = 'todo' | 'inProgress' | 'done';

const COLUMN_ORDER: ColumnId[] = ['todo', 'inProgress', 'done'];

const COLUMN_TITLES: Record<ColumnId, string> = {
    todo: 'To Do',
    inProgress: 'In Progress',
    done: 'Done',
};

interface Task {
    id: string;
    title: string;
    priority: 'low' | 'medium' | 'high';
    createdAt: Date;
}

interface TaskCardProps extends Task {
    columnId: ColumnId;
    onMoveTask: (taskId: string, from: ColumnId, to: ColumnId) => void;
    onDeleteTask: (taskId: string, columnId: ColumnId) => void;
}

type Board = Record<ColumnId, Task[]>;

interface KanbanColumnProps {
    id: ColumnId;
    title: string;
    tasks: Task[];
    onAddTask: (columnId: ColumnId, title: string, priority: Task['priority']) => void;
    onMoveTask: (taskId: string, from: ColumnId, to: ColumnId) => void;
    onDeleteTask: (taskId: string, columnId: ColumnId) => void;
}

const initialBoard: Board = {
    todo: [
        { id: '1', title: 'Set up project structure', priority: 'high', createdAt: new Date() },
        { id: '2', title: 'Write unit tests', priority: 'medium', createdAt: new Date() },
    ],
    inProgress: [
        { id: '3', title: 'Build login form', priority: 'high', createdAt: new Date() },
    ],
    done: [],
};

const TaskCard: FC<TaskCardProps> = ({ id, title, priority, createdAt, columnId, onMoveTask, onDeleteTask }) => {
    return <div>
        <h3>{title}</h3>
        <h4>{priority}</h4>
        <button onClick={() => onDeleteTask(id, columnId)}>Delete</button>
        <button onClick={() => onMoveTask(id, columnId, COLUMN_ORDER[0])} disabled={columnId === COLUMN_ORDER[0]}>Move to ToDo</button>
        <button onClick={() => onMoveTask(id, columnId, COLUMN_ORDER[1])} disabled={columnId === COLUMN_ORDER[1]}>Move to In Progress</button>
        <button onClick={() => onMoveTask(id, columnId, COLUMN_ORDER[2])} disabled={columnId === COLUMN_ORDER[2]}>Move to Done</button>
    </div>;
};

const KanbanColumn: FC<KanbanColumnProps> = ({ id, title, tasks, onAddTask, onMoveTask, onDeleteTask }) => {
    return <div>
        {tasks.map(task => <TaskCard key={task.id} {...task} columnId={id} onMoveTask={onMoveTask} onDeleteTask={onDeleteTask} />)}
    </div>;
};

export default function KanbanBoard() {
    const [board, setBoard] = useState<Board>(initialBoard);

    function addTask(columnId: ColumnId, title: string, priority: Task['priority']) {
        const newTask: Task = {
            id: crypto.randomUUID(),
            title,
            priority,
            createdAt: new Date(),
        };
        setBoard(prev => ({
            ...prev,
            [columnId]: [...prev[columnId], newTask],
        }));
    }

    function moveTask(taskId: string, from: ColumnId, to: ColumnId) {
        // Your implementation
    }

    function deleteTask(taskId: string, columnId: ColumnId) {
        // Your implementation
    }

    return (
        <div style={{ display: 'flex', gap: '1rem' }}>
            {COLUMN_ORDER.map(columnId => (
                <KanbanColumn
                    key={columnId}
                    id={columnId}
                    title={COLUMN_TITLES[columnId]}
                    tasks={board[columnId]}
                    onAddTask={addTask}
                    onMoveTask={moveTask}
                    onDeleteTask={deleteTask}
                />
            ))}
        </div>
    );
}
