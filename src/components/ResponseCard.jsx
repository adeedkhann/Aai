import { useRef, useState }  from 'react'
import { MdContentCopy ,MdCheck } from "react-icons/md";
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { useSelector } from 'react-redux';
import GemSym from '../assets/GemSym.png';
import llamaSym from '../assets/LlamaSym.png';
import QwenSym from '../assets/QwenSym.png';
function ResponseCard() {

const responseGem = useSelector((state) => state.input.responseGem)
const responseGroq = useSelector((state)=> state.input.responseGroq)
const responseHug = useSelector((state) => state.input.responseHug)
const theme = useSelector((state)=>state.input.theme)
  const AiInfo = [
    {
    name : "Llama",
    symbol : llamaSym,
    own : "Groq/Meta",
    respon :responseGroq
    },
    {
    name : "Gemini",
    symbol : GemSym,
    own : "Google",
    respon : responseGem
    },
    {
    name : "Qwen",
    symbol : QwenSym,
    own : "AliBaba",
    respon : responseHug,
    }

  ] 

function LilResponse({Ai}){

  const divRef = useRef(null)
  const [copied , setCopied] = useState(false)

  const handleCopy =async ()=>{
    if(divRef.current){
      try {
        const textToCopy = divRef.current.innerText;
        await navigator.clipboard.writeText(textToCopy)
        setCopied(true)
        setTimeout(()=>setCopied(false),2000)
      } catch (error) {
        alert("error in copy , fetch again")
        console.log(error)
      }
    }
  }
  return(
    <div className=''>
      <div className={`flex h-full flex-col rounded-3xl border ${theme ? "border-slate-800 bg-slate-900/70" : "border-slate-200 bg-white"} shadow-[0_20px_60px_-45px_rgba(15,23,42,0.8)]`}> 
        <div className='flex items-center gap-3 border-b border-slate-700/40 px-5 py-4'>
          <span className='flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900/10'>
            <img src={Ai.symbol} className='h-9 w-9' alt="" />
          </span>
          <div className={`${theme ? "text-white" : "text-slate-900"}`}>
            <div className='text-lg font-semibold'>{Ai.name}</div>
            <div className={`${theme ? "text-slate-400" : "text-slate-500"} text-xs uppercase tracking-[0.2em]`}>{Ai.own}</div>
          </div>
          <button onClick={handleCopy} className={`ml-auto flex h-9 w-9 items-center justify-center rounded-full border ${theme ? "border-slate-700/80 text-slate-200 hover:border-slate-500" : "border-slate-200 text-slate-600 hover:border-slate-400"}`}>
            {copied ? <MdCheck /> : <MdContentCopy/>}
          </button>
        </div>
        <div ref={divRef} className={`hide-scrollbar h-[420px] overflow-y-auto px-5 py-4 ${theme ? "text-slate-200" : "text-slate-700"}`}>
          <ReactMarkdown remarkPlugins={[remarkGfm]} className={`markdown ${theme ? "markdown-dark" : "markdown-light"}`}>
            {Ai.respon || ""}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  )
}






  return (
    <div className='mx-auto grid w-full max-w-6xl gap-6 md:grid-cols-3'>
      {AiInfo.map((ai , index)=>
        (<LilResponse Ai={ai} key={index}/>))}
    </div>
  )
}

export default ResponseCard