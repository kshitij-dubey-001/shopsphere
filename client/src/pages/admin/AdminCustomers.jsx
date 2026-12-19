import { useEffect, useState } from 'react'
import { api } from '../../utils/api.js'
import Spinner from '../../components/Spinner.jsx'
import { formatDate } from '../../utils/format.js'

export default function AdminCustomers() {
  const [customers, setCustomers] = useState([])
  const [loaded, setLoaded] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let alive = true
    api('/admin/customers')
      .then((data) => alive && setCustomers(data))
      .catch((err) => alive && setError(err.message))
      .finally(() => alive && setLoaded(true))
    return () => {
      alive = false
    }
  }, [])

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm font-medium text-red-600">
        {error}
      </div>
    )
  }
  if (!loaded) return <Spinner label="Loading customers…" />

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-navy-900">Customers</h1>
      <p className="text-sm text-slate-500">
        {customers.length} registered {customers.length === 1 ? 'account' : 'accounts'}
      </p>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-xs uppercase tracking-wide text-slate-400">
              <th className="p-4">Customer</th>
              <th className="p-4">Contact</th>
              <th className="p-4">Joined</th>
              <th className="p-4">Orders</th>
              <th className="p-4">Total spent</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {customers.map((customer) => (
              <tr key={customer.id} className="hover:bg-slate-50/60">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-700">
                      {customer.name.charAt(0).toUpperCase()}
                    </span>
                    <span className="font-semibold text-navy-900">{customer.name}</span>
                  </div>
                </td>
                <td className="p-4">
                  <p className="text-slate-600">{customer.email}</p>
                  <p className="text-xs text-slate-400">{customer.phone || '—'}</p>
                </td>
                <td className="p-4 text-slate-600">
                  {customer.createdAt ? formatDate(customer.createdAt) : '—'}
                </td>
                <td className="p-4 font-semibold text-navy-900">{customer.orderCount}</td>
                <td className="p-4 font-bold text-navy-900">
                  ₹{customer.spent.toLocaleString('en-IN')}
                </td>
              </tr>
            ))}
            {customers.length === 0 && (
              <tr>
                <td colSpan={5} className="p-10 text-center text-sm text-slate-400">
                  No customers registered yet – create an account from the storefront.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
