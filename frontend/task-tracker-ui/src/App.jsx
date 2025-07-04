import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import {Button, Card} from "react-bootstrap";

function App() {

  return (
    <>
        <Card>
            <Card.Body>
                <Card.Title>Testing Card</Card.Title>
                <Button variant="primary">Click Me</Button>
            </Card.Body>
        </Card>

    </>
  )
}

export default App
