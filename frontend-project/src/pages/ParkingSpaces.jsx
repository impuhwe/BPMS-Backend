import { useEffect, useState } from 'react'
import { Trash2, Edit2 } from 'lucide-react'
import api from '../services/api'

export default function ParkingSpaces() {
  const [spaces, setSpaces] = useState([])
  const [form, setForm] = useState({ spaceNumber: '', location: '', pricePerDay: '' })
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    const loadSpaces = async () => {
      try {
        setLoading(true)
        const list = await api.getSpaces()
        setSpaces(list)
      } catch (error) {
        setError(error.response?.data?.message || 'Unable to load parking spaces.')
      } finally {
        setLoading(false)
      }
    }

    loadSpaces()
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const startEdit = (space) => {
    setEditingId(space._id)
    setForm({ spaceNumber: space.spaceNumber, location: space.location, pricePerDay: space.pricePerDay })
  }

  const cancelEdit = () => {
    setEditingId(null)
    setForm({ spaceNumber: '', location: '', pricePerDay: '' })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')

    if (!form.spaceNumber || !form.location.trim() || !form.pricePerDay) {
      setError('All fields are required.')
      return
    }

    try {
      if (editingId) {
        const updated = await api.updateSpace(editingId, Number(form.spaceNumber), form.location.trim(), Number(form.pricePerDay))
        setSpaces((current) => current.map((s) => (s._id === editingId ? updated : s)))
        setSuccess('Parking space updated.')
        setEditingId(null)
      } else {
        const newSpace = await api.createSpace(Number(form.spaceNumber), form.location.trim(), Number(form.pricePerDay))
        setSpaces((current) => [newSpace, ...current])
        setSuccess('Parking space added.')
      }
      setForm({ spaceNumber: '', location: '', pricePerDay: '' })
    } catch (error) {
      setError(error.response?.data?.message || 'Could not save parking space.')
    }
  }

  const handleDelete = async (id) => {
    if (confirm('Delete this parking space?')) {
      try {
        await api.deleteSpace(id)
        setSpaces((current) => current.filter((s) => s._id !== id))
        setSuccess('Parking space deleted.')
      } catch (error) {
        setError(error.response?.data?.message || 'Could not delete parking space.')
      }
    }
  }

  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">{editingId ? 'Edit parking space' : 'Add new parking space'}</h2>
        <p className="mt-2 text-sm text-slate-500">Create or update a parking space and manage its availability.</p>

        <form className="mt-6 grid gap-4 md:grid-cols-3" onSubmit={handleSubmit}>
          <label className="space-y-2 text-sm text-slate-700">
            Space number
            <input
              name="spaceNumber"
              value={form.spaceNumber}
              onChange={handleChange}
              type="number"
              min="1"
              className="w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-100"
              placeholder="01"
            />
          </label>
          <label className="space-y-2 text-sm text-slate-700">
            Location
            <input
              name="location"
              value={form.location}
              onChange={handleChange}
              className="w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-100"
              placeholder="North Zone"
            />
          </label>
          <label className="space-y-2 text-sm text-slate-700">
            Price per day
            <input
              name="pricePerDay"
              value={form.pricePerDay}
              onChange={handleChange}
              type="number"
              min="0"
              step="0.01"
              className="w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-100"
              placeholder="45"
            />
          </label>

          <div className="md:col-span-3">
            {error && <div className="rounded-3xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
            {success && <div className="rounded-3xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{success}</div>}
            <div className="mt-4 flex gap-2">
              <button type="submit" className="rounded-3xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
                {editingId ? 'Update space' : 'Add space'}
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
            <h2 className="text-xl font-semibold text-slate-900">Parking spaces</h2>
            <p className="text-sm text-slate-500">List of all spaces and current availability.</p>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">{spaces.length}</span>
        </div>

        {loading ? (
          <div className="py-10 text-center text-slate-500">Loading parking spaces…</div>
        ) : spaces.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-sm text-slate-500">No parking spaces yet.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm text-slate-700">
              <thead className="border-b border-slate-200 text-slate-900">
                <tr>
                  <th className="px-4 py-3">Space</th>
                  <th className="px-4 py-3">Location</th>
                  <th className="px-4 py-3">Price per day</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {spaces.map((space) => (
                  <tr key={space._id} className="border-b border-slate-100 last:border-b-0">
                    <td className="px-4 py-4 font-semibold text-slate-900">{space.spaceNumber}</td>
                    <td className="px-4 py-4">{space.location}</td>
                    <td className="px-4 py-4">${space.pricePerDay.toFixed(2)}</td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${space.status === 'Occupied' ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'}`}>
                        {space.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => startEdit(space)}
                          className="inline-flex items-center gap-1 rounded-full border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(space._id)}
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
