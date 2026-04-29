
import { FaMoon , FaRegSun ,FaGithub } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";
import { MdClose } from "react-icons/md";
import trinity from '../assets/trinity.png'
import { useDispatch, useSelector  } from 'react-redux';
import { setTheme as reduxTheme} from '../features/InputSlice';

function Navbar({ onToggleSidebar, sidebarOpen }) {
  const theme = useSelector((state)=> state.input.theme)
  const dispatch = useDispatch();
  const handleTheme = ()=>{
    dispatch(reduxTheme(!theme))
  }
  return (
      <nav className={`w-full border-b ${theme ? "border-slate-800/80" : "border-slate-200"} backdrop-blur`}> 
        <div className='mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6'>
          <div className='flex items-center gap-3'>
            <button onClick={onToggleSidebar} className={`lg:hidden flex h-10 w-10 items-center justify-center rounded-full border ${theme ? "border-slate-700/70 text-slate-200 hover:border-slate-500" : "border-slate-200 text-slate-600 hover:border-slate-400"}`}>
              {sidebarOpen ? <MdClose/> : <GiHamburgerMenu/>}
            </button>
            <span className='inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-400/40 bg-slate-900/10'>
              <img className='h-9 w-9' src={trinity} alt='Trinity logo'/>
            </span>
            <div className='leading-tight'>
              <div className='text-2xl font-semibold tracking-tight text-sky-400'>Trinity</div>
              <div className={`${theme ? "text-slate-400" : "text-slate-500"} text-xs uppercase tracking-[0.2em]`}>Multi-model console</div>
            </div>
          </div>
          <div className='flex items-center gap-3'>
            <button onClick={handleTheme} className={`flex h-10 w-10 items-center justify-center rounded-full border ${theme ? "border-slate-700/70 text-slate-200 hover:border-slate-500" : "border-slate-200 text-slate-600 hover:border-slate-400"}`}>
              {theme ? <FaMoon/> : <FaRegSun/>}
            </button>
            <a className={`flex h-10 w-10 items-center justify-center rounded-full border ${theme ? "border-slate-700/70 text-slate-200 hover:border-slate-500" : "border-slate-200 text-slate-600 hover:border-slate-400"}`} href="https://github.com/adeedkhann" target="_blank" rel="noreferrer">
              <FaGithub/>
            </a>
          </div>
        </div>
      </nav>
  )
}

export default Navbar