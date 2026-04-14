import { useEffect, useState } from 'react'
import api from '../services/api'

const formatCurrency = (value) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value)

const isSameDay = (value) => {
  const date = new Date(value)
  const today = new Date()
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  )
}

export default function Dashboard() {
  const [spaces, setSpaces] = useState([])
  const [payments, setPayments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true)
        const [spaceList, paymentList] = await Promise.all([api.getSpaces(), api.getPayments()])
        setSpaces(spaceList)
        setPayments(paymentList)
      } catch (error) {
        setError(error.response?.data?.message || 'Unable to load dashboard data.')
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  const totalSpaces = spaces.length
  const occupiedSpaces = spaces.filter((space) => space.status === 'Occupied').length
  const availableSpaces = totalSpaces - occupiedSpaces
  const todayIncome = payments.reduce((sum, payment) => (isSameDay(payment.paymentDate) ? sum + payment.amount : sum), 0)

  if (loading) {
    return <div className="py-20 text-center text-slate-600">Loading dashboard…</div>
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-500">Total spaces</p>
          <p className="mt-4 text-4xl font-semibold text-slate-900">{totalSpaces}</p>
        </div>
        <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-500">Occupied</p>
          <p className="mt-4 text-4xl font-semibold text-slate-900">{occupiedSpaces}</p>
        </div>
        <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-500">Available</p>
          <p className="mt-4 text-4xl font-semibold text-slate-900">{availableSpaces}</p>
        </div>
        <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-500">Today's income</p>
          <p className="mt-4 text-4xl font-semibold text-slate-900">{formatCurrency(todayIncome)}</p>
        </div>
      </div>

      <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Summary</h2>
            <p className="text-sm text-slate-500">Current parking inventory and daily payment activity.</p>
          </div>
        </div>

        {error ? (
          <p className="rounded-3xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</p>
        ) : (
          <div className="grid gap-3 md:grid-cols-3">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Total spaces</p>
              <p className="mt-3 text-2xl font-semibold text-slate-900">{totalSpaces}</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Occupied now</p>
              <p className="mt-3 text-2xl font-semibold text-slate-900">{occupiedSpaces}</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Available now</p>
              <p className="mt-3 text-2xl font-semibold text-slate-900">{availableSpaces}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
