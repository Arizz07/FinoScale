import { useState } from 'react'

const EMPTY = {
  tangible_assets: '',
  intangible_assets: '',
  tangible_assets_capital_work_in_progress: '',
  intangible_assets_under_development: '',
  noncurrent_investments: '',
  deferred_tax_assets_net: '',
  long_term_loans_and_advances: '',
  other_noncurrent_assets: '',
  current_investments: '',
  inventories: '',
  trade_receivables: '',
  cash_and_bank_balances: '',
  short_term_loans_and_advances: '',
  other_current_assets: '',
}

const SECTIONS = [
  {
    title: 'Net Fixed Assets',
    fields: [
      { key: 'tangible_assets',  label: 'Tangible Assets (₹)' },
      { key: 'intangible_assets', label: 'Intangible Assets (₹)' },
    ]
  },
  {
    title: 'Capital Work In Progress',
    fields: [
      { key: 'tangible_assets_capital_work_in_progress', label: 'Tangible Assets CWIP (₹)' },
      { key: 'intangible_assets_under_development',      label: 'Intangible Assets Under Development (₹)' },
    ]
  },
  {
    title: 'Other Non-current Assets',
    fields: [
      { key: 'noncurrent_investments',      label: 'Non Current Investments (₹)' },
      { key: 'deferred_tax_assets_net',     label: 'Net Deferred Tax Assets (₹)' },
      { key: 'long_term_loans_and_advances', label: 'Long Term Loans and Advances (₹)' },
      { key: 'other_noncurrent_assets',     label: 'Other Non Current Assets (₹)' },
    ]
  },
  {
    title: 'Current Assets',
    fields: [
      { key: 'current_investments',         label: 'Current Investments (₹)' },
      { key: 'inventories',                 label: 'Inventories (₹)' },
      { key: 'trade_receivables',           label: 'Trade Receivables (₹)' },
      { key: 'cash_and_bank_balances',      label: 'Cash And Bank Balances (₹)' },
      { key: 'short_term_loans_and_advances', label: 'Short Term Loans And Advances (₹)' },
      { key: 'other_current_assets',        label: 'Other Current Assets (₹)' },
    ]
  },
]

export default function FormModal({ onClose, onSubmit }) {
  const [form, setForm] = useState(EMPTY)

  const handleChange = (key, val) => {
    setForm(prev => ({ ...prev, [key]: val }))
  }

  const handleSubmit = () => {
    // convert all to numbers
    const assets = Object.fromEntries(
      Object.entries(form).map(([k, v]) => [k, parseFloat(v) || 0])
    )

    // compute subtotals
    const net_fixed_assets = assets.tangible_assets + assets.intangible_assets
    const capital_wip = assets.tangible_assets_capital_work_in_progress + assets.intangible_assets_under_development
    const total_other_non_current_assets = assets.noncurrent_investments + assets.deferred_tax_assets_net + assets.long_term_loans_and_advances + assets.other_noncurrent_assets
    const total_current_assets = assets.current_investments + assets.inventories + assets.trade_receivables + assets.cash_and_bank_balances + assets.short_term_loans_and_advances + assets.other_current_assets
    const given_assets_total = net_fixed_assets + capital_wip + total_other_non_current_assets + total_current_assets

    const newEntry = {
      year: '2025-03-31',
      nature: 'STANDALONE',
      bs: {
        assets: { ...assets, given_assets_total },
        subTotals: {
          net_fixed_assets,
          capital_wip,
          total_other_non_current_assets,
          total_current_assets,
        }
      }
    }

    onSubmit(newEntry)
  }

  return (
    <div
      className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col">

        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-gray-900 text-base">Add Latest Year Financials</h2>
            <p className="text-xs text-gray-400 mt-0.5">Financial Year ending 31 March 2025</p>
          </div>
          <button onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-xl font-light">✕</button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto px-6 py-4 flex-1 space-y-6">
          {SECTIONS.map(({ title, fields }) => (
            <div key={title}>
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">
                {title}
              </p>
              <div className="grid grid-cols-2 gap-3">
                {fields.map(({ key, label }) => (
                  <div key={key}>
                    <label className="text-xs font-medium text-gray-500 block mb-1">
                      {label}
                    </label>
                    <input
                      type="number"
                      min="0"
                      placeholder="0"
                      value={form[key]}
                      onChange={(e) => handleChange(key, e.target.value)}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm
                        bg-gray-50 focus:outline-none focus:ring-2 focus:ring-purple-400
                        focus:bg-white transition-all"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200 flex justify-end gap-3">
          <button onClick={onClose}
            className="px-4 py-2 rounded-lg border border-gray-200 text-sm text-gray-600
              hover:bg-gray-50 transition-colors">
            Cancel
          </button>
          <button onClick={handleSubmit}
            className="px-5 py-2 rounded-lg bg-purple-700 hover:bg-purple-800 text-white
              text-sm font-semibold transition-colors">
            Add Year
          </button>
        </div>

      </div>
    </div>
  )
}