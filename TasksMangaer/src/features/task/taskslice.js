import { createSlice, nanoid } from '@reduxjs/toolkit';

const taskSlice = createSlice({
  name: "tasks",   // ✅ fixed name
  initialState: {
    items: [],
    filter: 'all',  // ✅ singular for clarity
  },
  reducers: {
    addTask: {
      reducer: (state, action) => {
        state.items.push(action.payload);
      },
      prepare: (text) => {
        return {
          payload: {
            id: nanoid(),
            text,
            completed: false,
          },
        };
      },
    },

    toggleTask: (state, action) => {
      const task = state.items.find(t => t.id === action.payload);
      if (task) task.completed = !task.completed;
    },

    deleteTask: (state, action) => {   // ✅ fixed
      state.items = state.items.filter(t => t.id !== action.payload);
    },

    setFilter: (state, action) => {
      state.filter = action.payload;
    },
  },
});

export const { addTask, deleteTask, toggleTask, setFilter } = taskSlice.actions;
export default taskSlice.reducer;
