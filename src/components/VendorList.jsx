import { useEffect, useState } from "react";
import axios from "axios";
import VendorForm from "./VendorForm";
import "./VendorList.css";

function VendorList() {
  const [vendors, setVendors] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);

  // 🔄 Fetch vendors
  const fetchVendors = () => {
    setLoading(true);
    setError("");

    axios
      .get("http://localhost:8081/api/vendors")
      .then((res) => {
        setVendors(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Unable to fetch vendor data from server");
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchVendors();
  }, []);

  // 🔍 Filter logic
  const filteredVendors = vendors.filter((v) =>
    `${v.name} ${v.email} ${v.phone}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="vendor-card">
      {/* 🔘 ADD VENDOR BUTTON */}
      <div className="add-vendor-bar">
        <button
          className="add-vendor-toggle"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? "✖ Close Form" : "+ Add New Vendor"}
        </button>
      </div>

      {/* 🧾 ADD VENDOR FORM */}
      {showForm && (
        <VendorForm
          onVendorAdded={() => {
            fetchVendors();
            setShowForm(false);
          }}
        />
      )}

      {/* HEADER */}
      <div className="vendor-card-header">
        <h2>Registered Vendors</h2>
        <span className="vendor-count">
          Total Vendors: {filteredVendors.length}
        </span>
      </div>

      {/* 🔍 SEARCH */}
      <input
        type="text"
        className="vendor-search"
        placeholder="Search by vendor name, email or phone..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* STATES */}
      {loading && <p className="info loading">Loading vendor data...</p>}
      {error && <p className="info error">{error}</p>}

      {!loading && !error && filteredVendors.length === 0 && (
        <p className="info empty">No vendors found</p>
      )}

      {/* TABLE */}
      {!loading && !error && filteredVendors.length > 0 && (
        <table className="vendor-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Vendor Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredVendors.map((v) => (
              <tr key={v.id}>
                <td>
                  <span className="badge">{v.id}</span>
                </td>
                <td className="vendor-name">{v.name || "N/A"}</td>
                <td>{v.email}</td>
                <td>{v.phone}</td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => {
                      if (window.confirm("Delete this vendor?")) {
                        axios
                          .delete(
                            `http://localhost:8081/api/vendors/${v.id}`
                          )
                          .then(fetchVendors);
                      }
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default VendorList;
