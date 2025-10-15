import React from 'react'
import Navbar from '@/components/navbar'
import Head from '@/components/head'


function Announcement() {
  return (
    <div>
        <Head/>
        <Navbar/>
        <h1 className='flex justify-center m-8 p-8 font-bold text-xl'>
            Test Announcement
        </h1>
        <div className='flex justify-center m-2 p-2'>
           <input className='file:mr-4 file:rounded-full file:border-0 file:bg-blue-500 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-gray-50 hover:file:bg-blue-700' type='file'/>
        </div>
    </div>
  )
}

export default Announcement