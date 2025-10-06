import '../App.css'
import photoleft from '../assets/photo-left.png'
import storage from '../assets/storage.png'
import photoL from '../assets/photo-left.png'

function Section() {

  return (
    <>
      <section className='w-[1280px] h-[589px] mx-auto flex items-center justify-center '>
        <div className='w-[515px] h-[470px] text-white '>
          <div className='w-[100px] h-[50px] flex items-center justify-center gap-2'>
            <img src={storage} />
            <p className='text-lg'>Storage</p>
          </div>
          <h1 className='w-[500px] h-[170px] flex flex-col  justify-center text-5xl font-roboto-bold font-bold '>
            <span>Store and serve any</span>
            <span>type of digital content</span>
          </h1>
          <div className='text-sm'>
            <p className='w-[422px] h-[56px]'>An open source Object store service with unlimited scalability, for any file type.</p>
            <p className='w-[422px] h-[80px]'>With custom policies and permissions that are familiar and easy to implement.</p>
          </div>
          <button className='rounded-sm text-white w-[133px] h-[38px] bg-[#24B47E] text-sm'>Start a project</button>
        </div>
        <div className='w-[560px] h-[461px] '>
          <img src={photoL} />
        </div>
      </section>
    </>
  )
}

export default Section
