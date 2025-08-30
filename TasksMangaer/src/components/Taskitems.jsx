import React from 'react'
import { useDispatch } from 'react-redux'
import { deleteTask, toggleTask } from '../features/task/taskslice'
import { CheckCircle, Undo2, Trash2 } from "lucide-react"  // ✅ modern icons

const Taskitems = ({ task }) => {
  if (!task) return null

  const dispatch = useDispatch()

  return (
    <li className="flex items-center justify-between bg-gradient-to-r from-purple-50 via-pink-50 to-yellow-50 border border-purple-200 rounded-2xl p-3 shadow-md hover:shadow-lg transition-all">
      {/* Task text */}
      <span
        className={`flex-1 text-lg font-medium ${
          task.completed ? "line-through text-gray-400 italic" : "text-gray-800"
        }`}
      >
        {typeof task === "string" ? task : task.text}
      </span>

      {/* Action buttons */}
      <div className="flex gap-2">
        <button
          onClick={() => dispatch(toggleTask(task.id))}
          className={`flex items-center gap-1 px-3 py-1.5 rounded-xl font-semibold text-sm shadow transition 
            ${
              task.completed
                ? "bg-yellow-400 text-white hover:bg-yellow-500"
                : "bg-green-500 text-white hover:bg-green-600"
            }`}
        >
          {task.completed ? <Undo2 size={16} /> : <CheckCircle size={16} />}
          {task.completed ? "Undo" : "Done"}
        </button>

        <button
          onClick={() => dispatch(deleteTask(task.id))}
          className="flex items-center gap-1 px-3 py-1.5 rounded-xl font-semibold text-sm shadow bg-red-500 text-white hover:bg-red-600 transition"
        >
          <Trash2 size={16} />
          Delete
        </button>
      </div>
    </li>
  )
}

export default Taskitems
