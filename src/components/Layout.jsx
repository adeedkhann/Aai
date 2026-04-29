import MainChat from './MainChat'
import InputBox from './InputBox'
import { useSelector } from 'react-redux'
import ResponseCard from './ResponseCard'

function Layout() {

  const responded = useSelector((state)=> state.input.responded)
  return (
    <div className='flex min-h-screen w-full'>
      <div className='flex w-full flex-col'>
        <div className='flex-1 px-4 pb-10 pt-6 sm:px-6 lg:px-10'>
          {responded ? <ResponseCard/> : <MainChat/>}
        </div>
        <InputBox/>
      </div>
    </div>
  )
}

export default Layout