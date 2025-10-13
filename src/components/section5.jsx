import '../App.css'
import section5img from '../assets/section5.png'

function Section5() {
    return (
        <section className="w-full max-w-[1120px] mx-auto flex flex-col lg:flex-row justify-between py-16 sm:py-24 lg:py-32 text-[#FFFFFF] px-4 sm:px-6 lg:px-0">
            <div className="w-full lg:w-[540px] mb-10 lg:mb-0 text-center lg:text-left">
                <p className="text-2xl sm:text-3xl lg:text-4xl mb-4 text-[#FFFFFF] leading-snug">
                    Integrates natively with Supabase Auth
                </p>
                <p className="text-base sm:text-lg text-[#E0E0E0] mb-6">
                    Using Postgres Row Level Security to create Object access rules.
                </p>
                <p className="text-[#666666] mb-10 leading-relaxed text-sm sm:text-base">
                    Storage Authorization is built around Postgres so that you can use
                    any combination of SQL, Postgres functions, and even your own
                    metadata to write policies.
                </p>
                <button className="flex items-center justify-center lg:justify-start space-x-2 bg-[#2A2A2A] hover:bg-[#333333] text-[#FFFFFF] px-4 py-2 rounded-md text-sm sm:text-base transition-colors mx-auto lg:mx-0">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 sm:w-5 sm:h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12l-7.5 7.5M3 12h18" />
                    </svg>
                    <span>Explore documentation</span>
                </button>
            </div>

            <div className="w-full lg:w-[520px]">
                <div className="flex flex-wrap justify-center lg:justify-between bg-[#181818] py-3 rounded-t-lg border-b border-[#2A2A2A] gap-2">
                    <button className="text-[#FFFFFF] bg-[#2A2A2A] rounded-md w-[140px] sm:w-[160px] h-[30px] hover:bg-[#333333] transition-colors text-[11px] sm:text-[12px]">
                        Public access to a bucket
                    </button>
                    <button className="text-[#E0E0E0] w-[140px] sm:w-[160px] h-[30px] hover:text-[#FFFFFF] transition-colors text-[11px] sm:text-[12px]">
                        Public access to a folder
                    </button>
                    <button className="text-[#E0E0E0] w-[160px] sm:w-[180px] h-[30px] hover:text-[#FFFFFF] transition-colors text-[11px] sm:text-[12px]">
                        Authenticated access to a bucket
                    </button>
                </div>

                <div className="bg-[#181818] rounded-b-lg overflow-hidden mt-3 sm:mt-4 lg:mt-0">
                    <img
                        src={section5img}
                        alt="Supabase Auth example"
                        className="w-full h-auto object-cover rounded-b-lg"
                    />
                </div>
            </div>
        </section>
    )
}

export default Section5
