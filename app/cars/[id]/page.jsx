"use client";

import { use } from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "../../../components/Header";
import RequestForm from "../../../components/RequestForm";
import Footer from "../../../components/Footer";
import { cars } from "../../page";

export default function CarDetailsPage({ params }) {
  const { id } = use(params);
  const car = cars.find((carItem) => carItem.id === Number(id));

  if (!car) {
    return (
      <>
        <Header />
        <main className="not-found">
          <h1>Car not found</h1>
          <p>The car you requested is not in our catalogue.</p>
          <Link className="primary-button" href="/#catalogue">
            Return to catalogue
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  const carName = `${car.brand} ${car.model}`;

  return (
    <>
      <Header />
      <main>
        <section className="car-details">
          <Link className="back-link" href="/#catalogue">
            ← Back to all cars
          </Link>

          <div className="details-layout">
            <Image
              src={car.image}
              alt={carName}
              width={1200}
              height={800}
              priority
            />
            <div className="details-info">
              <p className="eyebrow">{car.brand}</p>
              <h1>{car.model}</h1>
              <p className="details-description">{car.shortDescription}</p>
              <p className="details-price">${car.price.toLocaleString()}</p>

              <dl className="spec-list">
                <div><dt>Year</dt><dd>{car.year}</dd></div>
                <div><dt>Body</dt><dd>{car.body}</dd></div>
                <div><dt>Fuel</dt><dd>{car.fuel}</dd></div>
                <div><dt>Transmission</dt><dd>{car.transmission}</dd></div>
                <div><dt>Power</dt><dd>{car.power}</dd></div>
              </dl>

              <p className="demo-note">
                Catalogue prices are examples. CarHub does not sell or lease
                real vehicles.
              </p>
            </div>
          </div>
        </section>

        <section className="request-section">
          <div className="section-heading">
            <p className="eyebrow">Try the forms</p>
            <h2>Choose a demonstration request</h2>
          </div>
          <div className="request-grid">
            <RequestForm requestType="Buy" car={car} />
            <RequestForm requestType="Lease" car={car} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
