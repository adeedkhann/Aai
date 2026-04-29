import { FaRegClock } from "react-icons/fa"
import { IoSearchSharp } from "react-icons/io5"
import { useSelector } from "react-redux"
import HistoryItem from "./HistoryItem"

function History({ onCloseSidebar }) {
  const history = useSelector((state) => state.input.history)
  const theme = useSelector((state) => state.input.theme)

  return (
    <div className={`flex h-full flex-col border-r ${theme ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"}`}>
      <div className="px-5 py-6">
        <h1 className={`flex items-center gap-2 text-lg font-semibold ${theme ? "text-white" : "text-slate-900"}`}>
          <FaRegClock /> History
        </h1>
        <div className="relative mt-4">
          <span className={`absolute left-3 top-3 ${theme ? "text-slate-500" : "text-slate-400"}`}>
            <IoSearchSharp />
          </span>
          <input
            className={`w-full rounded-2xl border px-9 py-2 text-sm transition ${theme ? "border-slate-700 bg-slate-900/50 text-slate-200 placeholder:text-slate-500 focus:border-slate-600" : "border-slate-200 bg-white text-slate-700 placeholder:text-slate-400 focus:border-slate-300"} focus:outline-none focus:ring-2 focus:ring-sky-500/20`}
            type="text"
            placeholder="Search prompts..."
          />
        </div>
      </div>
      <div className={`flex-1 space-y-2 overflow-y-auto px-5 pb-5 ${theme ? "" : ""}`}>
        {history.length === 0 ? (
          <div className={`flex items-center justify-center rounded-2xl py-8 text-sm ${theme ? "text-slate-400" : "text-slate-500"}`}>
            No chat history yet
          </div>
        ) : (
          history.map((item) => (
            <HistoryItem key={item.id} item={item} onCloseSidebar={onCloseSidebar} />
          ))
        )}
      </div>
    </div>
  )
}

export default History