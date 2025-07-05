import React, {useEffect} from 'react';
import { useNavigate } from 'react-router-dom';
import auth from '../services/auth';

const HomePage = () => {
    const navigate = useNavigate();
    const currentUser = auth.getCurrentUser();
    // console.log("cn: " + currentUser.username);

    useEffect(() => {
        if (!currentUser) {
            navigate('/login');
        }
    }, [currentUser, navigate]);

    const handleLogout = () => {
        auth.logout();
        navigate('/login');
    };

    if (!currentUser) {
        navigate('/login');
        return null;
    }

    const stats = [
        { title: 'Total Employees', value: 24, link: '/employees' },
        { title: 'Active Tasks', value: 15, link: '/tasks' },
        { title: 'Completed Tasks', value: 42, link: '/tasks' }
    ];

    return (
        <div className="container py-5">
            {/* Welcome Header */}
            <div className="text-center mb-5">
                <header className="d-flex justify-content-between align-items-center mb-5">
                    <div>
                        <h1 className="display-4">Welcome, {currentUser?.username || 'Admin'}!</h1>
                        <p className="lead text-muted">Manage your team and tasks efficiently</p>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="btn btn-outline-danger d-flex align-items-center"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16" className="me-2">
                            <path d="M10 12.5a.5.5 0 0 1-.5.5h-8a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5h8a.5.5 0 0 1 .5.5v2a.5.5 0 0 0 1 0v-2A1.5 1.5 0 0 0 9.5 2h-8A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h8a1.5 1.5 0 0 0 1.5-1.5v-2a.5.5 0 0 0-1 0v2z"/>
                            <path d="M15.854 8.354a.5.5 0 0 0 0-.708l-3-3a.5.5 0 0 0-.708.708L14.293 7.5H5.5a.5.5 0 0 0 0 1h8.793l-2.147 2.146a.5.5 0 0 0 .708.708l3-3z"/>
                        </svg>
                        Logout
                    </button>
                </header>
            </div>

            {/* Quick Stats Cards */}
            <div className="row g-4 mb-5">
                {stats.map((stat, index) => (
                    <div key={index} className="col-md-4">
                        <div
                            className="card h-100 shadow-sm border-0 hover-shadow transition-all cursor-pointer"
                            onClick={() => navigate(stat.link)}
                        >
                            <div className="card-body text-center">
                                <h3 className="card-title text-primary">{stat.value}</h3>
                                <p className="card-text text-muted">{stat.title}</p>
                                <button
                                    className="btn btn-sm btn-outline-primary"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        navigate(stat.link);
                                    }}
                                >
                                    View All
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Quick Actions */}
            <div className="row g-4">
                <div className="col-md-6">
                    <div className="card shadow-sm border-0">
                        <div className="card-body">
                            <h5 className="card-title d-flex align-items-center">
                                <i className="bi bi-people-fill me-2 text-primary"></i>
                                Employee Management
                            </h5>
                            <p className="card-text">Manage your team members and their details</p>
                            <div className="d-grid gap-2 d-md-flex">
                                <button
                                    className="btn btn-primary"
                                    onClick={() => navigate('/employees')}
                                >
                                    View Employees
                                </button>
                                <button
                                    className="btn btn-outline-primary"
                                    onClick={() => navigate('/employees/new')}
                                >
                                    Add New Employee
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-md-6">
                    <div className="card shadow-sm border-0">
                        <div className="card-body">
                            <h5 className="card-title d-flex align-items-center">
                                <i className="bi bi-list-task me-2 text-success"></i>
                                Task Management
                            </h5>
                            <p className="card-text">Create and track tasks for your team</p>
                            <div className="d-grid gap-2 d-md-flex">
                                <button
                                    className="btn btn-success"
                                    onClick={() => navigate('/tasks')}
                                >
                                    View Tasks
                                </button>
                                <button
                                    className="btn btn-outline-success"
                                    onClick={() => navigate('/tasks/new')}
                                >
                                    Create New Task
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomePage;