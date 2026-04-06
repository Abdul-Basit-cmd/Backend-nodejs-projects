import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddProduct() {
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    stock: "",
    image: null
  });

  useEffect(() => {
    fetch("http://localhost:3000/categories")
      .then(res => res.json())
      .then(data => setCategories(data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    Object.keys(form).forEach(key => {
      formData.append(key, form[key]);
    });

    await fetch("http://localhost:3000/products", {
      method: "POST",
      body: formData
    });

    navigate("/");
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-lg w-[500px] space-y-4"
      >
        <h2 className="text-xl font-bold text-center">Add Product</h2>

        <input
          type="text"
          placeholder="Product Name"
          className="w-full border p-2 rounded"
          onChange={e => setForm({ ...form, name: e.target.value })}
          required
        />

        <textarea
          placeholder="Description"
          className="w-full border p-2 rounded"
          onChange={e => setForm({ ...form, description: e.target.value })}
          required
        />

        <input
          type="number"
          placeholder="Price"
          className="w-full border p-2 rounded"
          onChange={e => setForm({ ...form, price: e.target.value })}
          required
        />

        <select
          className="w-full border p-2 rounded"
          onChange={e => setForm({ ...form, category: e.target.value })}
          required
        >
          <option value="">Select Category</option>
          {categories.map(cat => (
            <option key={cat._id} value={cat._id}>
              {cat.name}
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Stock"
          className="w-full border p-2 rounded"
          onChange={e => setForm({ ...form, stock: e.target.value })}
          required
        />

        <input
          type="file"
          className="w-full"
          onChange={e => setForm({ ...form, image: e.target.files[0] })}
          required
        />

        <button className="w-full bg-black text-white py-2 rounded hover:bg-gray-800">
          Add Product
        </button>
      </form>
    </div>
  );
}