import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddCategory() {
  const [form, setForm] = useState({ name: "", description: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:3000/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    navigate("/");
    setForm({ name: "", description: "" });
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-lg w-96 space-y-4"
      >
        <h2 className="text-xl font-bold text-center">Add Category</h2>

        <input
          type="text"
          placeholder="Category Name"
          className="w-full border p-2 rounded"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
          required
        />

        <textarea
          placeholder="Description"
          className="w-full border p-2 rounded"
          value={form.description}
          onChange={e => setForm({ ...form, description: e.target.value })}
        />

        <button className="w-full bg-black text-white py-2 rounded hover:bg-gray-800">
          Add Category
        </button>
      </form>
    </div>
  );
}