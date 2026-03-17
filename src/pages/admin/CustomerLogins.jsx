import { useState, useEffect } from "react";

function CustomerLogins() {

  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [customers, setCustomers] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("customers")) || [];
    setCustomers(stored);
  }, []);

  const handleSubmit = (e) => {

    e.preventDefault();

    if (editIndex !== null) {

      const updated = [...customers];

      updated[editIndex] = {
        ...updated[editIndex],
        name,
        email,
        password
      };

      setCustomers(updated);
      localStorage.setItem("customers", JSON.stringify(updated));

      alert("Customer Updated Successfully");
      setEditIndex(null);

    } else {

      const newCustomer = {
        id: customers.length + 101,
        name,
        email,
        password
      };

      const updated = [...customers, newCustomer];

      setCustomers(updated);
      localStorage.setItem("customers", JSON.stringify(updated));

      alert("Customer Created Successfully");
    }

    setName("");
    setEmail("");
    setPassword("");
    setShowForm(false);
  };

  const editCustomer = (index) => {

    const c = customers[index];

    setName(c.name);
    setEmail(c.email);
    setPassword(c.password);

    setEditIndex(index);
    setShowForm(true);
  };

  const deleteCustomer = (index) => {

    const confirmDelete = window.confirm("Are you sure to delete?");

    if (confirmDelete) {

      const updated = customers.filter((_, i) => i !== index);

      setCustomers(updated);
      localStorage.setItem("customers", JSON.stringify(updated));
    }
  };

  return (

    <div style={{ padding: "30px", fontFamily: "Arial" }}>

      <h2 style={{ marginBottom: "20px" }}>Customer Logins</h2>

      {!showForm && (

        <button
          onClick={() => setShowForm(true)}
          style={{
            background: "#0D47A1",
            color: "white",
            padding: "10px 15px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            marginBottom: "20px",
            fontWeight: "bold"
          }}
        >
          Create Customer
        </button>

      )}

      {showForm && (

        <form
          onSubmit={handleSubmit}
          style={{
            marginBottom: "30px",
            background: "#f8f9fb",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
          }}
        >

          <div style={{ display: "flex", gap: "20px", marginBottom: "15px" }}>

            <div>
              <label>Customer Name</label><br />
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                style={{ padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }}
              />
            </div>

            <div>
              <label>Customer Email</label><br />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{ padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }}
              />
            </div>

            <div>
              <label>Password</label><br />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{ padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }}
              />
            </div>

          </div>

          <button
            type="submit"
            style={{
              background: "#2E7D32",
              color: "white",
              padding: "8px 15px",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              marginRight: "10px"
            }}
          >
            {editIndex !== null ? "Update" : "Submit"}
          </button>

          <button
            type="button"
            onClick={() => setShowForm(false)}
            style={{
              background: "gray",
              color: "white",
              padding: "8px 15px",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer"
            }}
          >
            Back
          </button>

        </form>

      )}

      <div
        style={{
          borderRadius: "12px",
          overflow: "hidden",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
        }}
      >

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            textAlign: "left"
          }}
        >

          <thead>

            <tr style={{ background: "#0D47A1", color: "white" }}>
              <th style={{ padding: "12px" }}>Customer ID</th>
              <th style={{ padding: "12px" }}>Customer Name</th>
              <th style={{ padding: "12px" }}>Customer Email</th>
              <th style={{ padding: "12px" }}>Password</th>
              <th style={{ padding: "12px" }}>Action</th>
            </tr>

          </thead>

          <tbody>

            {customers.map((c, index) => (

              <tr
                key={index}
                style={{
                  background: index % 2 === 0 ? "#f5f7fb" : "#ffffff"
                }}
              >

                <td style={{ padding: "12px" }}>{c.id}</td>
                <td style={{ padding: "12px" }}>{c.name}</td>
                <td style={{ padding: "12px" }}>{c.email}</td>
                <td style={{ padding: "12px" }}>{c.password}</td>

                <td style={{ padding: "12px" }}>

                  <button
                    onClick={() => editCustomer(index)}
                    style={{
                      background: "#1976D2",
                      color: "white",
                      border: "none",
                      padding: "6px 12px",
                      borderRadius: "5px",
                      cursor: "pointer",
                      marginRight: "8px"
                    }}
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteCustomer(index)}
                    style={{
                      background: "#D32F2F",
                      color: "white",
                      border: "none",
                      padding: "6px 12px",
                      borderRadius: "5px",
                      cursor: "pointer"
                    }}
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default CustomerLogins;