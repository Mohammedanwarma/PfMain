import { Container, Navbar, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';   // only if you’re using React Router
import { authContext } from '../contextApi/Context';
import { useContext } from 'react';

function Header() {
    const {setAuthStatus}=useContext(authContext)
    const nav=useNavigate()
    const handleLogout=()=>{
        sessionStorage.clear()
        nav('/')
        setAuthStatus(false)
    }
    return (
        <Navbar bg="warning" variant="dark">
            <Container className="d-flex justify-content-between">
                <Navbar.Brand href="/">
                    <i className="fa-solid fa-diagram-project me-2" />
                    projectfare
                </Navbar.Brand>
                <button className="btn btn-primary" onClick={handleLogout}>
                    LogOut
                </button>

            </Container>
        </Navbar>
    );
}

export default Header;
