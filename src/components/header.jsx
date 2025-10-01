import '../App.css'
import logo from '../assets/logo.png'

function Header() {

  return (
    <>
    <header className='flex items-center justify-center max-w h-[65px] bg-black'>
        <div className='gap-5 flex items-center justify-center w-[506px] h-[65px]'>
            <img src={logo} className='w-[123px] h-[24px]'/>
            <a href="" className='text-sm text-white'>Product</a>
            <a href="" className='text-sm text-white'>Devolopers</a>
            <a href="" className='text-sm text-white'>Beta</a>
            <a href="" className='text-sm text-white'>Pricing</a>
        </div>
        <div className='w-[385px] h-[65px]'></div>
        <div className='flex items-center justify-center w-[197px] h-[65px] gap-5'>
            <button className='text-xs rounded-sm text-white w-[128px] h-[30px] bg-[#24B47E]'>Start your project</button>
            <button className='text-xs text-white w-[53px] h-[22px] bg-none'>Sign in</button>
        </div>
    </header>
    </>
  )
}

export default Header
