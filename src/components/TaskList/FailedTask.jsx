import React from 'react'

const FailedTask = () => {
  return (
     <div className='shrink-0 h-full w-75 p-5 bg-lime-500 rounded-xl '>
            <div className='flex justify-between'>
                <h3 className='px-3 py-1 rounded bg-green-400 text-sm'>{data.category}</h3>
                <h4 className='text-sm'>{data.taskDate}</h4>
            </div>
            <h2 className='mt-5 text-2xl font-semibold '>{data.taskTitle}</h2>
            <p className='text-sm mt-2  '>{data.taskDescription}</p>
          <div className='mt-4'>
            <button className='w-full bg-red-500 rounded'>Failed</button>
          </div>
        </div>
  )
}

export default FailedTask