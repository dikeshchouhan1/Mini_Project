import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { setFilter } from '../features/task/taskslice'

const Filtertask = () => {
  const filter = useSelector((state) => state.tasks.filter) 
  const dispatch = useDispatch()

  const buttonBase =
    "px-5 py-2 rounded-full font-semibold transition-all duration-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2"

  return (
    <div className="flex gap-4 justify-center mt-6">
      {/* All */}
      <button
        onClick={() => dispatch(setFilter('all'))}
        className={
          filter === 'all'
            ? `${buttonBase} bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-md scale-105`
            : `${buttonBase} bg-blue-50 text-blue-600 hover:bg-blue-100 border border-blue-200`
        }
      >
        All
      </button>

      {/* Completed */}
      <button
        onClick={() => dispatch(setFilter('completed'))}
        className={
          filter === 'completed'
            ? `${buttonBase} bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-md scale-105`
            : `${buttonBase} bg-green-50 text-green-600 hover:bg-green-100 border border-green-200`
        }
      >
        Completed
      </button>

      {/* Pending */}
      <button
        onClick={() => dispatch(setFilter('pending'))}
        className={
          filter === 'pending'
            ? `${buttonBase} bg-gradient-to-r from-pink-500 to-rose-600 text-white shadow-md scale-105`
            : `${buttonBase} bg-pink-50 text-pink-600 hover:bg-pink-100 border border-pink-200`
        }
      >
        Pending
      </button>
    </div>
  )
}

export default Filtertask
