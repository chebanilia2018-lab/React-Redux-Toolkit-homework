import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

export const fetchTasks = createAsyncThunk(
  'tasks/fetchTasks',
  async () => {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve([
          {
            id: 1,
            title: 'Example Task from API',
            description: 'Loaded via thunk',
            completed: false,
          },
        ])
      }, 1000)
    })
  }
)

const tasksSlice = createSlice({
  name: 'tasks',
  initialState: {
    tasks: [],
    loading: false,
  },
  reducers: {
    addTask: (state, action) => {
      state.tasks.push(action.payload)
    },

    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter(
        task => task.id !== action.payload
      )
    },

    toggleTask: (state, action) => {
      const task = state.tasks.find(t => t.id === action.payload)
      if (task) task.completed = !task.completed
    },
  },

  extraReducers: builder => {
    builder
      .addCase(fetchTasks.pending, state => {
        state.loading = true
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false
        state.tasks = action.payload
      })
      .addCase(fetchTasks.rejected, state => {
        state.loading = false
      })
  },
})

export const { addTask, deleteTask, toggleTask } =
  tasksSlice.actions

export default tasksSlice.reducer