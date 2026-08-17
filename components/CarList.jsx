import Link from "next/link";
import Image from "next/image";

export default function CarList({ filteredCars }) {
  if (filteredCars.length === 0) {
    return <p className="no-cars">No cars match your search.</p>;
  }

  return (
    <div className="car-list">
      {/* map() creates one card for every car in the filtered array. */}
      {filteredCars.map((car) => (
        <article className="car-card" key={car.id}>
          <Image
            src={car.image}
            alt={`${car.brand} ${car.model}`}
            width={900}
            height={600}
          />
          <div className="car-info">
            <p className="car-brand">{car.brand}</p>
            <h4>{car.model}</h4>
            <div className="car-meta">
              <span>{car.year}</span>
              <span>{car.fuel}</span>
              <span>{car.body}</span>
            </div>
            <p>{car.shortDescription}</p>
            <div className="car-card-footer">
              <strong>${car.price.toLocaleString()}</strong>
              <Link href={`/cars/${car.id}`}>View details</Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
