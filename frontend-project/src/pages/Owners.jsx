import { useEffect, useState } from 'react'
import { Trash2, Edit2 } from 'lucide-react'
import api from '../services/api'

export default function Owners() {
  const [owners, setOwners] = useState([])
  const [form, setForm] = useState({ name: '', phone: '' })
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    const loadOwners = async () => {
      try {
        setLoading(true)
        const list = await api.getOwners()
        setOwners(list)
      } catch (error) {
        setError(error.response?.data?.message || 'Unable to load owners.')
      } finally {
        setLoading(false)
      }
    }

    loadOwners()
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const startEdit = (owner) => {
    setEditingId(owner._id)
    setForm({ name: owner.name, phone: owner.phone })
  }

  const cancelEdit = () => {
    setEditingId(null)
    setForm({ name: '', phone: '' })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')

    if (!form.name.trim() || !form.phone.trim()) {
      setError('Both name and phone number are required.')
      return
    }

    try {
      if (editingId) {
        const updated = await api.updateOwner(editingId, form.name.trim(), form.phone.trim())
        setOwners((current) => current.map((o) => (o._id === editingId ? updated : o)))
        setSuccess('Owner updated.')
        setEditingId(null)
      } else {
        const newOwner = await api.createOwner(form.name.trim(), form.phone.trim())
        setOwners((current) => [newOwner, ...current])
        setSuccess('Owner added.')
      }
      setForm({ name: '', phone: '' })
    } catch (error) {
      setError(error.response?.data?.message || 'Could not save owner.')
    }
  }

  const handleDelete = async (id) => {
    if (confirm('Delete this owner?')) {
      try {
        await api.deleteOwner(id)
        setOwners((current) => current.filter((o) => o._id !== id))
        setSuccess('Owner deleted.')
      } catch (error) {
        setError(error.response?.data?.message || 'Could not delete owner.')
      }
    }
  }

  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">{editingId ? 'Edit owner' : 'Add owner'}</h2>
        <p className="mt-2 text-sm text-slate-500">{editingId ? 'Update owner information' : 'Register a new owner for bus assignments.'}</p>

        <form className="mt-6 grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
          <label className="space-y-2 text-sm text-slate-700">
            Owner name
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-100"
              placeholder="John Doe"
            />
          </label>
          <label className="space-y-2 text-sm text-slate-700">
            Phone number
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-100"
              placeholder="+1 555 0123"
            />
          </label>
          <div className="md:col-span-2">
            {error && <div className="rounded-3xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
            {success && <div className="rounded-3xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{success}</div>}
            <div className="mt-4 flex gap-2">
              <button type="submit" className="rounded-3xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
                {editingId ? 'Update owner' : 'Add owner'}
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
            <h2 className="text-xl font-semibold text-slate-900">Owner list</h2>
            <p className="text-sm text-slate-500">View all registered owners.</p>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">{owners.length}</span>
        </div>

        {loading ? (
          <div className="py-10 text-center text-slate-500">Loading owners…</div>
        ) : owners.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-sm text-slate-500">No owners found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm text-slate-700">
              <thead className="border-b border-slate-200 text-slate-900">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Phone</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {owners.map((owner) => (
                  <tr key={owner._id} className="border-b border-slate-100 last:border-b-0">
                    <td className="px-4 py-4 font-semibold text-slate-900">{owner.name}</td>
                    <td className="px-4 py-4">{owner.phone}</td>
                    <td className="px-4 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => startEdit(owner)}
                          className="inline-flex items-center gap-1 rounded-full border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(owner._id)}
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
