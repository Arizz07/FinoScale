export default function Header({ onAddClick, hasAdded }) {
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-3 flex  items-center justify-between">
      <div className="flex items-center gap-3">
        <span className="text-green-500 text-xl">✓</span>
        <span className="font-bold text-gray-800 tracking-wide text-sm">
          FLEMING LABORATORIES LIMITED
        </span>
      </div>
      <button
        onClick={onAddClick}
        disabled={hasAdded}
        className="bg-purple-700 hover:bg-purple-800 disabled:opacity-50 disabled:cursor-not-allowed
          text-white text-sm font-medium px-4 py-2 rounded-md transition-colors">
        Add Latest Year Financials
      </button>
    </div>
  )
}