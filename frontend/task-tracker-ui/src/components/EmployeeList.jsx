import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import employeeService from '../services/employee';

function EmployeeList() {
    const [employees, setEmployees] = useState([]);

    useEffect(() => {
        employeeService
            .getAll()
            .then((res) => setEmployees(res.data))
            .catch(console.error);
    }, []);

    const handleDelete = (id) => {
        if (!window.confirm('Are you sure you want to delete this employee?')) return;

        employeeService
            .remove(id)
            .then(() => {
                setEmployees(employees.filter((e) => e.id !== id));
            })
            .catch(console.error);
    };

    return (
        <div className="container mt-4">
            <h2>Employee List</h2>
            <Link to="/employees/new" className="btn btn-primary mb-3">
                Add Employee
            </Link>

            <table className="table table-bordered">
                <thead>
                <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Position</th>
                    <th>Actions</th>
                </tr>
                </thead>
                <tbody>
                {employees.map((emp) => (
                    <tr key={emp.id}>
                        <td>{emp.name}</td>
                        <td>{emp.email}</td>
                        <td>{emp.position}</td>
                        <td>
                            <Link to={`/employees/edit/${emp.id}`} className="btn btn-warning btn-sm me-2">
                                Edit
                            </Link>
                            <button className="btn btn-danger btn-sm" onClick={() => handleDelete(emp.id)}>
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

export default EmployeeList;
