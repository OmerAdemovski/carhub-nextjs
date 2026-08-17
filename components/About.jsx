"use client";

import { useState } from "react";

export default function About() {
  const [showMore, setShowMore] = useState(false);

  return (
    <section className="about" id="about">
      <h2>About CarHub</h2>
      <p>
        CarHub is a simple demonstration showroom for exploring cars from
        Mercedes-Benz, BMW, and Audi.
      </p>

      {showMore && (
        <p>
          Search by company or model, filter by brand, open a car to see its
          details, and send a demonstration request. No real purchase or lease
          happens on this website.
        </p>
      )}

      <button onClick={() => setShowMore(!showMore)}>
        {showMore ? "Show Less" : "Show More"}
      </button>
    </section>
  );
}
