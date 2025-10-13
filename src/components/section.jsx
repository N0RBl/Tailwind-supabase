import '../App.css'
import photoleft from '../assets/photo-left.png'
import storage from '../assets/storage.png'
import photoL from '../assets/photo-left.png'

function Section() {

  return (
    <>
      <section className='w-full max-w-[1280px] mx-auto flex flex-col md:flex-row items-center justify-center px-4 sm:px-6 md:px-10 py-10 md:py-0 h-auto md:h-[589px]'>
        <div className='w-full md:w-[515px] h-auto md:h-[470px] text-white flex flex-col justify-center items-start mb-8 md:mb-0'>
          <div className='w-auto h-[50px] flex items-center justify-start gap-2 mb-4'>
            <img src={storage} className='w-[28px] sm:w-[32px]' alt="Storage Icon" />
            <p className='text-base sm:text-lg'>Storage</p>
          </div>
          <h1 className='w-full md:w-[500px] flex flex-col justify-center text-3xl sm:text-4xl md:text-5xl font-roboto-bold font-bold leading-tight mb-4'>
            <span>Store and serve any</span>
            <span>type of digital content</span>
          </h1>
          <div className='text-sm sm:text-base mb-5'>
            <p className='w-full md:w-[422px] mb-2'>
              An open source Object store service with unlimited scalability, for any file type.
            </p>
            <p className='w-full md:w-[422px]'>
              With custom policies and permissions that are familiar and easy to implement.
            </p>
          </div>
          <button className='rounded-sm text-white w-[120px] sm:w-[133px] h-[36px] sm:h-[38px] bg-[#24B47E] text-xs sm:text-sm'>
            Start a project
          </button>
        </div>
        <div className='w-full md:w-[560px] h-auto flex justify-center'>
          <img src={photoL} className='w-[90%] md:w-[560px] h-auto' alt="Storage Example" />
        </div>
      </section>
    </>
  )
}

export default Section
