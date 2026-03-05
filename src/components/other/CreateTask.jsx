import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const CreateTask = () => {

   const [userData,setUserData] =  useContext(AuthContext)

  const [taskTitle, setTaskTitle] = useState('')
  const [taskDescription, setTaskDescription] = useState('')
  const [taskDate, setTaskDate] = useState('')
  const [asignTo, setAsignTo] = useState('')
  const [category, setCategory] = useState('')

  const [newTask, setNewTask] = useState({})

  const submitHandler = (e)=>{
    e.preventDefault()

    setNewTask({taskTitle , taskDescription , taskDate , category , asignTo , active:false , newTask:true ,failed:false, completed:false })

    const data = userData
    
    data.forEach(function(elem){
      if (asignTo == elem.firstName){
          elem.tasks.push(newTask)
          

      }
    })
    setUserData(data)
    console.log(data)

    setTaskTitle('')
    setCategory('')
    setAsignTo('')
    setTaskDate('')
    setTaskDescription('')

  }


  return (
    <div className=' mt-5'>
        <form onSubmit={(e)=>{
          submitHandler(e) ;
        }} className='flex pb-5 flex-wrap w-full items-start bg-[#1c1c1c] justify-between'>
          <div className='w-2/5 h-full mx-3  mt-2'>
            <div className='mb-3'>
              <h3>Task Title</h3>
              <input value={taskTitle}
              onChange={(e)=>{
                setTaskTitle(e.target.value)
              }}
              className='w-full h-7 border border-solid rounded-sm placeholder:px-2 py-2' type="text " placeholder='Make a UI design' />
            </div>
            <div className='mb-3'>
              <h3>Date</h3>
              <input
              value={taskDate}
              onChange={(e)=>{
                setTaskDate(e.target.value)
              }}
              className='w-full h-7 border border-solid rounded-sm ' type="date" />
            </div>
            <div className='mb-3'>
              <h3>Asign to </h3>
              <input
              value={asignTo}
              onChange={(e)=>{
                setAsignTo(e.target.value)
              }}
              className='w-full h-7 border border-solid rounded-sm placeholder:px-2 py-2' type="text" placeholder='Employee name'/>
            </div>
            <div>
              <h3>Category</h3>
              <input  
               value={category}
              onChange={(e)=>{
                setCategory(e.target.value)
              }}
              className='w-full h-7 border border-solid rounded-sm placeholder:px-2 py-2' type="text" placeholder='design, dev, etc' />
            </div>
          </div>

          <div className='w-1/3 h-full mx-15'>
            <div className=' mt-5'>
              <h3>Description</h3>
              <textarea 
               value={taskDescription}
              onChange={(e)=>{
                setTaskDescription(e.target.value)
              }}
              className='w-full border-white h-33 border border-solid rounded-sm' name="" id=""></textarea>
            </div>
            <button className='border-white mt-2 pt-2 w-full mb-5 pb-2 rounded-sm bg-green-400'>Create Task!!</button>
          </div>

        </form>
      </div>
  )
}

export default CreateTask