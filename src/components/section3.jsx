import '../App.css'
import preview from '../assets/preview.png'
import molni from '../assets/molni.png'
import git from '../assets/git.png'

function Section3() {
    return (
        <section className="w-full max-w-[1120px] pt-20 sm:pt-28 md:pt-40 mx-auto flex flex-col lg:flex-row justify-between py-10 sm:py-16 px-4 sm:px-6 md:px-10 text-[#FFFFFF] gap-10">
            <div className="w-full lg:w-[680px]">
                <h2 className="w-full md:w-[700px] lg:w-[1200px] text-2xl sm:text-3xl md:text-4xl mb-4 text-[#FFFFFF] leading-snug">
                    Sleek dashboard for managing your media
                </h2>
                <p className="text-base sm:text-lg text-[#E0E0E0] mb-2">
                    A complete Object Explorer so that any of your team can use.
                </p>
                <p className="text-sm sm:text-base text-[#666666] mb-6">
                    Drag and drop uploading, moving objects, and multiple object selection.
                    As easy as working on your desktop.
                </p>
                <div className="flex flex-wrap sm:flex-nowrap gap-3 sm:space-x-4 md:space-x-6 mb-6 text-xs sm:text-sm justify-center sm:justify-start">
                    <button className="px-3 py-1 bg-[#2A2A2A] text-[#FFFFFF] rounded-md">
                        File previews
                    </button>
                    <button className="text-[#E0E0E0] hover:text-[#FFFFFF]">Column view</button>
                    <button className="text-[#E0E0E0] hover:text-[#FFFFFF]">List view</button>
                    <button className="text-[#E0E0E0] hover:text-[#FFFFFF]">Multi select actions</button>
                    <button className="text-[#E0E0E0] hover:text-[#FFFFFF]">Path navigator</button>
                </div>
                <div className="w-full bg-[#181818] rounded-lg overflow-hidden">
                    <img src={preview} alt="preview" className="w-full h-auto" />
                </div>
            </div>
            <div className="w-full lg:w-[340px] h-auto">
                <h3 className="text-lg mb-2 text-[#FFFFFF] text-center lg:text-left">
                    File previews
                </h3>
                <p className="text-sm sm:text-base text-[#666666] mb-8 text-center lg:text-left">
                    Preview any media type, including video and audio.
                </p>
                <h4 className="text-xs sm:text-sm text-[#E0E0E0] mb-3 text-center lg:text-left">
                    Check out our example app
                </h4>
                <div className="bg-[#1F1F1F] p-4 sm:p-5 mb-6 rounded-md">
                    <h5 className="text-base text-[#FFFFFF] mb-2">
                        Profile management example
                    </h5>
                    <p className="text-xs sm:text-sm text-[#E0E0E0] mb-4 leading-relaxed">
                        Update a user account with public profile information,
                        including uploading a profile image.
                    </p>
                    <div className="flex items-center justify-center lg:justify-start space-x-2 text-xs sm:text-sm text-[#666666]">
                        <span>Created by:</span>
                        <img src={molni} alt="molni" className="w-[16px] h-[16px]" />
                        <span className="text-[#666666] font-medium">supabase</span>
                    </div>
                </div>
                <div className="border-t border-[#444444] pt-4">
                    <div className="flex items-center justify-center lg:justify-start mb-3">
                        <p className="text-xs text-[#666666]">nextjs-ts-user-management</p>
                        <img src={git} alt="git" className="pl-2 w-[18px] h-[18px]" />
                    </div>
                    <div className="flex justify-center lg:justify-start">
                        <button className="bg-[#1269D3] hover:bg-[#1374EF] text-[#FFFFFF] px-4 py-2 rounded-md text-sm font-medium transition-colors">
                            Deploy
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Section3
