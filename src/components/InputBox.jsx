import { useState } from 'react'
import { FaTelegramPlane } from "react-icons/fa";
import { useDispatch, useSelector } from 'react-redux';
import { 
  setInput, 
  setResponseGem as setReduxResponseGem,
  setResponseGroq as setReduxResponseGroq,
  setResponseHug as setReduxResponseHug,
  setResponded as setReduxResponded,
  setLoading as setReduxLoading ,
} from '../features/InputSlice';
import { GoogleGenAI } from "@google/genai";
import Groq from 'groq-sdk';
import { InferenceClient } from '@huggingface/inference';

import { addHistoryItem } from "../features/InputSlice"




const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEM_API_KEY , dangerouslyAllowBrowser : true });
const groq = new Groq({apiKey : import.meta.env.VITE_GROQ_API_KEY, dangerouslyAllowBrowser : true })
const hug = new InferenceClient(import.meta.env.VITE_HUG_API_KEY);


function InputBox() {
    const dispatch = useDispatch();
    const [text , setText] =useState("")
    const [loading ,setLoading] = useState(false)
    const theme = useSelector((state)=>state.input.theme)
    const fetchResponse = async ()=>{ 
      if(!text || loading) return;
        setLoading(true)
        dispatch(setReduxLoading(true))
      try {
          const formattingToolkit = `Formatting Toolkit:\n- Use markdown with ## and ### for hierarchical headings.\n- Bold key names, dates, and achievements for fast skim reading.\n- Convert long lists into bullet points.\n- Use --- to separate distinct eras.\n- Use tables to compare timelines or companies when relevant.\n- Keep the response clear and structured.`
          const prompt = `${text}\n\n${formattingToolkit}`
          const result =  ai.models.generateContent({
          model: "gemini-2.5-flash", 
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          });
              
          const hugPro = hug.chatCompletion({
          model : "Qwen/Qwen2.5-72B-Instruct",
          messages : [{role : "user" , content : prompt}],
          max_tokens :500,
          });
          const completion =  groq.chat.completions.create({
          messages : [{role : "user" , content : prompt}],
          model : "llama-3.1-8b-instant",
          })
        const [gemRes, hugRes, groqRes] = await Promise.allSettled([result, hugPro, completion]);
        if(gemRes.status === "fulfilled"){
           const responseText = gemRes.value.response ? gemRes.value.response.text() : gemRes.value.text; 
            dispatch(setReduxResponseGem(responseText));
        }else{
          console.error(gemRes.reason)
          dispatch(setReduxResponseGem("Gemini Server Are OverLoaded"))
        }
        if(hugRes.status === "fulfilled"){
          dispatch(setReduxResponseHug(hugRes.value.choices[0]?.message?.content || ""))
        }else{
          console.error(hugRes.reason)
          dispatch(setReduxResponseHug("Qwen Server Are OverLoaded"))
        }
        if(groqRes.status === "fulfilled"){
          dispatch(setReduxResponseGroq(groqRes.value.choices[0]?.message?.content || ""))
        }else{
          console.error(groqRes.reason)
          dispatch(setReduxResponseGroq("Llama Server Are OverLoaded"))
        }
        
        
        dispatch(setInput(text))
        dispatch(addHistoryItem({
  id: crypto.randomUUID(),
  prompt: text,
  responseGem: gemRes.status === "fulfilled"
    ? (gemRes.value.response ? gemRes.value.response.text() : gemRes.value.text)
    : "Gemini Server Are OverLoaded",
  responseGroq: groqRes.status === "fulfilled"
    ? (groqRes.value.choices[0]?.message?.content || "")
    : "Llama Server Are OverLoaded",
  responseHug: hugRes.status === "fulfilled"
    ? (hugRes.value.choices[0]?.message?.content || "")
    : "Qwen Server Are OverLoaded",
  createdAt: new Date().toISOString(),
}))
       
      } catch (error) {
        alert(error)
        
        dispatch(setReduxResponseGem("Error: Failed to fetch response. Check console."))
        
      }finally{
        
        setLoading(false)
        dispatch(setReduxResponded(true))
        dispatch(setReduxLoading(false))
        setText("")
      }
    }


  return (
    <div className={`w-full border-t ${theme ? "border-slate-800 bg-slate-950/80" : "border-slate-200 bg-white/90"} pb-6 pt-4 backdrop-blur`}> 
      <div className='mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 sm:px-6'>
        <div className='flex flex-wrap items-center justify-between gap-3'>
          <div className='flex flex-wrap gap-2'>
            <span className={`rounded-full border px-4 py-1 text-sm ${theme ? "border-slate-700 text-slate-300" : "border-slate-200 text-slate-600"}`}>Llama <span className='text-xs text-slate-400'>(Meta)</span></span>
            <span className={`rounded-full border px-4 py-1 text-sm ${theme ? "border-slate-700 text-slate-300" : "border-slate-200 text-slate-600"}`}>Gemini <span className='text-xs text-slate-400'>(Google)</span></span>
            <span className={`rounded-full border px-4 py-1 text-sm ${theme ? "border-slate-700 text-slate-300" : "border-slate-200 text-slate-600"}`}>Qwen <span className='text-xs text-slate-400'>(Alibaba)</span></span>
          </div>
          <div className={`${theme ? "text-slate-400" : "text-slate-500"} text-xs uppercase tracking-[0.3em]`}>Live comparison</div>
        </div>
        <div className='flex w-full flex-col gap-3 sm:flex-row'>
          <textarea
            value={text}
            onChange={(e)=>setText(e.target.value)}
            className={`min-h-[54px] w-full flex-1 resize-none rounded-2xl border px-4 py-3 text-base shadow-sm focus:outline-none focus:ring-2 ${theme ? "border-slate-700 bg-slate-900/70 text-white placeholder:text-slate-500 focus:ring-sky-500/40" : "border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:ring-sky-400/40"}`}
            rows="2"
            placeholder="Enter your prompt and see three viewpoints..."
          ></textarea>
          <button disabled={loading} onClick={fetchResponse} className={`inline-flex h-[54px] items-center justify-center gap-2 rounded-2xl px-5 text-sm font-semibold uppercase tracking-[0.2em] transition ${loading ? "cursor-not-allowed opacity-70" : "hover:-translate-y-0.5"} ${theme ? "border border-slate-700 bg-slate-900 text-slate-100 hover:border-slate-500" : "bg-sky-600 text-white hover:bg-sky-700"}`}>
            <FaTelegramPlane/>
            {loading ? "Generating" : "Generate"}
          </button>
        </div>
      </div>
    </div>
  )
}

export default InputBox