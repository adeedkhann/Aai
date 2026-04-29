import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    value : "",
    responseGem : "",
    responseGroq : "",
    responseHug:"",
    loading : false,
    responded : false,
    theme : true,
    history: [],
}

export const InputSlice = createSlice({
    name : "input",
    initialState,
    reducers:{
        setInput : (state , action) => {
            state.value = action.payload
        },
        setResponseGroq : (state , action)=>{
            state.responseGroq = action.payload
        },
        setResponseGem : (state , action) =>{
            state.responseGem = action.payload
        },
        setLoading : (state , action)=>{
            state.loading = action.payload
        },
        setResponseHug : (state , action)=>{
            state.responseHug = action.payload
        },
        setResponded : (state , action)=>{
            state.responded = action.payload
        },
        setTheme : ((state ,action)=>{
            state.theme = action.payload
        } ),
    addHistoryItem: (state, action) => {
      state.history.unshift(action.payload)
    },
    deleteHistoryItem: (state, action) => {
      state.history = state.history.filter((item) => item.id !== action.payload)
    },
    restoreHistoryItem: (state, action) => {
      const item = action.payload
      state.value = item.prompt
      state.responseGem = item.responseGem
      state.responseGroq = item.responseGroq
      state.responseHug = item.responseHug
      state.responded = true
    },

        
    }
})


export const {setInput , setLoading , setResponseGem ,setResponseGroq , setResponseHug , setResponded , setTheme ,addHistoryItem,
  deleteHistoryItem,
  restoreHistoryItem,} = InputSlice.actions
export default InputSlice.reducer



