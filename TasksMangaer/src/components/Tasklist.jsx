import React from 'react'
import { useDispatch,useSelector } from 'react-redux'
import Taskitems from './Taskitems'


const Tasklist = () => {
  const { items, filter } = useSelector((state) => state.tasks)
  const filtered=filter=='completed'
  ?items.filter(task=>task.completed)
  :items;



  return (
   <ul>
    {filtered.map(task=>(
        <Taskitems key={task.id} task={task}/>
    ))

    }
   </ul>)
}

export default Tasklist
