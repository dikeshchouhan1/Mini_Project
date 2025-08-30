import React, { useState } from 'react'
import { useDispatch } from "react-redux"
import { addTask } from '../features/task/taskslice.js'

const AddTask = () => {
  const [task, setTask] = useState("")
  const dispatch = useDispatch()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!task.trim()) return  
    dispatch(addTask(task))   
    setTask("")               
  }

  return (
    <form 
      onSubmit={handleSubmit} 
      className="flex items-center gap-3 bg-gradient-to-r from-purple-100 via-pink-100 to-yellow-100 shadow-lg rounded-2xl p-4 border border-purple-200"
    >
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="🌟 Add something exciting..."
        className="flex-1 border-2 border-transparent bg-white/70 p-3 rounded-xl focus:outline-none focus:ring-4 focus:ring-purple-300 shadow-inner placeholder-gray-500 text-gray-700 font-medium"
      />
      <button
        type="submit"
        className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white px-6 py-2.5 rounded-xl shadow-md hover:scale-110 transition transform hover:from-indigo-500 hover:to-pink-500 font-semibold tracking-wide"
      >
        ✨ Add Task
      </button>
    </form>
  )
}

export default AddTask
