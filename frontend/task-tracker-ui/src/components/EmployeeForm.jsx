import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import employeeService from '../services/employee';

function EmployeeForm() {
    const { id } = useParams();
    const isEditing = Boolean(id);
    const navigate = useNavigate();

    const [employee, setEmployee] = useState({
        name: '',
        email: '',
        position: '',
    });

    useEffect(() => {
        if (isEditing) {
            employeeService.getById(id).then((res) => setEmployee(res.data)).catch(console.error);
        }
    }, [id]);

    const handleChange = (e) => {
        setEmployee({ ...employee, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const action = isEditing
            ? employeeService.update(id, employee)
            : employeeService.create(employee);

        action
            .then(() => navigate('/employees'))
            .catch(console.error);
    };

    return (
        <div className="container mt-4">
            <h2>{isEditing ? 'Edit Employee' : 'Add New Employee'}</h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label>Name</label>
                    <input
                        className="form-control"
                        name="name"
                        value={employee.name}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="mb-3">
                    <label>Email</label>
                    <input
                        className="form-control"
                        name="email"
                        type="email"
                        value={employee.email}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="mb-3">
                    <label>Position</label>
                    <input
                        className="form-control"
                        name="position"
                        value={employee.position}
                        onChange={handleChange}
                        required
                    />
                </div>

                <button className="btn btn-success" type="submit">
                    {isEditing ? 'Update' : 'Create'}
                </button>
            </form>
        </div>
    );
}

export default EmployeeForm;
