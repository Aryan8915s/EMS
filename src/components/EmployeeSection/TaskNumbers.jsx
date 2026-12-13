import React from 'react'

const TaskNumbers = ({data}) => {
  return (
    <div className='flex justify-between mt-10 gap-5 screen'>
        <div className='py-6 px-9 w-[45%] bg-blue-500 rounded-3xl'>
            <h2 className='text-3xl font-semibold'>{data.taskNumbers.newTask}</h2>
            <h3 className='text-xl font-medium'>New Tasks</h3>
        </div>
        <div className='py-6 px-9 w-[45%] bg-green-500 rounded-3xl'>
            <h2 className='text-3xl font-semibold'>{data.taskNumbers.completed}</h2>
            <h3 className='text-xl font-medium'>Completed Tasks</h3>
        </div>
        <div className='py-6 px-9 w-[45%] bg-yellow-500 rounded-3xl'>
            <h2 className='text-3xl font-semibold'>{data.taskNumbers.active}</h2>
            <h3 className='text-xl font-medium'>Active Tasks</h3>
        </div>
        <div className='py-6 px-9 w-[45%] bg-red-500 rounded-3xl'>
            <h2 className='text-3xl font-semibold'>{data.taskNumbers.failed}</h2>
            <h3 className='text-xl font-medium'>Failed Tasks</h3>
        </div>
    </div>
  )
}

export default TaskNumbers