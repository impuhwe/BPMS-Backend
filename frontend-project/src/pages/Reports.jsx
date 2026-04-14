import { useEffect, useState } from 'react'
import api from '../services/api'

const isToday = (value) => {
  const date = new Date(value)
  const today = new Date()
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  )
}

export default function Reports() {
  const [payments, setPayments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadPayments = async () => {
      try {
        setLoading(true)
        const list = await api.getPayments()
        setPayments(list)
      } catch (error) {
        setError(error.response?.data?.message || 'Unable to load reports.')
      } finally {
        setLoading(false)
      }
    }

    loadPayments()
  }, [])

  const totalIncome = payments.reduce((sum, payment) => sum + payment.amount, 0)
  const todayIncome = payments.reduce((sum, payment) => (isToday(payment.paymentDate) ? sum + payment.amount : sum), 0)

  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Daily income report</h2>
        <p className="mt-2 text-sm text-slate-500">Simple summary of parking revenue.</p>

        {loading ? (
          <div className="py-10 text-center text-slate-500">Loading report…</div>
        ) : error ? (
          <div className="rounded-3xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
        ) : (
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm text-slate-500">Total income</p>
              <p className="mt-4 text-3xl font-semibold text-slate-900">${totalIncome.toFixed(2)}</p>
            </div>
            <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm text-slate-500">Today's income</p>
              <p className="mt-4 text-3xl font-semibold text-slate-900">${todayIncome.toFixed(2)}</p>
            </div>
            <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm text-slate-500">Payments recorded</p>
              <p className="mt-4 text-3xl font-semibold text-slate-900">{payments.length}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
