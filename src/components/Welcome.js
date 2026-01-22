import React from 'react'

const Welcome = (props) => {
  return (
    <div className="text-light d-flex flex-column container justify-content-center py-3 align-items-center border rounded-3 solid">
      <h1>{props.title}</h1>
      <p>{props.description}</p>
    </div>
  );
}

export default Welcome