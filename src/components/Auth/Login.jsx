import React, { useState } from 'react'

const Login = ({handleLogin}) => {


    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

  const submitHandler=(e) =>{
      e.preventDefault()
      handleLogin(email, password)
      setEmail("")
      setPassword("")
  }

  return (
    <div className='flex items-center justify-center h-screen w-screen bg-black '>
        <div className='border-2 border-red-600 rounded-xl'>
            <form 
             onSubmit={(e)=>{
                submitHandler(e)
             }}
             className='flex flex-col items-center justify-center p-20'>
                <input required
                 value={email}
                 onChange={(e)=>{
                    setEmail(e.target.value)
                 }}
                 className='border-2 border-emrerald-600 rounded-full py-4 px-5 text-xl text-white outline-none bg-transparent placeholder:text-gray-400 ' type="email"  placeholder='Email'/>
                <input required 
                value={password}
                onChange={(e)=>{
                    setPassword(e.target.value)
                }}
                className='border-2 border-emrerald-600 rounded-full py-4 px-5 mt-4 text-xl text-white outline-none bg-transparent placeholder:text-gray-400' type="password" placeholder='Password ' />
                <button className='bg-emerald-600 rounded-full py-4 px-5 text-xl mt-5 text-white outline-none placeholder:text-white' >Log in</button>
            </form >
        </div>
    </div>
  )
}

export default Login