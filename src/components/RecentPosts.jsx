import React from 'react'

const RecentPosts = () => {
  return (
    <div className='bg-light-blue py-8'>
      <div className="container max-w-295 w-full mx-auto px-5 ">
        <p className='text-custom-xl text-dark-blue mb-6'>Recent posts</p>
        <div className='grid grid-cols-2 gap-4.5'>
            <div className='bg-white w-full rounded-sm pt-6 pr-5.25 pb-7 pl-5.75'>
                <h3 className='text-custom-2xl font-bold max-w-93.5 mb-7'>Making a design system from scratch</h3>
                <div className="flex gap-10 items-center">
                    <p className='text-lg text-dark-blue'>12 Feb 2020 </p>
                    <div className='w-px h-5 bg-black'></div>
                     <p className='text-lg text-dark-blue'>Design, Pattern </p>
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default RecentPosts
