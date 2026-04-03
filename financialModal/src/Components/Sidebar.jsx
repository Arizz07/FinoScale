import { Flag, LayoutGrid, User, IndianRupee, Star, BarChart2, FileText, RefreshCw, Settings, Scale } from 'lucide-react'

const icons = [
  Flag, LayoutGrid, User, IndianRupee, Star, BarChart2, FileText, RefreshCw, Settings, Scale
]

export default function Sidebar() {
  return (
     <div className="w-12 bg-white border-r border-gray-200 flex flex-col items-center py-3 gap-1 min-h-screen">
      {icons.map((Icon, i) => (
        <div key={i}
          className={`w-9 h-9 flex items-center justify-center rounded-md cursor-pointer
            text-gray-400 hover:bg-purple-50 hover:text-purple-700 transition-colors
            ${i === 5 ? 'bg-purple-100 text-purple-700' : ''}`}>
          <Icon size={17} />
        </div>
      ))}
    </div>
  )
}