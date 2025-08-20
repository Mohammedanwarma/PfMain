import Card from 'react-bootstrap/Card'
import { useState } from 'react'
import Button from 'react-bootstrap/Button'
import Modal from 'react-bootstrap/Modal'
import { baseUrl } from '../services/baseUrl';


function ProjectCard({project}) {
    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    return (
        <>
            <Card style={{ width: '18rem',marginBottom:'20px' }}>
                <Card.Img onClick={handleShow} variant="top" src={`${baseUrl}image/${project.image}`} />
                <Card.Body>
                    <Card.Title>{project.title}</Card.Title>
                </Card.Body>
            </Card>
            <Modal
                show={show}
                onHide={handleClose}
                backdrop="static"
                keyboard={false}
            >
                <Modal.Header closeButton>
                    <Modal.Title>Project title</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <div className="row">
                        <div className="col">
                            <img src={`${baseUrl}image/${project.image}`} style={{ width: "100%" }} alt="" />
                        </div>
                        <div className="col">
                            <h3>{project.title}</h3>
                            <p>
                                <span className='fw-bolder'>Description : </span>
                                {project.description}
                            </p>
                            <p>
                                <span>Languages : </span>
                                {project.languages}
                            </p>
                            <div className="d-flex justify-content-between">
                                <a href={project.gitrepo}>
                                    <i className="fa-brands fa-github"></i>
                                </a>
                                <a href={project.linkedin}>
                                    <i className="fa-solid fa-link"></i>
                                </a>
                            </div>
                        </div>

                    </div>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="primary" onClick={handleClose}>
                        Close
                    </Button>
                    
                </Modal.Footer>
            </Modal>
        </>
    )
}

export default ProjectCard
