import React from 'react'

const AcceptTask = ({data}) => {
  return (
      <div className='shrink-0 h-full w-75 p-5 bg-pink-400 rounded-xl '>
            <div className='flex justify-between'>
                <h3 className='px-3 py-1 rounded bg-green-400 text-sm'>{data.category}</h3>
                <h4 className='text-sm'>{data.taskDate}</h4>
            </div>
            <h2 className='mt-5 text-2xl font-semibold '>{data.taskTitle}</h2>
            <p className='text-sm mt-2  '>{data.taskDescription}</p>
          <div className='flex justify-between mt-4'>
            <button className='bg-green-400 py-1 px-2 text-sm rounded-xl shadow-green-400'>Mark as completed</button>
            <button className='bg-red-500 py-1 px-2 text-sm rounded-xl shadow-red-500'>Mark as failed</button>
          </div>
        </div>
  )
}

export default AcceptTask