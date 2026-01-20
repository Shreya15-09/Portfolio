import React from 'react'
import ProfileImage from "/assets/images/webp/profile-image.webp"
const Hero = () => {
    return (
        <div>
            <div className='container max-w-295 mx-auto px-5 pt-26.75 pb-22'>
                <div className='flex flex-row flex-wrap items-center '>
                    <div className='w-7/12 '>
                        <h1 className='text-custom-4xl font-bold max-w-109.25 mb-10'>Hi, I am John,
                            Creative Technologist</h1>
                        <p className='max-w-124.25 text-base mb-9.5'>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.</p>
                        <button className='bg-light-red text-white py-3 px-5 rounded-xs cursor-pointer'>Download Resume</button>
                    </div>
                    <div className='w-5/12 flex justify-center'>
                    <img src={ProfileImage} alt="Profile"  width={243} height={243} className="max-w-60.75 max-h-60.75 w-full"/>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Hero
