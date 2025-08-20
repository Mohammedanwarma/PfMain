import { useContext, useState } from 'react';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import { useNavigate } from 'react-router-dom';
import { loginUserApi, regUserApi } from '../services/allApis';
import { toast } from 'react-toastify';
import { authContext } from '../contextApi/Context';


function Auth() {
  const [authState, setAuthState] = useState(false)
  const [userData, setUserData] = useState({ email: "", username: "", password: "" })
  const nav = useNavigate()
  const { setAuthStatus } = useContext(authContext)


  const handleRegister = async () => {
    console.log(userData)
    const { username, email, password } = userData
    if (!username || !email || !password) {
      toast.warning("Enter Valid Inputs")
    }
    else {
      const response = await regUserApi(userData)
      console.log(response)
      console.log('output', response.status)
      if (response.status === 202) {
        toast.success("Registration Completed")
        handleAuthstate()
        setUserData({
          email: "", username: "", password: ""
        })
      }
      else if (response.status === 406)
        toast.error("Something Went wrong")

    }


  }

  const handleLogin = async () => {
    console.log(userData)
    const { email, password } = userData
    if (!email || !password) {
      toast.warning("Enter Valid Inputs")
    }
    else {
      const response = await loginUserApi(userData)
      console.log(response)
      if (response.status === 201) {
        toast.success("Login Completed")
        sessionStorage.setItem("token", response.data.token)
        sessionStorage.setItem("userData", JSON.stringify({username: response.data.user,profile: response.data.profile,github: response.data.github,linkedin: response.data.linkedin}))

        setAuthStatus(true)
        nav('/')
      }
      else
        toast.error("Something Went wrong")

    }

  }
  const handleAuthstate = () => {
    setAuthState(!authState)
  }
  return (
    <>
      <div className='container-fluid d-flex justify-content-center align-items-center' style={{ minHeight: '100vh' }}>
        <div className='p-3 border border-light border-3 w-75'>
          <div className="row">
            <div className="col">
              <img className='w-75' src="https://static.vecteezy.com/system/resources/previews/019/872/884/non_2x/3d-minimal-user-login-page-user-authentication-concept-user-verification-concept-login-page-with-a-fingerprint-padlock-3d-illustration-free-png.png" alt="" />
            </div>
            <div className="col">
              <h2>
                {
                  authState
                    ?
                    <>Register</>
                    :
                    <>Login</>
                }
              </h2>
              <div className='mt-4'>
                <FloatingLabel controlId="floatingEmail" label="Email Address" className='mb-3'>
                  <Form.Control type="email" onChange={e => setUserData({ ...userData, email: e.target.value })} value={userData.email} placeholder="Password" />
                </FloatingLabel>
                {
                  authState &&
                  <FloatingLabel controlId="floatingUsername" label="Username" className='mb-3'>
                    <Form.Control type="text" onChange={e => setUserData({ ...userData, username: e.target.value })} value={userData.username} placeholder="Password" />
                  </FloatingLabel>
                }
                <FloatingLabel controlId="floatingPassword" label="Password">
                  <Form.Control type="password" onChange={e => setUserData({ ...userData, password: e.target.value })} value={userData.password} placeholder="Password" />
                </FloatingLabel>
              </div>
              <div className='d-flex justify-content-between mt-5'>
                {
                  authState
                    ?
                    <button onClick={handleRegister} className='btn btn-success'>Register</button>
                    :
                    <button className='btn btn-success' onClick={handleLogin}>Login</button>
                }
                <button className='btn btn-link' onClick={handleAuthstate}>
                  {
                    authState ?
                      <>Already a User</>
                      :
                      <>New User</>
                  }
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Auth
