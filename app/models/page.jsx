import Header from "../../components/Header";
import ServerModelsList from "../../components/ServerModelsList";
import Footer from "../../components/Footer";

export const metadata = {
  title: "Server Models | CarHub",
  description: "Vehicle model information fetched from the NHTSA Vehicle API.",
};

export const dynamic = "force-dynamic";

const modelUrls = [
  "https://vpic.nhtsa.dot.gov/api/vehicles/GetModelsForMake/mercedes-benz?format=json",
  "https://vpic.nhtsa.dot.gov/api/vehicles/GetModelsForMake/bmw?format=json",
  "https://vpic.nhtsa.dot.gov/api/vehicles/GetModelsForMake/audi?format=json",
];

export default async function ModelsPage() {
  let models = [];
  let hasError = false;

  try {
    const responses = await Promise.all(
      modelUrls.map((url) => fetch(url, { cache: "no-store" }))
    );

    responses.forEach((response) => {
      if (!response.ok) {
        throw new Error("The NHTSA API request failed.");
      }
    });

    const [mercedesData, bmwData, audiData] = await Promise.all(
      responses.map((response) => response.json())
    );

    const mercedesModels = mercedesData.Results || [];
    const bmwModels = bmwData.Results || [];
    const audiModels = audiData.Results || [];
    const allResults = [...mercedesModels, ...bmwModels, ...audiModels];

    models = allResults.map((model, index) => ({
      id: `${model.Make_ID}-${model.Model_ID}-${index}`,
      brand: model.Make_Name,
      model: model.Model_Name,
    }));
  } catch (error) {
    console.error("Unable to load NHTSA models:", error);
    hasError = true;
  }

  return (
    <>
      <Header />
      <main className="inner-page">
        <div className="page-intro">
          <p className="eyebrow">Live model directory</p>
          <h1>Server-fetched vehicle models</h1>
          <p>
            Model information on this page is fetched on the server from the
            NHTSA Vehicle API.
          </p>
        </div>

        {hasError ? (
          <p className="models-message" role="alert">
            The model information is unavailable right now. Please try again
            later.
          </p>
        ) : (
          <ServerModelsList models={models} />
        )}
      </main>
      <Footer />
    </>
  );
}
