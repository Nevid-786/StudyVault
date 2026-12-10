import { createSlice } from '@reduxjs/toolkit'

const filesSlice = createSlice({
  name: 'files',
  initialState: {
    dProgress:[],
    uProgress:[],
    manifest:null,
  },

  reducers: {
    fileAdded: (state, action) => {
    
    },
    fileUpdated: (state, action) => {
      const file = state.find((item) => item.id === action.payload.id)
      if (file) {
        file.name = action.payload.name
      }
    },
    fileDeleted: (state, action) =>
      state.filter((file) => file.id !== action.payload),
    filesCleared: () => [],
  },
})

export const {
  fileAdded,
  fileUpdated,
  fileDeleted,
  filesCleared
} = filesSlice.actions

export default filesSlice.reducer
