import { useEffect, useState } from "react";

function Dashboard() {

  const [leads, setLeads] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    status: "new",
  });

  // FETCH LEADS
  const fetchLeads = () => {

    fetch("https://crm-automation-api-zri3.onrender.com/api/leads")
      .then((res) => res.json())
      .then((data) => setLeads(data));

  };

const deleteLead = async (id) => {

  const response = await fetch(
    `https://crm-automation-api-zri3.onrender.com/api/leads/${id}`,
    {
      method: "DELETE",
    }
  );

  if (response.ok) {
    fetchLeads();
  }

};

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  // ADD LEAD
  const handleSubmit = async (e) => {

    e.preventDefault();

    const response = await fetch(
      "https://crm-automation-api-zri3.onrender.com/api/leads",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(formData),
      }
    );

    if (response.ok) {

      fetchLeads();

      setFormData({
        name: "",
        email: "",
        phone: "",
        status: "new",
      });

    }

  };

  return (

    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-4xl font-bold text-blue-600 mb-8">
        CRM Dashboard
      </h1>

      {/* FORM */}

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow-md mb-10"
      >

        <div className="grid gap-4">

          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            className="border p-3 rounded-lg"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="border p-3 rounded-lg"
            required
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
            className="border p-3 rounded-lg"
            required
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          >

            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="converted">Converted</option>

          </select>

          <button
            type="submit"
            className="bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
          >
            Add Lead
          </button>

        </div>

      </form>

      {/* LEADS */}

      <div className="grid gap-6">

        {leads.map((lead) => (

          <div
            key={lead._id}
            className="bg-white p-6 rounded-2xl shadow-md"
          >

            <h2 className="text-2xl font-bold">
              {lead.name}
            </h2>

            <p className="text-gray-600">
              {lead.email}
            </p>

            <p className="text-gray-600">
              {lead.phone}
            </p>
            <div className="flex items-center gap-4 mt-3">

  <span className="inline-block bg-blue-100 text-blue-700 px-4 py-1 rounded-full">
    {lead.status}
  </span>

  <button
    onClick={() => deleteLead(lead._id)}
    className="bg-red-500 text-white px-4 py-1 rounded-lg hover:bg-red-600"
  >
    Delete
  </button>

</div>

           

          </div>

        ))}

      </div>

    </div>

  );
}

export default Dashboard;