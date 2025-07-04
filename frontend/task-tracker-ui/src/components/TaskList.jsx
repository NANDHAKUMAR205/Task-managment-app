import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import taskService from '../services/task';

function TaskList() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTasks = async () => {
            try {
                const response = await taskService.getAllTasks();
                setTasks(response.data);
                setLoading(false);
            } catch (err) {
                console.error('Error fetching tasks:', err);
                setLoading(false);
            }
        };

        fetchTasks();
    }, []);

    const handleDelete = async (id) => {
        try {
            await taskService.deleteTask(id);
            setTasks(tasks.filter(task => task.id !== id));
        } catch (err) {
            console.error('Error deleting task:', err);
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div className="container mt-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>Task List</h2>
                <Link to="/tasks/new" className="btn btn-primary">
                    Create New Task
                </Link>
            </div>
            <table className="table table-striped">
                <thead>
                <tr>
                    <th>Title</th>
                    <th>Status</th>
                    <th>Due Date</th>
                    <th>Actions</th>
                </tr>
                </thead>
                <tbody>
                {tasks.map(task => (
                    <tr key={task.id}>
                        <td>{task.title}</td>
                        <td>{task.status}</td>
                        <td>{task.dueDate}</td>
                        <td>
                            <Link to={`/tasks/${task.id}`} className="btn btn-sm btn-info mr-2">
                                Edit
                            </Link>
                            <button
                                onClick={() => handleDelete(task.id)}
                                className="btn btn-sm btn-danger"
                            >
                                Delete
                            </button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}

export default TaskList;