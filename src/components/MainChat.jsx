import { useSelector } from 'react-redux'
function MainChat() {
  const loading = useSelector((state) => state.input.loading)
  const theme = useSelector((state) => state.input.theme)
  return (
    <div className='mx-auto flex w-full max-w-6xl flex-col items-center justify-center text-center'>
      <div className={`${theme ? "text-white" : "text-slate-900"} w-full rounded-3xl border ${theme ? "border-slate-800/70 bg-slate-900/50" : "border-slate-200 bg-white/70"} px-6 py-12 shadow-[0_20px_70px_-50px_rgba(15,23,42,0.8)] sm:px-10 md:py-16`}> 
        <div className='mx-auto max-w-2xl'>
          <div className={`${theme ? "text-slate-400" : "text-slate-500"} text-xs uppercase tracking-[0.4em]`}>Trinity Console</div>
          <h1 className='mt-4 text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl'>
            {loading ? "Analysing your prompt..." : "Compare three LLMs in one prompt"}
          </h1>
          <p className={`${theme ? "text-slate-300" : "text-slate-600"} mt-4 text-base leading-relaxed sm:text-lg`}>
            Enter a prompt and receive responses from Llama, Gemini, and Qwen instantly. Evaluate tone, reasoning, and accuracy without switching tabs.
          </p>
        </div>
        <div className='mt-10 grid gap-4 sm:grid-cols-3'>
          {[
            { name: "Llama", org: "Meta", accent: "from-amber-500/30" },
            { name: "Gemini", org: "Google", accent: "from-sky-500/30" },
            { name: "Qwen", org: "Alibaba", accent: "from-emerald-500/30" },
          ].map((model) => (
            <div key={model.name} className={`${theme ? "bg-slate-900/70" : "bg-slate-100"} rounded-2xl border ${theme ? "border-slate-800" : "border-slate-200"} px-6 py-5 text-left`}> 
              <div className={`h-1 w-16 rounded-full bg-gradient-to-r ${model.accent} to-transparent`}/>
              <div className='mt-4 text-xl font-semibold'>{model.name}</div>
              <div className={`${theme ? "text-slate-400" : "text-slate-500"} text-sm`}>{model.org}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default MainChat