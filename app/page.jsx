"use client";

import { useState } from "react";
import Header from "../components/Header";
import About from "../components/About";
import Search from "../components/Search";
import BrandFilter from "../components/BrandFilter";
import CarList from "../components/CarList";
import Footer from "../components/Footer";

// The catalogue stays in this parent file, as requested in the project rules.
export const cars = [
  { id: 1, brand: "Mercedes-Benz", model: "A-Class", year: 2025, price: 38900, fuel: "Petrol", transmission: "Automatic", body: "Hatchback", power: "163 hp", image: "/cars/mercedes-a-class.jpg", shortDescription: "A compact luxury car with smart technology and everyday comfort." },
  { id: 2, brand: "Mercedes-Benz", model: "C-Class", year: 2025, price: 48900, fuel: "Petrol", transmission: "Automatic", body: "Sedan", power: "204 hp", image: "/cars/mercedes-c-class.jpg", shortDescription: "A refined sedan that balances comfort, quality, and performance." },
  { id: 3, brand: "Mercedes-Benz", model: "E-Class", year: 2025, price: 62900, fuel: "Hybrid", transmission: "Automatic", body: "Sedan", power: "313 hp", image: "/cars/mercedes-e-class.jpg", shortDescription: "An executive sedan with an elegant cabin and advanced technology." },
  { id: 4, brand: "Mercedes-Benz", model: "S-Class", year: 2025, price: 119900, fuel: "Hybrid", transmission: "Automatic", body: "Sedan", power: "449 hp", image: "/cars/mercedes-s-class.jpg", shortDescription: "The flagship luxury sedan, created for comfort and innovation." },
  { id: 5, brand: "Mercedes-Benz", model: "CLA Coupe", year: 2024, price: 44900, fuel: "Petrol", transmission: "Automatic", body: "Coupe", power: "190 hp", image: "/cars/mercedes-cla-coupe.jpg", shortDescription: "A sleek four-door coupe with expressive styling and a modern interior." },
  { id: 6, brand: "Mercedes-Benz", model: "GLA", year: 2025, price: 45900, fuel: "Petrol", transmission: "Automatic", body: "SUV", power: "163 hp", image: "/cars/mercedes-gla.jpg", shortDescription: "A city-friendly compact SUV with a raised driving position." },
  { id: 7, brand: "Mercedes-Benz", model: "GLC", year: 2025, price: 58900, fuel: "Hybrid", transmission: "Automatic", body: "SUV", power: "313 hp", image: "/cars/mercedes-glc.jpg", shortDescription: "A premium mid-size SUV built for smooth journeys and family life." },
  { id: 8, brand: "Mercedes-Benz", model: "GLE", year: 2025, price: 79900, fuel: "Diesel", transmission: "Automatic", body: "SUV", power: "269 hp", image: "/cars/mercedes-gle.jpg", shortDescription: "A spacious luxury SUV offering performance and long-distance comfort." },
  { id: 9, brand: "Mercedes-Benz", model: "EQS", year: 2025, price: 109900, fuel: "Electric", transmission: "Automatic", body: "Sedan", power: "360 hp", image: "/cars/mercedes-eqs.jpg", shortDescription: "A quiet electric luxury sedan with an aerodynamic shape." },
  { id: 10, brand: "Mercedes-Benz", model: "AMG GT", year: 2024, price: 139900, fuel: "Petrol", transmission: "Automatic", body: "Coupe", power: "585 hp", image: "/cars/mercedes-amg-gt.jpg", shortDescription: "A performance coupe engineered for speed, precision, and excitement." },
  { id: 11, brand: "Mercedes-Benz", model: "B-Class", year: 2024, price: 39900, fuel: "Petrol", transmission: "Automatic", body: "MPV", power: "163 hp", image: "/cars/mercedes-b-class.jpg", shortDescription: "A practical premium family car with flexible interior space." },
  { id: 12, brand: "Mercedes-Benz", model: "CLE Coupe", year: 2025, price: 65900, fuel: "Petrol", transmission: "Automatic", body: "Coupe", power: "258 hp", image: "/cars/mercedes-cle-coupe.jpg", shortDescription: "An elegant grand tourer for relaxed and enjoyable journeys." },
  { id: 13, brand: "Mercedes-Benz", model: "GLB", year: 2025, price: 49900, fuel: "Diesel", transmission: "Automatic", body: "SUV", power: "190 hp", image: "/cars/mercedes-glb.jpg", shortDescription: "A versatile compact SUV with room for busy family days." },
  { id: 14, brand: "Mercedes-Benz", model: "GLS", year: 2025, price: 109900, fuel: "Diesel", transmission: "Automatic", body: "SUV", power: "367 hp", image: "/cars/mercedes-gls.jpg", shortDescription: "A large seven-seat SUV with first-class comfort and presence." },
  { id: 15, brand: "Mercedes-Benz", model: "EQE SUV", year: 2025, price: 89900, fuel: "Electric", transmission: "Automatic", body: "SUV", power: "408 hp", image: "/cars/mercedes-eqe-suv.jpg", shortDescription: "A spacious electric SUV made for quiet, comfortable travel." },

  { id: 16, brand: "BMW", model: "1 Series", year: 2025, price: 36900, fuel: "Petrol", transmission: "Automatic", body: "Hatchback", power: "170 hp", image: "/cars/bmw-1-series.jpg", shortDescription: "A sporty premium hatchback with agile handling and a modern cabin." },
  { id: 17, brand: "BMW", model: "2 Series Coupe", year: 2025, price: 45900, fuel: "Petrol", transmission: "Automatic", body: "Coupe", power: "245 hp", image: "/cars/bmw-2-series-coupe.jpg", shortDescription: "A compact coupe that makes everyday driving feel special." },
  { id: 18, brand: "BMW", model: "3 Series", year: 2025, price: 49900, fuel: "Hybrid", transmission: "Automatic", body: "Sedan", power: "292 hp", image: "/cars/bmw-3-series.jpg", shortDescription: "A classic sports sedan with precise handling and everyday usability." },
  { id: 19, brand: "BMW", model: "4 Series Coupe", year: 2025, price: 57900, fuel: "Petrol", transmission: "Automatic", body: "Coupe", power: "245 hp", image: "/cars/bmw-4-series-coupe.jpg", shortDescription: "A bold two-door car with athletic proportions and responsive power." },
  { id: 20, brand: "BMW", model: "5 Series", year: 2025, price: 67900, fuel: "Hybrid", transmission: "Automatic", body: "Sedan", power: "299 hp", image: "/cars/bmw-5-series.jpg", shortDescription: "An executive sedan combining comfort with dynamic road manners." },
  { id: 21, brand: "BMW", model: "7 Series", year: 2025, price: 119900, fuel: "Hybrid", transmission: "Automatic", body: "Sedan", power: "489 hp", image: "/cars/bmw-7-series.jpg", shortDescription: "BMW's flagship sedan with generous space and leading technology." },
  { id: 22, brand: "BMW", model: "X1", year: 2025, price: 44900, fuel: "Petrol", transmission: "Automatic", body: "SUV", power: "170 hp", image: "/cars/bmw-x1.jpg", shortDescription: "A versatile compact SUV with a roomy interior and confident style." },
  { id: 23, brand: "BMW", model: "X3", year: 2025, price: 61900, fuel: "Hybrid", transmission: "Automatic", body: "SUV", power: "299 hp", image: "/cars/bmw-x3.jpg", shortDescription: "A balanced premium SUV made for families and enjoyable driving." },
  { id: 24, brand: "BMW", model: "X5", year: 2025, price: 89900, fuel: "Diesel", transmission: "Automatic", body: "SUV", power: "298 hp", image: "/cars/bmw-x5.jpg", shortDescription: "A luxurious SUV with a strong presence and flexible space." },
  { id: 25, brand: "BMW", model: "i4", year: 2025, price: 62900, fuel: "Electric", transmission: "Automatic", body: "Coupe", power: "340 hp", image: "/cars/bmw-i4.jpg", shortDescription: "An electric gran coupe with smooth acceleration and comfort." },
  { id: 26, brand: "BMW", model: "M4 Competition", year: 2024, price: 104900, fuel: "Petrol", transmission: "Automatic", body: "Coupe", power: "530 hp", image: "/cars/bmw-m4-competition.jpg", shortDescription: "A high-performance coupe with track-inspired engineering." },
  { id: 27, brand: "BMW", model: "X2", year: 2025, price: 47900, fuel: "Petrol", transmission: "Automatic", body: "SUV", power: "170 hp", image: "/cars/bmw-x2.jpg", shortDescription: "A compact SUV coupe with bold styling and useful space." },
  { id: 28, brand: "BMW", model: "X7", year: 2025, price: 112900, fuel: "Diesel", transmission: "Automatic", body: "SUV", power: "352 hp", image: "/cars/bmw-x7.jpg", shortDescription: "A luxurious seven-seat SUV designed for large adventures." },
  { id: 29, brand: "BMW", model: "i5", year: 2025, price: 74900, fuel: "Electric", transmission: "Automatic", body: "Sedan", power: "340 hp", image: "/cars/bmw-i5.jpg", shortDescription: "An all-electric executive sedan with comfort and instant response." },
  { id: 30, brand: "BMW", model: "Z4 Roadster", year: 2024, price: 59900, fuel: "Petrol", transmission: "Automatic", body: "Roadster", power: "258 hp", image: "/cars/bmw-z4-roadster.jpg", shortDescription: "An open-top sports car made for sunny and exciting drives." },

  { id: 31, brand: "Audi", model: "A1 Sportback", year: 2024, price: 31900, fuel: "Petrol", transmission: "Automatic", body: "Hatchback", power: "150 hp", image: "/cars/audi-a1-sportback.jpg", shortDescription: "A compact premium hatchback with crisp design and easy city driving." },
  { id: 32, brand: "Audi", model: "A3", year: 2025, price: 38900, fuel: "Petrol", transmission: "Automatic", body: "Sedan", power: "150 hp", image: "/cars/audi-a3.jpg", shortDescription: "A polished compact car with sharp styling and useful technology." },
  { id: 33, brand: "Audi", model: "A4", year: 2024, price: 46900, fuel: "Diesel", transmission: "Automatic", body: "Sedan", power: "204 hp", image: "/cars/audi-a4.jpg", shortDescription: "A premium sedan known for comfort and composed road behavior." },
  { id: 34, brand: "Audi", model: "A5 Sportback", year: 2025, price: 55900, fuel: "Petrol", transmission: "Automatic", body: "Coupe", power: "204 hp", image: "/cars/audi-a5-sportback.jpg", shortDescription: "Coupe-inspired looks meet useful five-door versatility." },
  { id: 35, brand: "Audi", model: "A6", year: 2025, price: 65900, fuel: "Diesel", transmission: "Automatic", body: "Sedan", power: "204 hp", image: "/cars/audi-a6.jpg", shortDescription: "An executive car with luxury, spacious seating, and clever technology." },
  { id: 36, brand: "Audi", model: "A8", year: 2025, price: 109900, fuel: "Hybrid", transmission: "Automatic", body: "Sedan", power: "462 hp", image: "/cars/audi-a8.jpg", shortDescription: "Audi's luxury flagship with quiet travel and quality materials." },
  { id: 37, brand: "Audi", model: "Q3", year: 2025, price: 43900, fuel: "Petrol", transmission: "Automatic", body: "SUV", power: "150 hp", image: "/cars/audi-q3.jpg", shortDescription: "A compact SUV with practical dimensions and premium details." },
  { id: 38, brand: "Audi", model: "Q5", year: 2025, price: 59900, fuel: "Diesel", transmission: "Automatic", body: "SUV", power: "204 hp", image: "/cars/audi-q5.jpg", shortDescription: "A refined family SUV with comfort and useful cargo space." },
  { id: 39, brand: "Audi", model: "Q7", year: 2025, price: 82900, fuel: "Diesel", transmission: "Automatic", body: "SUV", power: "286 hp", image: "/cars/audi-q7.jpg", shortDescription: "A spacious seven-seat luxury SUV ready for family trips." },
  { id: 40, brand: "Audi", model: "e-tron GT", year: 2025, price: 109900, fuel: "Electric", transmission: "Automatic", body: "Coupe", power: "585 hp", image: "/cars/audi-e-tron-gt.jpg", shortDescription: "An elegant electric grand tourer with instant power." },
  { id: 41, brand: "Audi", model: "A6 Avant", year: 2025, price: 68900, fuel: "Diesel", transmission: "Automatic", body: "Wagon", power: "204 hp", image: "/cars/audi-a6-avant.jpg", shortDescription: "A roomy premium wagon for business days and family weekends." },
  { id: 42, brand: "Audi", model: "Q2", year: 2024, price: 36900, fuel: "Petrol", transmission: "Automatic", body: "SUV", power: "150 hp", image: "/cars/audi-q2.jpg", shortDescription: "A small characterful SUV that feels at home in the city." },
  { id: 43, brand: "Audi", model: "Q8", year: 2025, price: 92900, fuel: "Diesel", transmission: "Automatic", body: "SUV", power: "286 hp", image: "/cars/audi-q8.jpg", shortDescription: "A flagship SUV coupe with dramatic design and a rich cabin." },
  { id: 44, brand: "Audi", model: "Q4 e-tron", year: 2025, price: 57900, fuel: "Electric", transmission: "Automatic", body: "SUV", power: "286 hp", image: "/cars/audi-q4-e-tron.jpg", shortDescription: "A practical electric SUV with generous space and quiet progress." },
  { id: 45, brand: "Audi", model: "RS 6 Avant", year: 2024, price: 139900, fuel: "Petrol", transmission: "Automatic", body: "Wagon", power: "630 hp", image: "/cars/audi-rs6-avant.jpg", shortDescription: "A powerful performance wagon with everyday practicality." },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("All");

  const filteredCars = cars.filter((car) => {
    const matchesSearch =
      car.brand.toLowerCase().includes(search.toLowerCase()) ||
      car.model.toLowerCase().includes(search.toLowerCase());
    const matchesBrand = brand === "All" || car.brand === brand;

    return matchesSearch && matchesBrand;
  });

  return (
    <>
      <Header />

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">Premium cars, clearly presented</p>
            <h1>Find a car that fits your next journey.</h1>
            <p>Explore 45 Mercedes-Benz, BMW, and Audi models in one simple catalogue.</p>
            <a className="primary-button" href="#catalogue">Explore Cars</a>
          </div>
        </section>

        <About />

        <section className="catalogue" id="catalogue">
          <div className="section-heading">
            <p className="eyebrow">Our collection</p>
            <h2>Browse the catalogue</h2>
            <p>Search by company or model, then use the brand filter to narrow the results.</p>
          </div>

          <div className="catalogue-tools">
            <Search search={search} setSearch={setSearch} />
            <BrandFilter brand={brand} setBrand={setBrand} />
          </div>

          <p className="result-count">Showing {filteredCars.length} of {cars.length} cars</p>
          <CarList filteredCars={filteredCars} />
        </section>
      </main>

      <Footer />
    </>
  );
}


