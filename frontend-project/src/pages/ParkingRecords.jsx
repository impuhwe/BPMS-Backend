import { useEffect, useState } from 'react'
import { Trash2 } from 'lucide-react'
import api from '../services/api'

const formatDate = (value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

export default function ParkingRecords() {
  const [buses, setBuses] = useState([])
  const [spaces, setSpaces] = useState([])
  const [records, setRecords] = useState([])
  const [form, setForm] = useState({ plateNumber: '', spaceNumber: '', durationDays: '1' })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true)
        const [busList, spaceList, recordList] = await Promise.all([api.getBuses(), api.getSpaces(), api.getParkingRecords()])
        setBuses(busList)
        setSpaces(spaceList)
        setRecords(recordList)
      } catch (error) {
        setError(error.response?.data?.message || 'Unable to load parking records.')
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const calculateTotal = () => {
    const selected = spaces.find((space) => String(space.spaceNumber) === String(form.spaceNumber))
    return selected ? (selected.pricePerDay * Number(form.durationDays)).toFixed(2) : '0.00'
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')

    if (!form.plateNumber || !form.spaceNumber || !form.durationDays) {
      setError('Please select a bus, space, and duration.')
      return
    }

    try {
      await api.createParkingRecord(form.plateNumber, Number(form.spaceNumber), Number(form.durationDays))
      const recordList = await api.getParkingRecords()
      setRecords(recordList)
      setSuccess('Parking record created.')
      setForm({ plateNumber: '', spaceNumber: '', durationDays: '1' })
    } catch (error) {
      setError(error.response?.data?.message || 'Could not assign parking space.')
    }
  }

  const findBusLabel = (record) => {
    const bus = buses.find((item) => item._id === record.plateNumber || String(item._id) === String(record.plateNumber))
    return bus?.plateNumber || String(record.plateNumber)
  }

  const findSpaceLabel = (record) => {
    const space = spaces.find((item) => item._id === record.spaceNumber || String(item._id) === String(record.spaceNumber))
    return space?.spaceNumber || String(record.spaceNumber)
  }

  const handleDelete = async (id) => {
    if (confirm('Delete this parking record?')) {
      try {
        await api.deleteParkingRecord(id)
        const recordList = await api.getParkingRecords()
        setRecords(recordList)
        setSuccess('Parking record deleted.')
      } catch (error) {
        setError(error.response?.data?.message || 'Could not delete parking record.')
      }
    }
  }

  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Assign parking</h2>
        <p className="mt-2 text-sm text-slate-500">Link a bus to a space and record the duration.</p>

        <form className="mt-6 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]" onSubmit={handleSubmit}>
          <div className="grid gap-4">
            <label className="space-y-2 text-sm text-slate-700">
              Bus
              <select
                name="plateNumber"
                value={form.plateNumber}
                onChange={handleChange}
                className="w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-100"
              >
                <option value="">Select a bus</option>
                {buses.map((bus) => (
                  <option key={bus._id} value={bus.plateNumber}>
                    {bus.plateNumber}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-2 text-sm text-slate-700">
              Space
              <select
                name="spaceNumber"
                value={form.spaceNumber}
                onChange={handleChange}
                className="w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-100"
              >
                <option value="">Select a space</option>
                {spaces
                  .filter((space) => space.status === 'Available')
                  .map((space) => (
                    <option key={space._id} value={space.spaceNumber}>
                      {space.spaceNumber} — {space.location}
                    </option>
                  ))}
              </select>
            </label>
          </div>

          <div className="grid gap-4">
            <label className="space-y-2 text-sm text-slate-700">
              Duration (days)
              <input
                name="durationDays"
                type="number"
                min="1"
                value={form.durationDays}
                onChange={handleChange}
                className="w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-100"
              />
            </label>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Estimated total</p>
              <p className="mt-2 text-2xl font-semibold text-slate-900">${calculateTotal()}</p>
            </div>
          </div>

          <div className="lg:col-span-2">
            {error && <div className="rounded-3xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
            {success && <div className="rounded-3xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{success}</div>}
            <button type="submit" className="mt-4 rounded-3xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
              Assign to space
            </button>
          </div>
        </form>
      </div>

      <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Parking records</h2>
            <p className="text-sm text-slate-500">Review active parking assignments.</p>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">{records.length}</span>
        </div>

        {loading ? (
          <div className="py-10 text-center text-slate-500">Loading records…</div>
        ) : records.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-sm text-slate-500">No parking records yet.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm text-slate-700">
              <thead className="border-b border-slate-200 text-slate-900">
                <tr>
                  <th className="px-4 py-3">Bus</th>
                  <th className="px-4 py-3">Space</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Days</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {records.map((record) => (
                  <tr key={record._id} className="border-b border-slate-100 last:border-b-0">
                    <td className="px-4 py-4 font-semibold text-slate-900">{findBusLabel(record)}</td>
                    <td className="px-4 py-4">{findSpaceLabel(record)}</td>
                    <td className="px-4 py-4">{formatDate(record.parkingDate)}</td>
                    <td className="px-4 py-4">{record.durationDays}</td>
                    <td className="px-4 py-4">${record.totalAmount.toFixed(2)}</td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${record.paymentStatus === 'Paid' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                        {record.paymentStatus}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <button
                        onClick={() => handleDelete(record._id)}
                        className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700 transition hover:bg-red-100"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Delete
                      </button>
                    </td>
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
