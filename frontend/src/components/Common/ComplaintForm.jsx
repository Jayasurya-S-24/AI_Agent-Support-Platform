import { useState } from 'react';

function ComplaintForm({ onSubmit, loading = false }) {
  const [form, setForm] = useState({
    subject: '',
    category: '',
    description: '',
  });

  const handleChange = (event) => {
    setForm((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit?.(form);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-6 space-y-4">
      <h2 className="text-xl font-semibold">Raise a Complaint</h2>

      <select
        name="category"
        value={form.category}
        onChange={handleChange}
        required
        className="w-full border rounded px-3 py-2"
      >
        <option value="">Select category</option>
        <option value="REFUND">Refund</option>
        <option value="DELIVERY">Delivery</option>
        <option value="PAYMENT">Payment</option>
        <option value="DAMAGED">Damaged Product</option>
        <option value="TRACKING">Order Tracking</option>
        <option value="OTHER">Other</option>
      </select>

      <input
        name="subject"
        value={form.subject}
        onChange={handleChange}
        required
        placeholder="Complaint subject"
        className="w-full border rounded px-3 py-2"
      />

      <textarea
        name="description"
        value={form.description}
        onChange={handleChange}
        required
        rows="6"
        placeholder="Describe your complaint"
        className="w-full border rounded px-3 py-2"
      />

      <button
        disabled={loading}
        className="px-5 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-400"
      >
        {loading ? 'Submitting...' : 'Submit Complaint'}
      </button>
    </form>
  );
}

export default ComplaintForm;