import '../App.css'
import logo from '../assets/logo.png'
import gitgray from '../assets/git-gray.png'
import twiter from '../assets/twiter.png'

function Footer() {

  return (
    <>
    <footer className='max-w h-[450px] flex-col flex items-center justify-center'>
        <div className='w-[1120px] h-[210px] gap-20 flex justify-center'>
            <div className='w-[352px] h-[208px] '>
                <img src={logo}/>
                <div className='flex pt-5 gap-1.5'>
                    <img src={twiter} className=''/>
                    <img src={gitgray} className=''/>
                </div>
            </div>
            <div className='w-[160px] h-[206px]'>
                <h6 className='text-[#666666] text-[14px]'>Product</h6>
                <a href=""><p className='text-white text-[14px] pt-2'>Database</p></a>
                <a href=""><p className='text-white text-[14px]'>Authentication</p></a>
                <a href=""><p className='text-white text-[14px]'>Storage</p></a>
                <a href=""><p className='text-white text-[14px]'>Function</p></a>
                <a href=""><p className='text-white text-[14px]'>Pricing</p></a>
            </div>
            <div className='w-[160px] h-[206px]'>
                <h6 className='text-[#666666] text-[14px]'>Product</h6>
                <a href=""><p className='text-white text-[14px] pt-2'>Database</p></a>
                <a href=""><p className='text-white text-[14px]'>Authentication</p></a>
                <a href=""><p className='text-white text-[14px]'>Storage</p></a>
                <a href=""><p className='text-white text-[14px]'>Function</p></a>
                <a href=""><p className='text-white text-[14px]'>Pricing</p></a>
            </div>
            <div className='w-[160px] h-[206px]'>
                <h6 className='text-[#666666] text-[14px]'>Product</h6>
                <a href=""><p className='text-white text-[14px] pt-2'>Database</p></a>
                <a href=""><p className='text-white text-[14px]'>Authentication</p></a>
                <a href=""><p className='text-white text-[14px]'>Storage</p></a>
                <a href=""><p className='text-white text-[14px]'>Function</p></a>
                <a href=""><p className='text-white text-[14px]'>Pricing</p></a>
            </div>
            <div className='w-[160px] h-[206px]'>
                <h6 className='text-[#666666] text-[14px]'>Product</h6>
                <a href=""><p className='text-white text-[14px] pt-2'>Database</p></a>
                <a href=""><p className='text-white text-[14px]'>Authentication</p></a>
                <a href=""><p className='text-white text-[14px]'>Storage</p></a>
                <a href=""><p className='text-white text-[14px]'>Function</p></a>
                <a href=""><p className='text-white text-[14px]'>Pricing</p></a>
            </div>
        </div>
        <div className='mx-auto pt-5 border-t-1 border-[#2A2A2A] w-[1120px] h-[75px] '>
            <p className='text-[16px] text-[#666666]'>@ Supabase Inc</p>
        </div>
    </footer>
    </>
  )
}

export default Footer
