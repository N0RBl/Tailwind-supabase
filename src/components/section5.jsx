import '../App.css'
import section5img from '../assets/section5.png'

function Section5() {
    return (
        <section className="w-[1120px] mx-auto flex justify-between py-32 text-[#FFFFFF]">
            <div className="w-[540px]">
                <p className="text-4xl mb-4 text-[#FFFFFF]">
                    Integrates natively with Supabase Auth
                </p>
                <p className="text-lg text-[#E0E0E0] mb-6">
                    Using Postgres Row Level Security to create Object access rules.
                </p>

                <p className="text-[#666666] mb-10 leading-relaxed">
                    Storage Authorization is built around Postgres so that you can use
                    any combination of SQL, Postgres functions, and even your own
                    metadata to write policies.
                </p>

                <button className="flex items-center space-x-2 bg-[#2A2A2A] hover:bg-[#333333] text-[#FFFFFF] px-4 py-2 rounded-md text-sm transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12l-7.5 7.5M3 12h18" />
                    </svg>
                    <span>Explore documentation</span>
                </button>
            </div>

            <div className="w-[520px]">
                <div className="flex items-center justify-between bg-[#181818] py-2 rounded-t-lg border-b border-[#2A2A2A]">
                    <div className="flex space-x-2 text-[12px]">
                        <button className="text-[#FFFFFF] bg-[#2A2A2A] rounded-md w-[160px] h-[30px] hover:bg-[#333333] transition-colors">
                            Public access to a bucket
                        </button>
                        <button className="text-[#E0E0E0] w-[160px] h-[30px] hover:text-[#FFFFFF] transition-colors">
                            Public access to a folder
                        </button>
                        <button className="text-[#E0E0E0] w-[180px] h-[30px] hover:text-[#FFFFFF] transition-colors">
                            Authenticated access to a bucket
                        </button>
                    </div>
                </div>

                <div className="bg-[#181818] rounded-b-lg overflow-hidden">
                    <img src={section5img} alt="Supabase Auth example" className="w-full h-auto object-cover"/>
                </div>
            </div>
        </section>
    )
}

export default Section5
