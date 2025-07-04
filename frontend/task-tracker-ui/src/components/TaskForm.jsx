import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import taskService from '../services/task';
import employeeService from '../services/employee';

function TaskForm() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [task, setTask] = useState({
        title: '',
        description: '',
        status: 'TODO',
        dueDate: '',
        employeeId: ''
    });
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const employeesResponse = await employeeService.getAll();
                setEmployees(employeesResponse.data);

                if (id) {
                    const taskResponse = await taskService.getTaskById(id);
                    setTask(taskResponse.data);
                }

                setLoading(false);
            } catch (err) {
                console.error('Error fetching data:', err);
                setLoading(false);
            }
        };

        fetchData();
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setTask(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (id) {
                await taskService.updateTask(id, task);
            } else {
                await taskService.createTask(task);
            }
            navigate('/tasks');
        } catch (err) {
            console.error('Error saving task:', err);
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div className="container mt-4">
            <h2>{id ? 'Edit Task' : 'Create New Task'}</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Title</label>
                    <input
                        type="text"
                        className="form-control"
                        name="title"
                        value={task.title}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Description</label>
                    <textarea
                        className="form-control"
                        name="description"
                        value={task.description}
                        onChange={handleChange}
                        rows="3"
                    />
                </div>
                <div className="form-group">
                    <label>Status</label>
                    <select
                        className="form-control"
                        name="status"
                        value={task.status}
                        onChange={handleChange}
                    >
                        <option value="TODO">To Do</option>
                        <option value="IN_PROGRESS">In Progress</option>
                        <option value="DONE">Done</option>
                    </select>
                </div>
                <div className="form-group">
                    <label>Due Date</label>
                    <input
                        type="date"
                        className="form-control"
                        name="dueDate"
                        value={task.dueDate}
                        onChange={handleChange}
                    />
                </div>
                <div className="form-group">
                    <label>Assigned Employee</label>
                    <select
                        className="form-control"
                        name="employeeId"
                        value={task.employeeId}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Employee</option>
                        {employees.map(employee => (
                            <option key={employee.id} value={employee.id}>
                                {employee.name}
                            </option>
                        ))}
                    </select>
                </div>
                <button type="submit" className="btn btn-primary">
                    Save
                </button>
            </form>
        </div>
    );
}

export default TaskForm;