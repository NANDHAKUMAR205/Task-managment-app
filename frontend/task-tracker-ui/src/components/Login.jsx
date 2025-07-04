import React, { useState } from 'react';
import auth from '../services/auth.jsx';
import { useNavigate } from 'react-router-dom';

function Login({ setIsLoggedIn }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isRegistering, setIsRegistering] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            console.log("1")
            if (isRegistering) {
                console.log("2")
                await auth.register(username, password);
                console.log("3")
            }
            console.log("4")
            const data = await auth.login(username, password);
            console.log("5")
            if (data && data.token) {
                console.log("6")
                if (typeof setIsLoggedIn === 'function') {
                    setIsLoggedIn(true);
                    console.log("7");
                } else {
                    console.warn("setIsLoggedIn is not a function");
                }

                try {
                    navigate('/');
                    console.log("8");
                } catch (navErr) {
                    console.error("Navigation failed:", navErr);
                }
            }
            console.log("Successfully Logged in")
        } catch (err) {
            setError(isRegistering ? 'Registration failed' : 'Login failed');
            console.log("Error in login")
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card">
                        <div className="card-body">
                            <h2 className="card-title text-center">Login</h2>
                            {error && <div className="alert alert-danger">{error}</div>}
                            <form onSubmit={handleSubmit}>
                                <div className="form-group">
                                    <label>Username</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Password</label>
                                    <input
                                        type="password"
                                        className="form-control"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                </div>
                                <button type="submit" className="btn btn-primary btn-block">
                                    Login
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
                <button
                    type="button"
                    className="btn btn-link"
                    onClick={() => setIsRegistering(!isRegistering)}>
                    {isRegistering ? 'Already have an account? Login' : 'Need an account? Register'}
                </button>
            </div>
        </div>
    );
}

export default Login;