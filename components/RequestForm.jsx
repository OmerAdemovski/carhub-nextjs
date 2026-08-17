"use client";

import { useState } from "react";

const termMultipliers = {
  24: 1.15,
  36: 1.0,
  48: 0.92,
  60: 0.88,
};

function getCreditDetails(score) {
  if (score >= 800) return { category: "Exceptional", multiplier: 0.9 };
  if (score >= 740) return { category: "Very Good", multiplier: 0.95 };
  if (score >= 670) return { category: "Good", multiplier: 1.0 };
  if (score >= 580) return { category: "Fair", multiplier: 1.15 };
  return { category: "Poor", multiplier: 1.3 };
}

export default function RequestForm({ requestType, car }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [leaseTerm, setLeaseTerm] = useState("36");
  const [creditScore, setCreditScore] = useState("");
  const [confirmationId, setConfirmationId] = useState(null);
  const [formError, setFormError] = useState("");

  const scoreNumber = Number(creditScore);
  const scoreIsValid =
    creditScore !== "" && scoreNumber >= 300 && scoreNumber <= 850;
  const creditDetails = scoreIsValid ? getCreditDetails(scoreNumber) : null;
  const baseMonthlyLease = car.monthlyLease || car.price / 60;
  const termMultiplier = termMultipliers[leaseTerm];
  const adjustedMonthlyLease = creditDetails
    ? baseMonthlyLease * creditDetails.multiplier * termMultiplier
    : 0;
  const estimatedTotal = adjustedMonthlyLease * Number(leaseTerm);
  const formattedPrice = car.price.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  function handleSubmit(event) {
    event.preventDefault();
    setFormError("");
    setConfirmationId(null);

    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setFormError("Please complete all required customer fields.");
      return;
    }

    if (requestType === "Lease" && !creditDetails) {
      setFormError("Enter a credit score from 300 to 850 before submitting.");
      return;
    }

    const requestId = Date.now();
    let newRequest;

    if (requestType === "Lease") {
      newRequest = {
        id: requestId,
        type: "Lease",
        carId: car.id,
        brand: car.brand,
        model: car.model,
        price: car.price,
        leaseTerm: leaseTerm,
        creditCategory: creditDetails.category,
        monthlyPayment: adjustedMonthlyLease,
        estimatedTotal: estimatedTotal,
        fullName: fullName,
        email: email,
        phone: phone,
        date: new Date().toISOString(),
      };
    } else {
      newRequest = {
        id: requestId,
        type: "Buy",
        carId: car.id,
        brand: car.brand,
        model: car.model,
        price: car.price,
        fullName: fullName,
        email: email,
        phone: phone,
        date: new Date().toISOString(),
      };
    }

    try {
      const savedRequests = JSON.parse(
        localStorage.getItem("carhubRequests") || "[]"
      );
      const requestList = Array.isArray(savedRequests) ? savedRequests : [];
      requestList.push(newRequest);
      localStorage.setItem("carhubRequests", JSON.stringify(requestList));

      setConfirmationId(requestId);
      setFullName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch {
      setFormError("The request could not be saved in this browser.");
    }
  }

  return (
    <section className="request-card">
      <p className="eyebrow">Demonstration only</p>
      <h2>{requestType} request</h2>
      <p>
        Use fictional test information only. Requests stay in this browser and
        do not create a real order.
      </p>

      {confirmationId && (
        <p className="success-message" role="status">
          Your demonstration request was saved. Request ID: {confirmationId}
        </p>
      )}

      {formError && (
        <p className="form-error" role="alert">
          {formError}
        </p>
      )}

      <div className="request-car-summary">
        <p><strong>Selected car:</strong> {car.brand} {car.model}</p>
        <p><strong>Car price:</strong> ${formattedPrice}</p>
      </div>

      {requestType === "Lease" && (
        <div className="lease-calculator">
          <h3>Educational lease estimate</h3>
          <p>
            <strong>Base monthly lease:</strong> ${baseMonthlyLease.toFixed(2)}
          </p>

          <label htmlFor={`lease-term-${car.id}`}>Lease duration</label>
          <select
            id={`lease-term-${car.id}`}
            value={leaseTerm}
            onChange={(event) => setLeaseTerm(event.target.value)}
          >
            <option value="24">24 months</option>
            <option value="36">36 months</option>
            <option value="48">48 months</option>
            <option value="60">60 months</option>
          </select>

          <label htmlFor={`credit-score-${car.id}`}>Credit score</label>
          <input
            id={`credit-score-${car.id}`}
            type="number"
            min="300"
            max="850"
            value={creditScore}
            onChange={(event) => setCreditScore(event.target.value)}
            placeholder="300 to 850"
          />

          {scoreIsValid ? (
            <div className="lease-results">
              <p><strong>Credit category:</strong> {creditDetails.category}</p>
              <p>
                <strong>Adjusted monthly payment:</strong>{" "}
                ${adjustedMonthlyLease.toFixed(2)}
              </p>
              <p>
                <strong>Estimated total:</strong> ${estimatedTotal.toFixed(2)}
              </p>
            </div>
          ) : (
            <p className="calculator-error" role="alert">
              Enter a credit score from 300 to 850 to see an estimate.
            </p>
          )}

          <p className="calculator-disclaimer">
            This calculator is an educational simulation only. It is not a
            real lease offer, credit check or approval.
          </p>
        </div>
      )}

      <form className="simple-form" onSubmit={handleSubmit}>
        <h3>Customer information</h3>

        <label htmlFor={`${requestType}-name-${car.id}`}>Full name</label>
        <input
          id={`${requestType}-name-${car.id}`}
          type="text"
          value={fullName}
          onChange={(event) => setFullName(event.target.value)}
          required
        />

        <label htmlFor={`${requestType}-email-${car.id}`}>Email address</label>
        <input
          id={`${requestType}-email-${car.id}`}
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <label htmlFor={`${requestType}-phone-${car.id}`}>Phone number</label>
        <input
          id={`${requestType}-phone-${car.id}`}
          type="tel"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          required
        />

        <label htmlFor={`${requestType}-message-${car.id}`}>
          Message (optional)
        </label>
        <textarea
          id={`${requestType}-message-${car.id}`}
          rows="4"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Tell us what you would like to know."
        />

        <button className="primary-button" type="submit">
          Save {requestType} Request
        </button>
      </form>
    </section>
  );
}
