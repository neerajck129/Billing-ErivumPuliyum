export default function CustomerForm({ customer, setCustomer }) {
  return (
    <div className="customer-form">
      <div className="customer-form-title">Customer Details</div>
      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Name</label>
          <input
            className="form-input"
            placeholder="Customer name"
            value={customer.name}
            onChange={(e) =>
              setCustomer((prev) => ({ ...prev, name: e.target.value }))
            }
          />
        </div>
        <div className="form-group">
          <label className="form-label">WhatsApp No.</label>
          <input
            className="form-input"
            placeholder="91XXXXXXXXXX"
            type="tel"
            inputMode="numeric"
            value={customer.phone}
            onChange={(e) =>
              setCustomer((prev) => ({ ...prev, phone: e.target.value }))
            }
          />
        </div>
      </div>
    </div>
  );
}
