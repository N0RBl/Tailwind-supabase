import '../App.css'
import section4img from '../assets/section4.png'
import krest from '../assets/krest.png'
import wifi from '../assets/wifi.png'

function Section4() {
    return (
        <section className="w-full max-w-[1120px] mx-auto flex flex-col lg:flex-row justify-between items-center lg:items-start py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-10 text-[#FFFFFF] gap-12">
            <div className="w-full lg:w-[540px] text-center lg:text-left">
                <p className="text-2xl sm:text-3xl md:text-4xl mb-4 font-semibold">
                    Simple and convenient APIs
                </p>
                <p className="text-base sm:text-lg text-[#E0E0E0] mb-2">
                    Built from the ground-up for interoperable authentication.
                </p>
                <p className="text-sm sm:text-base text-[#666666] mb-10 leading-relaxed">
                    Fast and easy to implement using our powerful library clients.
                    Asset optimization and image transformation coming soon!
                </p>
                <div className="flex flex-col sm:flex-row sm:justify-center lg:justify-start sm:space-x-10 gap-10 sm:gap-0">
                    <div className="flex flex-col items-center sm:items-start">
                        <img src={wifi} alt="wifi" className="pb-2 w-[32px] sm:w-[36px]" />
                        <p className="text-base sm:text-lg mb-3">CDN integration</p>
                        <p className="text-[#666666] text-sm mb-3 max-w-[220px]">
                            Serve from the edge to reduce latency.
                        </p>
                        <span className="text-xs bg-[#3182ce3f] text-[#4299E1] py-1 px-3 rounded-full">
                            Coming soon
                        </span>
                    </div>
                    <div className="flex flex-col items-center sm:items-start">
                        <img src={krest} alt="krest" className="pb-2 w-[32px] sm:w-[36px]" />
                        <p className="text-base sm:text-lg mb-3">
                            Auto transformation & optimisation
                        </p>
                        <p className="text-[#666666] text-sm mb-3 max-w-[240px]">
                            Resize and compress your media before you serve it.
                        </p>
                        <span className="text-xs bg-[#3182ce3f] text-[#4299E1] py-1 px-3 rounded-full">
                            Coming soon
                        </span>
                    </div>
                </div>
            </div>
            <div className="w-full lg:w-[520px]">
                <div className="flex flex-wrap sm:flex-nowrap items-center justify-center sm:justify-between bg-[#181818] px-2 sm:px-4 py-2 rounded-t-lg border-b border-[#2A2A2A] text-[11px] sm:text-[12px]">
                    <div className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4">
                        <button className="text-[#FFFFFF] bg-[#2A2A2A] w-[95px] h-[30px] rounded-md hover:bg-[#333333] transition-colors">
                            Upload a file
                        </button>
                        <button className="text-[#E0E0E0] hover:text-[#FFFFFF] transition-colors">Download a file</button>
                        <button className="text-[#E0E0E0] hover:text-[#FFFFFF] transition-colors">List files</button>
                        <button className="text-[#E0E0E0] hover:text-[#FFFFFF] transition-colors">Move and rename files</button>
                        <button className="text-[#E0E0E0] hover:text-[#FFFFFF] transition-colors">Delete files</button>
                    </div>
                </div>
                <div className="bg-[#181818] rounded-b-lg overflow-hidden mt-2 sm:mt-0">
                    <img src={section4img} alt="API preview" className="w-full h-auto object-cover" />
                </div>
            </div>
        </section>
    )
}

export default Section4
