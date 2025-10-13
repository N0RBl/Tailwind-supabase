import '../App.css'
import gold from '../assets/gold.png'
import key from '../assets/key.png'
import musor from '../assets/musor.png'
import chekboks from '../assets/chekboks.png'
import svize from '../assets/svize.png'

function Section2() {
    return (
        <section className="w-full max-w-[1050px] mx-auto flex flex-col sm:flex-row flex-wrap items-start justify-center sm:justify-between text-[#E0E0E0] py-8 px-4 sm:px-6 md:px-0 gap-8 sm:gap-4">
            <div className="w-full sm:w-[280px] text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start space-x-2 mb-4">
                    <img src={musor} alt="icon1" className="w-[28px] sm:w-[32px] h-[28px] sm:h-[32px]" />
                    <span className="text-sm sm:text-base">×</span>
                    <img src={key} alt="icon2" className="w-[28px] sm:w-[32px] h-[28px] sm:h-[32px]" />
                    <span className="text-sm sm:text-base">×</span>
                    <img src={gold} alt="icon3" className="w-[28px] sm:w-[32px] h-[28px] sm:h-[32px]" />
                </div>
                <h3 className="font-normal mb-2 text-base sm:text-lg">Interoperable</h3>
                <p className="text-xs sm:text-sm text-[#E0E0E0]">
                    Integrates well with the rest of Supabase ecosystem, including Auth and Postgres.
                </p>
            </div>
            <div className="w-full sm:w-[280px] text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start space-x-2 mb-4">
                    <img src={svize} alt="icon1" className="w-[18px] sm:w-[21px] h-[18px] sm:h-[21px]" />
                </div>
                <h3 className="font-normal mb-2 text-base sm:text-lg">Lightning fast</h3>
                <p className="text-xs sm:text-sm text-[#E0E0E0]">
                    Thin API server layer that leverages Postgres' permissions and performance.
                </p>
            </div>
            <div className="w-full sm:w-[280px] text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start space-x-2 mb-4">
                    <img src={chekboks} alt="icon1" className="w-[18px] sm:w-[21px] h-[18px] sm:h-[21px]" />
                </div>
                <h3 className="font-normal mb-2 text-base sm:text-lg">Dependable</h3>
                <p className="text-xs sm:text-sm text-[#E0E0E0]">
                    Enterprise level scalability and durability.
                </p>
            </div>
        </section>
    )
}

export default Section2
