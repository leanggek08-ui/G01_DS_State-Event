import { Carousel } from "./Carousel.jsx";
import { ALL_IMAGES } from "./imageData.js";

function App() {
  return (
    <>
      <header>
        <h1>Statue Game at PNV !</h1>
        <p>Browse images using the arrows</p>
      </header>
      <main>
        <Carousel images={ALL_IMAGES} />
      </main>
    </>
  );
}

export default App;