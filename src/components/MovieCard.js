import React from "react";
import { Button, Card, CardFooter } from "react-bootstrap";
import ReactStars from "react-stars";


const MovieCard = (props) => {
  
  return (
    <Card style={{ width: "18rem" }}>
      {props.children}
      <Card.Body>
        <Card.Title>{props.title}</Card.Title>
        <Card.Text>{props.description}</Card.Text>
        <ReactStars value={props.rate} count={5} size={24} color2={"#ffd700"} half={false} edit={false} />
        <CardFooter className="d-flex justify-content-center gap-3">
          <Button variant="dark">Trailer</Button>
          <Button variant="outline-dark">Watch now</Button>
        </CardFooter>
      </Card.Body>
    </Card>
  );
};

export default MovieCard;
