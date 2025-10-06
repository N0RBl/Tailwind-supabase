import '../App.css'
import gold from '../assets/gold.png'
import key from '../assets/key.png'
import musor from '../assets/musor.png'
import chekboks from '../assets/chekboks.png'
import svize from '../assets/svize.png'

function Section2() {
    return (
        <section className="w-[1050px] mx-auto flex items-start justify-between text-[#E0E0E0] py-8">
            <div className="w-[280px]">
                <div className="flex items-center space-x-2 mb-4">
                    <img src={musor} alt="icon1" className="w-[32px] h-[32px]" />
                    <span>×</span>
                    <img src={key} alt="icon2" className="w-[32px] h-[32px]" />
                    <span>×</span>
                    <img src={gold} alt="icon3" className="w-[32px] h-[32px]" />
                </div>
                <h3 className=" font-normal mb-2 text-lg">Interoperable</h3>
                <p className="text-sm  text-[#E0E0E0]">
                    Integrates well with the rest of Supabase ecosystem, including Auth and Postgres.
                </p>
            </div>

            <div className="w-[280px]">
                <div className="flex items-center space-x-2 mb-4">
                    <img src={svize} alt="icon1" className="w-[21px] h-[21px]" />
                </div>
                <h3 className=" font-normal mb-2 text-lg">Lightning fast</h3>
                <p className="text-sm  text-[#E0E0E0]">
                    Thin API server layer that leverages Postgres' permissions and performance.
                </p>
            </div>

            <div className="w-[280px]">
                <div className="flex items-center space-x-2 mb-4">
                    <img src={chekboks} alt="icon1" className="w-[21px] h-[21px]" />
                </div>
                <h3 className=" font-normal mb-2 text-lg">Dependable</h3>
                <p className="text-sm  text-[#E0E0E0]">
                    Enterprise level scalability and durability.
                </p>
            </div>
        </section>
    )
}

export default Section2
