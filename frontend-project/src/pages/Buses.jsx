import { useEffect, useState } from 'react'
import { Trash2, Edit2 } from 'lucide-react'
import api from '../services/api'

export default function Buses() {
  const [buses, setBuses] = useState([])
  const [owners, setOwners] = useState([])
  const [form, setForm] = useState({ plateNumber: '', busType: '', owner: '' })
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true)
        const [busList, ownerList] = await Promise.all([api.getBuses(), api.getOwners()])
        setBuses(busList)
        setOwners(ownerList)
      } catch (error) {
        setError(error.response?.data?.message || 'Unable to load buses or owners.')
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

  const startEdit = (bus) => {
    setEditingId(bus._id)
    setForm({ plateNumber: bus.plateNumber, busType: bus.busType, owner: bus.owner?._id || bus.owner || '' })
  }

  const cancelEdit = () => {
    setEditingId(null)
    setForm({ plateNumber: '', busType: '', owner: '' })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')

    if (!form.plateNumber.trim() || !form.busType.trim() || !form.owner) {
      setError('Please complete all fields.')
      return
    }

    try {
      if (editingId) {
        const updated = await api.updateBus(editingId, form.plateNumber.trim(), form.busType.trim(), form.owner)
        setBuses((current) => current.map((b) => (b._id === editingId ? updated : b)))
        setSuccess('Bus updated.')
        setEditingId(null)
      } else {
        const newBus = await api.createBus(form.plateNumber.trim(), form.busType.trim(), form.owner)
        setBuses((current) => [newBus, ...current])
        setSuccess('Bus added.')
      }
      setForm({ plateNumber: '', busType: '', owner: '' })
    } catch (error) {
      setError(error.response?.data?.message || 'Could not save bus.')
    }
  }

  const handleDelete = async (id) => {
    if (confirm('Delete this bus?')) {
      try {
        await api.deleteBus(id)
        setBuses((current) => current.filter((b) => b._id !== id))
        setSuccess('Bus deleted.')
      } catch (error) {
        setError(error.response?.data?.message || 'Could not delete bus.')
      }
    }
  }

  const ownerName = (bus) => bus.owner?.name || 'Unassigned'

  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">{editingId ? 'Edit bus' : 'Add bus'}</h2>
        <p className="mt-2 text-sm text-slate-500">{editingId ? 'Update bus information' : 'Register a bus and connect it with an owner.'}</p>

        <form className="mt-6 grid gap-4 md:grid-cols-3" onSubmit={handleSubmit}>
          <label className="space-y-2 text-sm text-slate-700">
            Plate number
            <input
              name="plateNumber"
              value={form.plateNumber}
              onChange={handleChange}
              className="w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-100"
              placeholder="BUS-1234"
            />
          </label>
          <label className="space-y-2 text-sm text-slate-700">
            Bus type
            <input
              name="busType"
              value={form.busType}
              onChange={handleChange}
              className="w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-100"
              placeholder="Coach"
            />
          </label>
          <label className="space-y-2 text-sm text-slate-700">
            Owner
            <select
              name="owner"
              value={form.owner}
              onChange={handleChange}
              className="w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-100"
            >
              <option value="">Select an owner</option>
              {owners.map((owner) => (
                <option key={owner._id} value={owner._id}>
                  {owner.name}
                </option>
              ))}
            </select>
          </label>
          <div className="md:col-span-3">
            {error && <div className="rounded-3xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
            {success && <div className="rounded-3xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{success}</div>}
            <div className="mt-4 flex gap-2">
              <button type="submit" className="rounded-3xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
                {editingId ? 'Update bus' : 'Add bus'}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="rounded-3xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Cancel
                </button>
              )}
            </div>
          </div>
        </form>
      </div>

      <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Buses</h2>
            <p className="text-sm text-slate-500">View all registered buses.</p>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">{buses.length}</span>
        </div>

        {loading ? (
          <div className="py-10 text-center text-slate-500">Loading buses…</div>
        ) : buses.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-sm text-slate-500">No buses available.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm text-slate-700">
              <thead className="border-b border-slate-200 text-slate-900">
                <tr>
                  <th className="px-4 py-3">Plate</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Owner</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {buses.map((bus) => (
                  <tr key={bus._id} className="border-b border-slate-100 last:border-b-0">
                    <td className="px-4 py-4 font-semibold text-slate-900">{bus.plateNumber}</td>
                    <td className="px-4 py-4">{bus.busType}</td>
                    <td className="px-4 py-4">{ownerName(bus)}</td>
                    <td className="px-4 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => startEdit(bus)}
                          className="inline-flex items-center gap-1 rounded-full border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(bus._id)}
                          className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700 transition hover:bg-red-100"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Delete
                        </button>
                      </div>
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
