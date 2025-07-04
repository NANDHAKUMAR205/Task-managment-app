import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Login from "./components/Login.jsx";
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
function App() {

  return (
    <>
        <Router>
            <div className="App">
                <Routes>
                    <Route path="/login" element={<Login />} />
                </Routes>
            </div>
        </Router>
        );

    </>
  )
}

export default App
