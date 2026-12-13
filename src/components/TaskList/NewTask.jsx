import React from 'react'

const NewTask = ({data}) => {
  return (
    <div className='shrink-0 h-full w-75 bg-green-400 rounded-xl p-5 '>
          
          <div className='flex items-center justify-between'>
            <h3 className='bg-red-600 text-sm px-3 py-1 rounded'>{data.category}</h3>
            <h4 className='text-sm'>{data.taskDate}</h4>
          </div>
          <h2 className='mt-5 text-2xl font-semibold' >{data.taskTitle}</h2>
          <p className='text-sm mt-2'>{data.taskDescription}</p>

          <div className='flex justify-center mt-4'>
            <button className='bg-amber-400 py-1 px-2 text-sm rounded'>Accept Task</button>
          </div>
            
        </div>
  )
}

export default NewTask