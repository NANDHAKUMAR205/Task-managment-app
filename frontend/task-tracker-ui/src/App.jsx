import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Login from "./components/Login.jsx";
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import {useState} from "react";
function App() {

    const [isLoggedIn, setIsLoggedIn] = useState(false);
    return (
        <>
            <Router>
                <div className="App">
                    <Routes>
                        <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
                    </Routes>
                </div>
            </Router>

        </>
    )

}

export default App
