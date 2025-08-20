import { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { updateProfileApi } from '../services/allApis'
import { authContext } from '../contextApi/Context';
import { baseUrl } from '../services/baseUrl';

function Profile() {
    const [profileShow, setProfileShow] = useState(false)
    const [profileData, setProfileData] = useState({
        username: "", linkedin: "", profile: "", github: ""
    })
    const nav = useNavigate()
    const { setAuthStatus } = useContext(authContext)
    const [preview, setPreview] = useState("")
    useEffect(() => {
        if (sessionStorage.getItem("userData")) {
            const userData = JSON.parse(sessionStorage.getItem("userData"))
            setProfileData({ ...userData })
        }
    }, [])
    useEffect(() => {
        if (profileData.profile.type) {
            setPreview(URL.createObjectURL(profileData.profile))
        }
        else {
            setPreview("")
        }
    }, [profileData.profile.type])


    const handleEdit = async () => {
        console.log(profileData);
        const { username, github, linkedin, profile } = profileData
        if (!username || !github || !linkedin || !profile) {
            toast.warning("Enter Valid Inputs!! ")
        }
        else {
            let header = {}
            if (profile.type) {
                header = {
                    "Content-Type": "multipart/form-data",
                    "Authorization": `Token ${sessionStorage.getItem('token')}`
                }

            }
            else {
                header = {
                    "Content-Type": "application/json",
                    "Authorization": `Token ${sessionStorage.getItem('token')}`
                }
            }
            const response = await updateProfileApi(profileData, header)
            if (response.status == 200) {
                toast.success("Profile Updated")
                nav("/")
                sessionStorage.clear()
                setAuthStatus(false)
            }
            else {
                toast.error("Updation Failed")
                console.log(response)
            }
        }
    }
    const toggleProfile = () => {
        setProfileShow(!profileShow)
    }
    return (
        <>
            <div className='container-fluid border border-2 border-info p-3'>
                <div className='d-flex justify-content-between'>
                    <h3>Profile</h3>
                    <button className='btn' onClick={toggleProfile}>
                        {
                            profileShow
                                ?
                                <i className="fa-solid fa-toggle-on fa-xl text-info"></i>
                                :
                                <i className="fa-solid fa-toggle-off fa-xl text-danger"></i>
                        }
                    </button>
                </div>
                {
                    profileShow &&
                    <div className='w-100'>
                        <div>
                            <label htmlFor="pf" className='d-flex justify-content-center'>
                                <input type="file" id="pf" style={{ display: "none" }} onChange={(e) => setProfileData({ ...profileData, profile: e.target.files[0] })} />
                                <img src={preview ? preview : (profileData.profile ? `${baseUrl}image/${profileData.profile}` : "https://cdn-icons-png.flaticon.com/512/8847/8847419.png")} alt="profile" className='w-50' />
                            </label>
                            <input defaultValue={profileData.username} onChange={e => setProfileData({ ...profileData, username: e.target.value })} className="form-control my-3" type="text" placeholder="Username" />
                            <input defaultValue={profileData.github} onChange={e => setProfileData({ ...profileData, github: e.target.value })} className="form-control mb-3" type="text" placeholder='Git Link' name="" id="" />
                            <input defaultValue={profileData.linkedin} onChange={e => setProfileData({ ...profileData, linkedin: e.target.value })} className="form-control " type="text" placeholder='Linkedn URL' name="" id="" />
                        </div>
                        <div className='my-2 d-flex justify-content-between'>
                            <button onClick={handleEdit} className='btn btn-success'>Update</button>
                            <button className='btn btn-danger'>Cancel/close</button>
                        </div>
                    </div>
                }

            </div>
        </>
    )
}

export default Profile
