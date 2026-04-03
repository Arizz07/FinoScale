import {Menu } from 'lucide-react'
import React from 'react'

export default function TopBar({onClick}) {
  return (
    <div className="bg-purple-900 h-12 w-full flex items-center px-4 gap-3 sticky top-0 z-50">
      <Menu className="text-white text-xl cursor-pointer" onClick={onClick}/>
      <div className="flex items-center gap-2 px-4">
        <div className=" w-7 h-6  flex items-center justify-center">
          <img className='rounded-md' src="./FinoScale.png" alt="FinoScale_Logo_Illustration" />
        </div>
        <span className="text-white font-semibold text-base tracking-wide">finoscale</span>
      </div>
    </div>
  )
}