import { useState } from "react";

export default function App() {
  const [form, setForm] = useState({
    name: "",
    age: "",
    income: "",
    qualification: ""
  });

  const [loading, setLoading] = useState(false);
  const [eligible, setEligible] = useState(null);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setEligible(null);
    setError("");

    try {
      const response = await fetch(
        "https://kavya1244.app.n8n.cloud/webhook/eligibility-check",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: form.name,
            age: Number(form.age),
            income: Number(form.income),
            qualification: form.qualification
          })
        }
      );

      const data = await response.json();
      setEligible(data.eligible);
    } catch (err) {
      setError("⚠️ Unable to connect to server");
    }

    setLoading(false);
  };

  return (
    <div className="container">
      <div className="card">
        <h1>AI Eligibility Checker</h1>
        <p className="subtitle">
          Smart eligibility evaluation using AI-driven logic
        </p>

        <form onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Full Name"
            required
            onChange={handleChange}
          />

          <input
            type="number"
            name="age"
            placeholder="Age"
            required
            onChange={handleChange}
          />

          <input
            type="number"
            name="income"
            placeholder="Monthly Income (₹)"
            required
            onChange={handleChange}
          />

          <select
            name="qualification"
            required
            onChange={handleChange}
          >
            <option value="">Select Qualification</option>
            <option>BTech</option>
            <option>MTech</option>
            <option>MBA</option>
            <option>PhD</option>
          </select>

          <button disabled={loading}>
            {loading ? "Checking..." : "Check Eligibility"}
          </button>
        </form>

        {loading && <div className="loader"></div>}

        {eligible === true && (
          <p className="success">🎉 Eligible for the program</p>
        )}

        {eligible === false && (
          <p className="failure">❌ Not eligible based on criteria</p>
        )}

        {error && <p className="failure">{error}</p>}
      </div>
    </div>
  );
}
