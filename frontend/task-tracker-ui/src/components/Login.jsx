import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import auth from '../services/auth.js';

function Login({ setIsLoggedIn }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isRegistering, setIsRegistering] = useState(false);
    const [confirmPassword, setConfirmPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (isRegistering && password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        try {
            if (isRegistering) {
                await auth.register(username, password);
                console.log("Successfully registered")
            }
            const data = await auth.login(username, password);

            if (data?.token) {
                localStorage.setItem('user', JSON.stringify(data));
                setIsLoggedIn(true);
                navigate('/employees');
                console.log("Successfully logged in")
            }
        } catch (err) {
            setError(isRegistering
                ? 'Registration failed. Username may be taken.'
                : 'Login failed. Check credentials.');
            console.error("Auth error:", err);
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6 col-lg-4">
                    <div className="card shadow">
                        <div className="card-body">
                            <h2 className="card-title text-center mb-4">
                                {isRegistering ? 'Register' : 'Login'}
                            </h2>

                            {error && (
                                <div className="alert alert-danger">{error}</div>
                            )}

                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label htmlFor="username" className="form-label">
                                        Username
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="username"
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label htmlFor="password" className="form-label">
                                        Password
                                    </label>
                                    <input
                                        type="password"
                                        className="form-control"
                                        id="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                        minLength="6"
                                    />
                                </div>

                                {isRegistering && (
                                    <div className="mb-3">
                                        <label htmlFor="confirmPassword" className="form-label">
                                            Confirm Password
                                        </label>
                                        <input
                                            type="password"
                                            className="form-control"
                                            id="confirmPassword"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            required
                                            minLength="6"
                                        />
                                    </div>
                                )}

                                <button type="submit" className="btn btn-primary w-100 mb-3">
                                    {isRegistering ? 'Register' : 'Login'}
                                </button>

                                <div className="text-center">
                                    <button
                                        type="button"
                                        className="btn btn-link"
                                        onClick={() => {
                                            setIsRegistering(!isRegistering);
                                            setError('');
                                        }}
                                    >
                                        {isRegistering
                                            ? 'Already have an account? Login'
                                            : 'Need an account? Register'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;