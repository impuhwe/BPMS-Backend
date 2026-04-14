import { useEffect, useState } from 'react'
import api from '../services/api'

const formatDate = (value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

export default function Payments() {
  const [records, setRecords] = useState([])
  const [payments, setPayments] = useState([])
  const [form, setForm] = useState({ parkingID: '', receivedBy: '' })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true)
        const [recordList, paymentList] = await Promise.all([api.getParkingRecords(), api.getPayments()])
        setRecords(recordList)
        setPayments(paymentList)
      } catch (error) {
        setError(error.response?.data?.message || 'Unable to load payment data.')
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  const pendingRecords = records.filter((record) => record.paymentStatus === 'Pending')
  const selectedRecord = pendingRecords.find((record) => record._id === form.parkingID)
  const amount = selectedRecord ? selectedRecord.totalAmount : 0

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')

    if (!form.parkingID || !form.receivedBy.trim()) {
      setError('Select a record and enter who received the payment.')
      return
    }

    try {
      await api.createPayment(form.parkingID, form.receivedBy.trim())
      const [recordList, paymentList] = await Promise.all([api.getParkingRecords(), api.getPayments()])
      setRecords(recordList)
      setPayments(paymentList)
      setSuccess('Payment recorded successfully.')
      setForm({ parkingID: '', receivedBy: '' })
    } catch (error) {
      setError(error.response?.data?.message || 'Could not record payment.')
    }
  }

  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Record payment</h2>
        <p className="mt-2 text-sm text-slate-500">Collect payment for a parking record.</p>

        <form className="mt-6 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]" onSubmit={handleSubmit}>
          <label className="space-y-2 text-sm text-slate-700">
            Parking record
            <select
              name="parkingID"
              value={form.parkingID}
              onChange={handleChange}
              className="w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-100"
            >
              <option value="">Select pending record</option>
              {pendingRecords.map((record) => (
                <option key={record._id} value={record._id}>
                  {record._id.slice(-6)} — ${record.totalAmount.toFixed(2)}
                </option>
              ))}
            </select>
          </label>
          <label className="space-y-2 text-sm text-slate-700">
            Received by
            <input
              name="receivedBy"
              value={form.receivedBy}
              onChange={handleChange}
              className="w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-100"
              placeholder="Cashier name"
            />
          </label>

          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Expected amount</p>
            <p className="mt-2 text-2xl font-semibold text-slate-900">${amount.toFixed(2)}</p>
          </div>

          <div className="lg:col-span-2">
            {error && <div className="rounded-3xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
            {success && <div className="rounded-3xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{success}</div>}
            <button type="submit" className="mt-4 rounded-3xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
              Save payment
            </button>
          </div>
        </form>
      </div>

      <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Payment history</h2>
            <p className="text-sm text-slate-500">Recent payments received.</p>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">{payments.length}</span>
        </div>

        {loading ? (
          <div className="py-10 text-center text-slate-500">Loading payments…</div>
        ) : payments.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-sm text-slate-500">No payments yet.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm text-slate-700">
              <thead className="border-b border-slate-200 text-slate-900">
                <tr>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-4 py-3">Received by</th>
                  <th className="px-4 py-3">Record</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((payment) => (
                  <tr key={payment._id} className="border-b border-slate-100 last:border-b-0">
                    <td className="px-4 py-4">{formatDate(payment.paymentDate)}</td>
                    <td className="px-4 py-4">${payment.amount.toFixed(2)}</td>
                    <td className="px-4 py-4">{payment.receivedBy}</td>
                    <td className="px-4 py-4">{payment.parkingID?.slice(-6) || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
