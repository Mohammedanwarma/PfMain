import { useContext, useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { addProjectApi } from '../services/allApis';
import { toast } from 'react-toastify';
import { addResponseContext } from '../contextApi/Context';

function AddProject() {
    const [show, setShow] = useState(false);
    const [project, setProject] = useState({ title: "", description: "", languages: "", gitrepo: "", demo: "", image: "" })

    const [preview, setPreview] = useState("")
    useEffect(() => {
        if (project.image) {
            setPreview(URL.createObjectURL(project.image))
        }
        else {
            setPreview("")
        }
    }, [project.image])
    const {setAddResponse}=useContext(addResponseContext)

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    const handleSave = async() => {
        const { title, description, languages, gitrepo,demo, image } = project
        if (!title || !description || !languages || !gitrepo || !demo || !image)
            toast.warning("Enter Valid Inputs")
        else{
            const response=await addProjectApi(project)
            console.log(response)
            if(response.status===200){
                toast.success("Project Added!!")
                setProject({ title: "", description: "", languages: "", gitrepo: "", demo: "", image: "" })
                setPreview("")
                setAddResponse(response)
                handleClose()
            }
            else{
                toast.error("Project Adding Failed")
            }
        }

    }
    
    return (
        <>
            <div onClick={handleShow} className="btn btn-dark">Add Project</div>
            <Modal
                show={show}
                onHide={handleClose}
                backdrop="static"
                keyboard={false}
            >
                <Modal.Header closeButton>
                    <Modal.Title>Add project Details</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <div className="row">
                        <div className="col">
                            <label htmlFor="ff">
                                <input type="file" onChange={e => setProject({ ...project, image: e.target.files[0] })} style={{ display: "none" }} id="ff" />
                                <img src={preview ? preview : "https://static.vecteezy.com/system/resources/previews/056/202/171/non_2x/add-image-or-photo-icon-vector.jpg"} className="img-fluid" />
                            </label>
                        </div>
                        <div className="col">
                            <input type="text" onChange={e => setProject({ ...project, title: e.target.value })} placeholder='Enter title' className='form-control mb-3' />
                            <input type="text" onChange={e => setProject({ ...project, description: e.target.value })} placeholder='Enter Descriptiom' className='form-control mb-3' />
                            <input type="text" onChange={e => setProject({ ...project, languages: e.target.value })} placeholder='Enter Languages Used' className='form-control mb-3' />
                            <input type="text" onChange={e => setProject({ ...project, gitrepo: e.target.value })} placeholder='Enter Git Repo URL' className='form-control mb-3' />
                            <input type="text" onChange={e => setProject({ ...project, demo: e.target.value })} placeholder='Enter Demo URL' className='form-control mb-3' />
                        </div>
                    </div>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                    <Button onClick={handleSave} variant="success">SAVE</Button>
                </Modal.Footer>
            </Modal>
        </>
    )
}

export default AddProject
