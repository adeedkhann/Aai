import { MdDelete } from "react-icons/md"
import { useDispatch, useSelector } from "react-redux"
import { deleteHistoryItem, restoreHistoryItem } from "../features/InputSlice"

export default function HistoryItem({ item, onCloseSidebar }) {
  const dispatch = useDispatch()
  const theme = useSelector((state) => state.input.theme)

  const handleClick = () => {
    dispatch(restoreHistoryItem(item))
    onCloseSidebar?.()
  }

  return (
    <button
      onClick={handleClick}
      className={`w-full rounded-2xl border px-4 py-3 text-left transition ${theme ? "border-slate-700/60 bg-slate-900/40 text-slate-200 hover:border-slate-600 hover:bg-slate-800/60" : "border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50"}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="line-clamp-2 text-sm font-medium leading-snug">
          {item.prompt}
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation()
            dispatch(deleteHistoryItem(item.id))
          }}
          className={`flex-shrink-0 text-lg ${theme ? "text-slate-500 hover:text-red-400" : "text-slate-400 hover:text-red-500"} transition`}
        >
          <MdDelete />
        </button>
      </div>
      <div className={`mt-2 text-xs ${theme ? "text-slate-500" : "text-slate-400"}`}>
        {new Date(item.createdAt).toLocaleString()}
      </div>
    </button>
  )
}