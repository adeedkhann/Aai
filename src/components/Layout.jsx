import { useState } from 'react'
import MainChat from './MainChat'
import InputBox from './InputBox'
import { useSelector } from 'react-redux'
import ResponseCard from './ResponseCard'
import History from "./History"
import Navbar from './Navbar'

function Layout() {
  const responded = useSelector((state)=> state.input.responded)
  const theme = useSelector((state)=> state.input.theme)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Navbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} sidebarOpen={sidebarOpen} />
      <div className="flex flex-1">
        {sidebarOpen && (
          <div onClick={() => setSidebarOpen(false)} className={`fixed inset-0 z-30 lg:hidden ${theme ? "bg-black/40" : "bg-black/20"}`} />
        )}
        <div className={`fixed left-0 top-16 z-40 h-[calc(100vh-4rem)] w-72 transform transition-transform duration-300 lg:static lg:top-0 lg:h-auto ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
          <History onCloseSidebar={() => setSidebarOpen(false)} />
        </div>
        <div className="flex w-full flex-col">
          <div className="flex-1 px-4 pb-10 pt-6 sm:px-6 lg:px-10">
            {responded ? <ResponseCard /> : <MainChat />}
          </div>
          <InputBox />
        </div>
      </div>
    </div>
  )
}

export default Layout