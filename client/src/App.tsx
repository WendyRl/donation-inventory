import React, { useEffect, useState } from "react";

type Donation = {
  id: number;
  name: string;
  type: "money" | "food" | "clothing" | "other";
  amount?: number | null;
  quantity?: number | null;
  date: string; // ISO
};

type FormState = {
  name: string;
  type: "money" | "food" | "clothing" | "other";
  amount: string | number;
  quantity: string | number;
  date: string;
};

const emptyForm: FormState = { name: "", type: "money", amount: "", quantity: "", date: "" };

/**
 * App component
 *
 * @remarks
 * This component displays a list of donations and allows the user to add, edit, and delete donations.
 * It fetches all donations from the backend on mount and displays them in a table.
 * The user can add a new donation by submitting a form with the donor's name, type of donation, and amount or quantity.
 * The user can edit an existing donation by clicking the "Edit" button next to the donation in the table.
 * The user can delete a donation by clicking the "Delete" button next to the donation in the table.
 */
export default function App() {
  const [donations, setDonations] = useState<Donation[]>([]);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);

  // 所有数据来自后端
  const fetchDonations = async () => {
    const res = await fetch("/api/donations");
    setDonations(await res.json());
  };

  useEffect(() => { fetchDonations(); }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name: form.name,
      type: form.type,
      amount: form.type === "money" ? Number(form.amount || 0) : undefined,
      quantity: form.type !== "money" ? Number(form.quantity || 0) : undefined,
      date: form.date || new Date().toISOString().slice(0, 10)
    };

    if (editingId) {
      await fetch(`/api/donations/${editingId}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    } else {
      await fetch("/api/donations", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    }
    setForm(emptyForm);
    setEditingId(null);
    fetchDonations();
  };

  const del = async (id: number) => {
    await fetch(`/api/donations/${id}`, { method: "DELETE" });
    fetchDonations();
  };

  const startEdit = (d: Donation) => {
    setEditingId(d.id);
    setForm({
      name: d.name,
      type: d.type,
      amount: d.amount ?? "",
      quantity: d.quantity ?? "",
      date: d.date.slice(0, 10)
    });
  };

  const cancelEdit = () => { setEditingId(null); setForm(emptyForm); };

  return (
    <div style={{ maxWidth: 820, margin: "40px auto", fontFamily: "Inter, system-ui, Arial" }}>
      <h1>Donation Inventory</h1>

      <form onSubmit={submit} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, padding: 16, border: "1px solid #ddd", borderRadius: 12 }}>
        <input placeholder="Donor name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
        <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
          <option value="money">money</option>
          <option value="food">food</option>
          <option value="clothing">clothing</option>
          <option value="other">other</option>
        </select>

        {form.type === "money" ? (
          <input type="number" min={0} step="0.01" placeholder="Amount ($)" value={form.amount}
                 onChange={e => setForm({ ...form, amount: e.target.value, quantity: "" })} />
        ) : (
          <input type="number" min={0} placeholder="Quantity" value={form.quantity}
                 onChange={e => setForm({ ...form, quantity: e.target.value, amount: "" })} />
        )}

        <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />

        <div style={{ gridColumn: "1 / span 2", display: "flex", gap: 8 }}>
          <button type="submit">{editingId ? "Save" : "Add"}</button>
          {editingId && <button type="button" onClick={cancelEdit}>Cancel</button>}
        </div>
      </form>

      <h2 style={{ marginTop: 24 }}>Donations</h2>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th align="left">Name</th>
            <th align="left">Type</th>
            <th align="left">Amount/Qty</th>
            <th align="left">Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {donations.map(d => (
            <tr key={d.id} style={{ borderTop: "1px solid #eee" }}>
              <td>{d.name}</td>
              <td>{d.type}</td>
              <td>{d.type === "money" ? `$${d.amount ?? 0}` : d.quantity ?? 0}</td>
              <td>{d.date.slice(0, 10)}</td>
              <td style={{ textAlign: "center" }}>
                <button onClick={() => startEdit(d)}>Edit</button>{" "}
                <button onClick={() => del(d.id)}>Delete</button>
              </td>
            </tr>
          ))}
          {donations.length === 0 && (
            <tr><td colSpan={5} style={{ padding: 16, color: "#777" }}>No donations yet.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
