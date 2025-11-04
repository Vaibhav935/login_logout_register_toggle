import React, { useState } from 'react'
import Section1 from '../Section1/Section1'
import NavBar from '../Section1/NavBar'

const Login = ({setToggle,users, setIsLoggedIn}) => {
    const [showSection, setShowSection] = useState(false)
    const [loginPassword, setLoginPassword] = useState("")
    const [loginUsername, setLoginUsername] = useState("")

    const compareData = ()=>{

        const savedUser = JSON.parse(localStorage.getItem("user"));
        if(loginPassword === savedUser.password && loginUsername === savedUser.username){
            alert("LOgin Successfull!!");
            setLoginPassword("")
            setLoginUsername("")
            // setShowSection(true)
            // setToggle((prev => !prev))
            setIsLoggedIn(true)
        }else{
            alert("Incorrect Credentials, Try again");
            setLoginPassword("")
            setLoginUsername("")
        }
    }

  return (
    <div className='h-screen w-full flex items-center justify-center'>
      {/* {showSection ? (<Section1 users={users} logout={setShowSection}/>) : null} */}
      {/* {(showSection ? <Login/>)} */}
      <div className="login relative h-[500px] w-[450px] bg-gray-200 rounded-4xl flex flex-col items-center justify-center">
        <h1 className='mb-10 absolute top-25 text-3xl'>LOGIN</h1>
        <input className='inputBox' type="text" placeholder='Username' value={loginUsername} onChange={(e)=> setLoginUsername(e.target.value)} />
        <input className='inputBox' type="password" placeholder='Password' value={loginPassword} onChange={(e)=> setLoginPassword(e.target.value)} />
        <button className='px-10 py-3 mt-7 rounded-full bg-gray-900 cursor-pointer text-white font-bold' type='submit' onClick={compareData} >LOGIN</button>
        <p className='mt-7'>Do not have Account? <span><b className='cursor-pointer text-gray-900' onClick={()=> setToggle((prev => !prev))}>Register Here</b></span></p>
      </div>
    </div>
  )
}

export default Login
