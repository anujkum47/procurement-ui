import { useState } from "react";
import axios from "axios";
import "./VendorForm.css";

function VendorForm({ onVendorAdded }) {
  const [formData, setFormData] = useState({
    vendorName: "",
    email: "",
    phone: "",
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  // 🔍 Validation
  const validate = () => {
    const newErrors = {};

    if (!formData.vendorName.trim()) {
      newErrors.vendorName = "Vendor name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = "Phone must be 10 digits";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 📤 Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);

    axios
      .post("http://localhost:8081/api/vendors", {
        vendorName: formData.vendorName,
        email: formData.email,
        phone: formData.phone,
        status: "ACTIVE",
      })
      .then(() => {
        setFormData({ vendorName: "", email: "", phone: "" });
        setErrors({});
        onVendorAdded();
      })
      .catch(() => {
        alert("Failed to add vendor");
      })
      .finally(() => setSubmitting(false));
  };

  return (
    <div className="vendor-form-card">
      <h3>New Vendor Registration</h3>

      <form onSubmit={handleSubmit}>
        {/* Vendor Name */}
        <div className="form-group">
          <input
            type="text"
            placeholder="Vendor Name"
            value={formData.vendorName}
            onChange={(e) =>
              setFormData({ ...formData, vendorName: e.target.value })
            }
          />
          {errors.vendorName && (
            <span className="error-text">{errors.vendorName}</span>
          )}
        </div>

        {/* Email */}
        <div className="form-group">
          <input
            type="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />
          {errors.email && (
            <span className="error-text">{errors.email}</span>
          )}
        </div>

        {/* Phone */}
        <div className="form-group">
          <input
            type="text"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={(e) =>
              setFormData({ ...formData, phone: e.target.value })
            }
          />
          {errors.phone && (
            <span className="error-text">{errors.phone}</span>
          )}
        </div>

        {/* Submit */}
        <button type="submit" disabled={submitting}>
          {submitting ? "Adding Vendor..." : "Add Vendor"}
        </button>
      </form>
    </div>
  );
}

export default VendorForm;
