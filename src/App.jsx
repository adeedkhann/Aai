import Navbar from './components/Navbar'
import Layout from './components/Layout'
import { useSelector } from 'react-redux'
function App() {
 const theme = useSelector((state)=>state.input.theme)

  return (
    <div className={`${theme ? "bg-slate-950 text-white" : "bg-slate-50 text-slate-900"} min-h-screen w-full`}>
      <div className={`${theme ? "bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.18),_transparent_55%)]" : "bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.25),_transparent_55%)]"} min-h-screen w-full`}>
        <Navbar/>
        <Layout/>
      </div>
    </div>
  )
}

export default App