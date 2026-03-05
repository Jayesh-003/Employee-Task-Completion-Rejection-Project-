import React from 'react'

const TaskNumber = ({data}) => {
  return (
    <div className='flex mt-10 justify-between gap-5  screen  '>
        <div className='w-[45%]  bg-red-400 rounded-xl py-6 px-9 '>
            <h2 className='text-2xl font-medium text-white'>{data.taskCounts.newTask}</h2>
            <h3 className='text-xl font-semibold text-white '>New Task</h3>
        </div>
        <div className='w-[45%]  bg-blue-400 rounded-xl py-6 px-9 '>
            <h2 className='text-2xl font-medium text-white'>{data.taskCounts.completed}</h2>
            <h3 className='text-xl font-semibold text-white '>New Task</h3>
        </div>
        <div className='w-[45%]  bg-emerald-400 rounded-xl py-6 px-9 '>
            <h2 className='text-2xl font-medium text-white'>{data.taskCounts.active}</h2>
            <h3 className='text-xl font-semibold text-white '>New Task</h3>
        </div>
        <div className='w-[45%]  bg-fuchsia-600 rounded-xl py-6 px-9 '>
            <h2 className='text-2xl font-medium text-white'>{data.taskCounts.failed}</h2>
            <h3 className='text-xl font-semibold text-white '>New Task</h3>
        </div>
    </div>
  )
}

export default TaskNumber