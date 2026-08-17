# CarHub

CarHub is an educational car-catalogue application created by **Omer Ademovski**. It lets users explore premium Mercedes-Benz, BMW, and Audi vehicles, view detailed model information, and simulate buy or lease requests without completing a real transaction.

## Main Functionality

- Browse a catalogue of 45 cars from Mercedes-Benz, BMW, and Audi.
- Search the catalogue by brand or model name.
- Filter catalogue results by brand.
- Open an individual page for each car to view its image, price, description, year, body type, fuel type, transmission, and power.
- Complete simulated Buy and Lease request forms for a selected car.
- Calculate an educational lease estimate using a 24-, 36-, 48-, or 60-month term and a credit score from 300 to 850.
- Assign the entered score to a credit category (Poor, Fair, Good, Very Good, or Exceptional) and use that category when estimating the monthly payment and total lease cost.
- Store submitted Buy and Lease requests in the browser's `localStorage` under `carhubRequests`.
- Review saved requests, filter them by All, Buy, or Lease, delete individual requests, or clear all requests on the Requests page.
- Fetch Mercedes-Benz, BMW, and Audi model data on the server from the [NHTSA Vehicle API](https://vpic.nhtsa.dot.gov/api/) and search the returned model directory.
- Use a demonstration contact form that displays a success state without sending or storing the entered information.

## Technologies Used

- Next.js 16 with the App Router
- React 19
- JavaScript and JSX
- CSS
- Next.js server components and client components
- Browser Web Storage API (`localStorage`)
- NHTSA Vehicle API
- Next.js `Image` and `Link` components
- ESLint

## Application Routes

| Route | Description |
| --- | --- |
| `/` | Home page and searchable, brand-filterable 45-car catalogue |
| `/about` | Information about the CarHub project |
| `/cars/[id]` | Individual car details plus Buy and Lease simulations; valid catalogue IDs are 1–45 |
| `/models` | Server-fetched NHTSA model directory with client-side search |
| `/requests` | Saved request list with All, Buy, and Lease filters and deletion controls |
| `/contact` | Demonstration contact form |

The home-page catalogue can also be linked directly with `/#catalogue`.

## Installation and Development

Install the project dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in a browser.

## Production Build

Create an optimized production build with:

```bash
npm run build
```

## Educational Simulation Disclaimer

CarHub is a learning project. Catalogue prices, lease estimates, credit categories, Buy requests, and Lease requests are educational simulations only. The application does not sell or lease vehicles, make credit decisions, perform credit checks, provide financing offers, process payments, or send requests to a dealer, bank, or credit service. Submitted requests remain only in `localStorage` in the current browser and should use fictional test information.

## Image Credits

Car catalogue images are appropriately licensed photographs sourced from
[Wikimedia Commons](https://commons.wikimedia.org/). Each local image uses a
descriptive filename for its matching vehicle model. Copyright and license
details remain available on the original Wikimedia Commons file pages.
