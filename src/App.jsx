import React, { Component } from "react";

class DisplayRupees extends Component {
  render() {
    const amount = this.props.amount || 0;
    const unitDigit = amount % 10;
    return <span style={{ color: "#e67e22", fontWeight: "bold" }}>{unitDigit} Rupees</span>;
  }
}

class BillInfo extends Component {
  constructor(props) {
    super(props);
    this.state = {
      billNumber: "",
      billName: "",
      date: new Date().toISOString().split("T")[0],
      quantity: "",
      totalCost: "",
    };
  }

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  getDiscountedAmount(amount) {
    return amount * 0.9;
  }

  getCategory(amount) {
    if (amount >= 1000 && amount <= 2000) return "A";
    if (amount >= 2001 && amount <= 3000) return "B";
    if (amount > 3000) return "C";
    return "-";
  }

  numberToWords(num) {
    const ones = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"];
    const teens = ["Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
    const tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

    if (num === 0) return "Zero";
    if (num < 10) return ones[num];
    if (num < 20) return teens[num - 10];
    if (num < 100) return tens[Math.floor(num / 10)] + (num % 10 ? " " + ones[num % 10] : "");
    if (num < 1000) return ones[Math.floor(num / 100)] + " Hundred" + (num % 100 ? " " + this.numberToWords(num % 100) : "");
    if (num < 1000000) return this.numberToWords(Math.floor(num / 1000)) + " Thousand" + (num % 1000 ? " " + this.numberToWords(num % 1000) : "");
    return num.toString();
  }

  render() {
    const { billNumber, billName, date, quantity, totalCost } = this.state;
    const qty = Number(quantity) || 0;
    const total = Number(totalCost) || 0;
    const discounted = this.getDiscountedAmount(total);
    const category = this.getCategory(total);
    const categoryColor = category === "A" ? "#27ae60" : category === "B" ? "#f39c12" : category === "C" ? "#c0392b" : "#555";

    return (
      <div style={containerStyle}>
        <div style={cardStyle}>
          <h2 style={{ textAlign: "center", color: "#2c3e50", marginBottom: "25px" }}>🧾 Bill Information</h2>

          <div style={flexPanelStyle}>
            {/* Input Panel - Left */}
            <div style={inputPanelStyle}>
              <label style={labelStyle}>Bill Number:</label>
              <input type="text" name="billNumber" value={billNumber} onChange={this.handleChange} style={inputStyle} />

              <label style={labelStyle}>Bill Name (Vendor):</label>
              <input type="text" name="billName" value={billName} onChange={this.handleChange} style={inputStyle} />

              <label style={labelStyle}>Date:</label>
              <input type="date" name="date" value={date} onChange={this.handleChange} style={inputStyle} />

              <label style={labelStyle}>Quantity:</label>
              <input type="number" name="quantity" value={quantity} onChange={this.handleChange} style={inputStyle} />

              <label style={labelStyle}>Total Cost:</label>
              <input type="number" name="totalCost" value={totalCost} onChange={this.handleChange} style={inputStyle} />
            </div>

            {/* Output Panel - Right */}
            <div style={outputPanelStyle}>
              <p><b>Bill Number:</b> <span style={{ color: "#2980b9" }}>{billNumber || "-"}</span></p>
              <p><b>Bill Name (Vendor):</b> <span style={{ color: "#2980b9" }}>{billName || "-"}</span></p>
              <p><b>Date:</b> <span style={{ color: "#2980b9" }}>{date}</span></p>
              <p><b>Quantity:</b> <span style={{ color: "#16a085" }}>{qty}</span> ({this.numberToWords(qty)})</p>
              <p>
                <b>Total Cost:</b> <span style={{ color: "#c0392b" }}>₹{total}</span> ({this.numberToWords(total)}) <DisplayRupees amount={total} />
              </p>
              <p>
                <b>Discounted Cost (10% off):</b> <span style={{ color: "#8e44ad" }}>₹{discounted.toFixed(2)}</span> ({this.numberToWords(Math.round(discounted))}) <DisplayRupees amount={Math.round(discounted)} />
              </p>
              <p>
                <b>Category:</b> <span style={{ color: categoryColor, fontWeight: "bold", fontSize: "18px" }}>{category}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

// Styles
const containerStyle = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  minHeight: "100vh",
  backgroundColor: "#f0f4f7",
  padding: "10px",
};

const cardStyle = {
  width: "100%",
  maxWidth: "1200px",
  height: "80vh",
  backgroundColor: "#ffffff",
  borderRadius: "15px",
  padding: "25px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
  display: "flex",
  flexDirection: "column",
};

const flexPanelStyle = {
  display: "flex",
  gap: "20px",
  flex: 1,
};

const inputPanelStyle = {
  flex: 1,
  backgroundColor: "#f9f9f9",
  padding: "25px",
  borderRadius: "10px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
};

const outputPanelStyle = {
  flex: 1,
  backgroundColor: "#fefefe",
  padding: "25px",
  borderRadius: "10px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
};

const labelStyle = {
  fontWeight: "bold",
  color: "#34495e",
  display: "block",
  marginBottom: "5px",
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  borderRadius: "8px",
  border: "1px solid #bdc3c7",
  fontSize: "14px",
};

export default BillInfo;
