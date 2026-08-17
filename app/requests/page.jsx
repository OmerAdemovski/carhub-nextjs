"use client";

import { useEffect, useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function RequestsPage() {
  const [requests, setRequests] = useState([]);
  const [selectedFilter, setSelectedFilter] = useState("All");

  useEffect(() => {
    const loadTimer = window.setTimeout(() => {
      try {
        const savedRequests = JSON.parse(
          localStorage.getItem("carhubRequests") || "[]"
        );
        setRequests(Array.isArray(savedRequests) ? savedRequests : []);
      } catch {
        setRequests([]);
      }
    }, 0);

    return () => window.clearTimeout(loadTimer);
  }, []);

  const filteredRequests = requests.filter((request) => {
    return selectedFilter === "All" || request.type === selectedFilter;
  });

  function saveRequests(updatedRequests) {
    setRequests(updatedRequests);
    localStorage.setItem("carhubRequests", JSON.stringify(updatedRequests));
  }

  function deleteRequest(requestId) {
    const updatedRequests = requests.filter(
      (request) => request.id !== requestId
    );
    saveRequests(updatedRequests);
  }

  function clearAllRequests() {
    const shouldClear = window.confirm(
      "Are you sure you want to clear all demonstration requests?"
    );

    if (shouldClear) {
      saveRequests([]);
    }
  }

  function formatMoney(amount) {
    return Number(amount).toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }

  return (
    <>
      <Header />
      <main className="inner-page requests-page">
        <div className="page-intro">
          <p className="eyebrow">Browser storage</p>
          <h1>Demonstration requests</h1>
          <p>
            These requests are stored only in this browser on this device.
            They are not sent to a server, dealer, bank, or credit service.
          </p>
        </div>

        <div className="request-actions">
          <div className="request-filters" aria-label="Filter requests">
            <button
              className={selectedFilter === "All" ? "active" : ""}
              onClick={() => setSelectedFilter("All")}
            >
              All Requests
            </button>
            <button
              className={selectedFilter === "Buy" ? "active" : ""}
              onClick={() => setSelectedFilter("Buy")}
            >
              Buy Requests
            </button>
            <button
              className={selectedFilter === "Lease" ? "active" : ""}
              onClick={() => setSelectedFilter("Lease")}
            >
              Lease Requests
            </button>
          </div>

          {requests.length > 0 && (
            <button className="clear-requests" onClick={clearAllRequests}>
              Clear All Requests
            </button>
          )}
        </div>

        {filteredRequests.length === 0 ? (
          <p className="models-message">No demonstration requests saved</p>
        ) : (
          <div className="saved-request-list">
            {filteredRequests.map((request) => (
              <article className="saved-request-card" key={request.id}>
                <div className="saved-request-heading">
                  <span className={`request-type ${request.type.toLowerCase()}`}>
                    {request.type}
                  </span>
                  <button onClick={() => deleteRequest(request.id)}>
                    Delete
                  </button>
                </div>

                <h2>{request.brand} {request.model}</h2>
                <dl className="request-details">
                  <div><dt>Request ID</dt><dd>{request.id}</dd></div>
                  <div><dt>Request type</dt><dd>{request.type}</dd></div>
                  <div><dt>Car price</dt><dd>${formatMoney(request.price)}</dd></div>
                  <div><dt>Customer name</dt><dd>{request.fullName}</dd></div>
                  <div><dt>Email</dt><dd>{request.email}</dd></div>
                  <div><dt>Phone</dt><dd>{request.phone}</dd></div>
                  <div>
                    <dt>Submission date</dt>
                    <dd>{new Date(request.date).toLocaleString()}</dd>
                  </div>

                  {request.type === "Lease" && (
                    <>
                      <div><dt>Lease term</dt><dd>{request.leaseTerm} months</dd></div>
                      <div><dt>Credit category</dt><dd>{request.creditCategory}</dd></div>
                      <div>
                        <dt>Estimated monthly payment</dt>
                        <dd>${formatMoney(request.monthlyPayment)}</dd>
                      </div>
                      <div>
                        <dt>Estimated total</dt>
                        <dd>${formatMoney(request.estimatedTotal)}</dd>
                      </div>
                    </>
                  )}
                </dl>
              </article>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
