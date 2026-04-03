import { useState } from 'react'
import financialsData from './data/financialData.json'
import TopBar from './Components/TopBar'
import Sidebar from './Components/Sidebar'
import Header from './Components/Header'
import FinancialTable from './Components/FinancialTable'
import FormModal from './Components/FormModal'

export default function App() {
  const [financials, setFinancials] = useState(() => {
    const saved = localStorage.getItem('financials_2025')
    return saved ? [JSON.parse(saved), ...financialsData] : financialsData
  })
  const [showModal, setShowModal] = useState(false)
  const [showMenu,setShowMenu] = useState(false)
  const hasAdded = financials[0]?.year === '2025-03-31'

  const handleSubmit = (newEntry) => {
   if (!window.confirm('Are you sure you want to add 31 MAR 2025 financials?')) return
    localStorage.setItem('financials_2025', JSON.stringify(newEntry))
    setFinancials([newEntry, ...financialsData])
    setShowModal(false)
  }

return (
    <div className="flex flex-col min-h-screen  bg-gray-100">
      <TopBar onClick = {() => setShowMenu(!showMenu)} />  
      <div className="flex flex-1">
       {showMenu && <Sidebar /> }
        <div className="flex-1 p-6 ">
          <Header onAddClick={() => setShowModal(true)} hasAdded={hasAdded} />
          <div className="mt-4">
            <FinancialTable financials={financials} />  
          </div>
        </div>
      </div>
      {showModal && (
        <FormModal onClose={() => setShowModal(false)} onSubmit={handleSubmit} />
      )}
    </div>
  )
}