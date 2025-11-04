import React, { useState } from 'react'

const Register = ({setToggle}) => {

    const [signupUsername, setUsername] = useState("")
    const [signupEmail, setEmail] = useState("")
    const [signupPassword, setPassword] = useState("")

    const saveData = ()=>{
        localStorage.setItem("user", JSON.stringify({
        username: signupUsername,
        email: signupEmail,
        password: signupPassword
    }));
    }

    const saveAndLogin = ()=>{
      saveData();
      alert("User registered, You can now login!!")
      setToggle((prev)=> !prev);
    }

  return (
    <div className='h-screen w-full flex items-center justify-center'>
      <div className="login relative h-[570px] w-[450px] bg-gray-200 rounded-4xl flex flex-col items-center justify-center">
        <h1 className='mb-10 absolute top-10 text-3xl'>REGISTER</h1>
        <input className='inputBox' id='signupUsername' type="text" placeholder='Username' onChange={(e)=> setUsername(e.target.value)} />
        <input className='inputBox' id='signupEmail' type="email" placeholder='E - Mail' onChange={(e)=> setEmail(e.target.value)}/>
        <input className='inputBox' id='signupPassword' type="password" placeholder='Password' onChange={(e)=> setPassword(e.target.value)} />
        <input className='inputBox' type="password" placeholder='Confirm Password' />
        <button className='px-10 py-3 mt-7 rounded-full bg-gray-900 cursor-pointer text-white font-bold' type='submit' onClick={saveAndLogin}>REGISTER</button>
        <p className='mt-7'>Already have an Account? <span><b className='cursor-pointer text-gray-900' onClick={()=> setToggle((prev)=> !prev)}>Login here</b></span></p>
      </div>
    </div>
  )
}

export default Register
