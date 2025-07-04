import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Login from "./components/Login.jsx";
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import {useState} from "react";
import EmployeeForm from "./components/EmployeeForm.jsx";
import EmployeeList from "./components/EmployeeList.jsx";
import TaskList from "./components/TaskList.jsx";
import TaskForm from "./components/TaskForm.jsx";
function App() {

    const [isLoggedIn, setIsLoggedIn] = useState(false);
    return (
        <>
            <Router>
                <div className="App">
                    <Routes>
                        <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
                        <Route path="/employees" element={<EmployeeList />} />
                        <Route path="/employees/new" element={<EmployeeForm />} />
                        <Route path="/employees/edit/:id" element={<EmployeeForm />} />
                        <Route path="/tasks" element={<TaskList />} />
                        <Route path="/tasks/new" element={<TaskForm />} />
                        <Route path="/tasks/:id" element={<TaskForm />} />
                    </Routes>
                </div>
            </Router>

        </>
    )

}

export default App
