import {configureStore} from '@reduxjs/toolkit'
import taskReducer from '../features/task/taskslice.js'
export  const store=configureStore({
    reducer:{
        tasks:taskReducer
    }
})