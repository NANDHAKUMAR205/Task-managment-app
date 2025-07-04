import React, { useEffect, useState } from 'react';
import employeeService from '../services/employee';

function EmployeeDropdown({ onSelect, selectedId }) {
    const [employees, setEmployees] = useState([]);

    useEffect(() => {
        employeeService.getAll()
            .then((res) => setEmployees(res.data))
            .catch(console.error);
    }, []);

    return (
        <select
            className="form-select"
            onChange={(e) => onSelect(e.target.value)}
            value={selectedId || ''}
        >
            <option value="">Select Employee</option>
            {employees.map((emp) => (
                <option key={emp.id} value={emp.id}>
                    {emp.name} - {emp.position}
                </option>
            ))}
        </select>
    );
}

export default EmployeeDropdown;
