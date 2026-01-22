import { Card } from "react-bootstrap";
import AppNav from "./components/AppNav";
import MovieCard from "./components/MovieCard";
import Welcome from "./components/Welcome";
import Aotimage from "./images/aot.jpg";
import Cypunk from "./images/cyber show.jpg";
import Jwick from "./images/john wick.jpg";
import Brunner from "./images/blade-runner-2049.webp"

function App() {
const cardStyle={
  height:"30rem",
objectFit:"cover"
}
  return (
    <div className="bg-dark min-vh-100">
      <AppNav />
      <Welcome
        title="🎥Movie.Verse"
        description="Your gateway to movies, series, and unforgettable stories."
      />

      <div className="container-fluid d-flex py-5 justify-content-center gap-4">
        <MovieCard title="Attack on Titan" description="TV show" rate={5}>
          <Card.Img style={cardStyle} variant="top" src={Aotimage} />
        </MovieCard>

        <MovieCard title="cyberpunk 2077" description="TV show" rate="4">
          <Card.Img style={cardStyle} variant="top" src={Cypunk} />
        </MovieCard>

        <MovieCard title="Blade runner 2049" description="Movie" rate="5">
          <Card.Img style={cardStyle} variant="top" src={Brunner} />
        </MovieCard>

        <MovieCard title="John Wick" description="Movie" rate="4">
          <Card.Img style={cardStyle} variant="top" src={Jwick} />
        </MovieCard>
      </div>
    </div>
  );}

export default App;
