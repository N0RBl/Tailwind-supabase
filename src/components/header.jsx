import '../App.css'
import logo from '../assets/logo.png'

function Header() {
  return (
    <>
      <header className='flex items-center justify-center max-w w-full h-[65px] px-4 sm:px-6 md:px-10'>
        <div className='gap-3 sm:gap-4 md:gap-5 flex items-center justify-center w-full md:w-[506px] h-[65px]'>
          <img src={logo} className='w-[100px] sm:w-[110px] md:w-[123px] h-auto' alt="Logo" />
          <a href="" className='text-xs sm:text-sm text-white hidden sm:block'>Product</a>
          <a href="" className='text-xs sm:text-sm text-white hidden sm:block'>Developers</a>
          <a href="" className='text-xs sm:text-sm text-white hidden sm:block'>Beta</a>
          <a href="" className='text-xs sm:text-sm text-white hidden sm:block'>Pricing</a>
        </div>
        <div className='hidden md:block w-[385px] h-[65px]'></div>
        <div className='flex items-center justify-center w-auto md:w-[197px] h-[65px] gap-3 sm:gap-4 md:gap-5'>
          <button className='text-[10px] sm:text-xs rounded-sm text-white w-[100px] sm:w-[115px] md:w-[128px] h-[28px] sm:h-[30px] bg-[#24B47E]'>
            Start your project
          </button>
          <button className='text-[10px] sm:text-xs text-white w-[45px] sm:w-[50px] md:w-[53px] h-[20px] sm:h-[22px] bg-none'>
            Sign in
          </button>
        </div>
      </header>
    </>
  )
}

export default Header
