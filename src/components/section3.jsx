import '../App.css'
import preview from '../assets/preview.png'
import molni from '../assets/molni.png'
import git from '../assets/git.png'

function Section3() {
    return (
        <section className="w-[1120px] pt-40 mx-auto flex justify-between py-16 text-[#FFFFFF]">
            <div className="w-[680px]">
                <h2 className="w-[1200px] h-[70px] text-4xl mb-4 text-[#FFFFFF]">
                    Sleek dashboard for managing your media
                </h2>
                <p className=" text-lg text-[#E0E0E0] mb-2">
                    A complete Object Explorer so that any of your team can use.
                </p>
                <p className="h-[70px] text-[#666666] mb-6">
                    Drag and drop uploading, moving objects, and multiple object selection.
                    As easy as working on your desktop.
                </p>

                <div className="flex space-x-6 mb-6 text-sm">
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

            <div className="w-[340px] h-[70px]">
                <h3 className=" text-lg mb-2 text-[#FFFFFF]">
                    File previews
                </h3>
                <p className=" text-[#666666] mb-8">
                    Preview any media type, including video and audio.
                </p>

                <h4 className=" text-sm text-[#E0E0E0] mb-3">
                    Check out our example app
                </h4>

                <div className="bg-[#1F1F1F] p-5 mb-6 ">
                    <h5 className=" text-base text-[#FFFFFF] mb-2">
                        Profile management example
                    </h5>
                    <p className="text-sm text-[#E0E0E0] mb-4 leading-relaxed">
                        Update a user account with public profile information,
                        including uploading a profile image.
                    </p>
                    <div className="flex items-center space-x-2 text-sm text-[#666666]">
                        <span>Created by:</span>
                        <img src={molni} />
                        <span className="text-[#666666] font-medium">supabase</span>
                    </div>
                </div>

                <div className="border-t border-[#444444] pt-4">
                    <div className="flex items-center mb-3">
                        <p className="text-xs text-[#666666]">nextjs-ts-user-management</p>
                        <img src={git}  className='pl-2'/>
                    </div>
                    <button className="bg-[#1269D3] hover:bg-[#1374EF] text-[#FFFFFF] px-4 py-2 rounded-md text-sm font-medium transition-colors">
                        Deploy
                    </button>
                </div>
            </div>
        </section>
    )
}

export default Section3
