import { FileText } from 'lucide-react'
import financialData from '../data/financialData.json'

const fmtNum = (v) =>
  (v === null || v === undefined)
    ? '0.00'
    : Number(v).toLocaleString('en-IN', { minimumFractionDigits: 2 })

const fmtYear = (y) => `31 MAR ${new Date(y).getFullYear()}`

const getA = (entry, key) => entry.bs.assets[key] ?? 0
const getSub = (entry, key) => entry.bs.subTotals[key] ?? 0

export default function FinancialsTable({ financials = financialData }) {
  return (
    <div className="overflow-x-auto bg-white border border-gray-200 rounded-lg shadow-sm">
      <table className="text-sm border-collapse w-full">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-left px-4 py-3 font-semibold text-gray-700 bg-white sticky left-0 z-20 min-w-40 shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]">
              Particulars
            </th>
            {financials.map((d) => (
              <th key={d.year}
                className="text-right px-4 py-3 text-xs font-bold text-rose-400 whitespace-nowrap bg-white min-w-32.5">
                <div className="flex items-center justify-end gap-1">
                  <FileText className="text-rose-300" size={13} />
                  {fmtYear(d.year)}
                </div>
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          <SectionRow label="Assets" span={financials.length + 1} />

          <SectionRow label="Net Fixed Assets" span={financials.length + 1} bold />
          <DataRow label="Tangible Assets"   financials={financials} accessor={(d) => getA(d, 'tangible_assets')} />
          <DataRow label="Intangible Assets" financials={financials} accessor={(d) => getA(d, 'intangible_assets')} />
          <SubtotalRow label="Total Net Fixed Assets" financials={financials} accessor={(d) => getSub(d, 'net_fixed_assets')} />

          <SectionRow label="Capital Work In Progress" span={financials.length + 1} bold numbers financials={financials} accessor={(d) => getSub(d, 'capital_wip')} />

          <SectionRow label="Other Non-current Assets" span={financials.length + 1} bold />
          <DataRow label="Non Current Investments"      financials={financials} accessor={(d) => getA(d, 'noncurrent_investments')} />
          <DataRow label="Net Deferred Tax Assets"      financials={financials} accessor={(d) => getA(d, 'deferred_tax_assets_net')} />
          <DataRow label="Long Term Loans and Advances" financials={financials} accessor={(d) => getA(d, 'long_term_loans_and_advances')} />
          <DataRow label="Other Non Current Assets"     financials={financials} accessor={(d) => getA(d, 'other_noncurrent_assets')} />
          <SubtotalRow label="Total Other Non Current Assets" financials={financials} accessor={(d) => getSub(d, 'total_other_non_current_assets')} />

          <SectionRow label="Current Assets" span={financials.length + 1} bold />
          <DataRow label="Current Investments"           financials={financials} accessor={(d) => getA(d, 'current_investments')} />
          <DataRow label="Inventories"                   financials={financials} accessor={(d) => getA(d, 'inventories')} />
          <DataRow label="Trade Receivables"             financials={financials} accessor={(d) => getA(d, 'trade_receivables')} />
          <DataRow label="Cash And Bank Balances"        financials={financials} accessor={(d) => getA(d, 'cash_and_bank_balances')} />
          <DataRow label="Short Term Loans And Advances" financials={financials} accessor={(d) => getA(d, 'short_term_loans_and_advances')} />
          <DataRow label="Other Current Assets"          financials={financials} accessor={(d) => getA(d, 'other_current_assets')} />
          <SubtotalRow label="Total Current Assets" financials={financials} accessor={(d) => getSub(d, 'total_current_assets')} />

          <TotalRow label="Total Assets" financials={financials} accessor={(d) => getA(d, 'given_assets_total')} />
        </tbody>
      </table>
    </div>
  )
}

function SectionRow({ label, span, bold, numbers, financials, accessor }) {
  return (
    <tr className="border-b border-gray-100">
      <td className={`px-4 py-2 bg-white sticky left-0 z-10 shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]
        ${bold ? 'font-bold text-gray-800' : 'font-medium text-gray-700'}`}>
        {label}
      </td>
      {numbers && financials
        ? financials.map((d) => (
            <td key={d.year} className="px-4 py-2 text-right text-sm font-bold text-gray-800 whitespace-nowrap">
              {fmtNum(accessor(d))}
            </td>
          ))
        : <td colSpan={span - 1} />
      }
    </tr>
  )
}

function DataRow({ label, financials, accessor }) {
  return (
    <tr className="border-b border-gray-100 hover:bg-gray-50">
      <td className="px-4 py-2 text-gray-600 font-normal bg-white sticky left-0 z-10 shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]">
        {label}
      </td>
      {financials.map((d) => (
        <td key={d.year} className="px-4 py-2 text-right text-gray-700 font-normal whitespace-nowrap">
          {fmtNum(accessor(d))}
        </td>
      ))}
    </tr>
  )
}

function SubtotalRow({ label, financials, accessor }) {
  return (
    <tr className="border-b border-gray-200 bg-gray-50">
      <td className="px-4 py-2 font-bold text-gray-800 sticky left-0 z-10 bg-gray-50 shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]">
        {label}
      </td>
      {financials.map((d) => (
        <td key={d.year} className="px-4 py-2 text-right font-bold text-gray-800 whitespace-nowrap">
          {fmtNum(accessor(d))}
        </td>
      ))}
    </tr>
  )
}

function TotalRow({ label, financials, accessor }) {
  return (
    <tr className="border-t-2 border-gray-300 bg-white">
      <td className="px-4 py-3 font-bold text-gray-900 sticky left-0 z-10 bg-white shadow-[2px_0_4px_-2px_rgba(0,0,0,0.1)]">
        {label}
      </td>
      {financials.map((d) => (
        <td key={d.year} className="px-4 py-3 text-right font-bold text-gray-900 whitespace-nowrap">
          {fmtNum(accessor(d))}
        </td>
      ))}
    </tr>
  )
}