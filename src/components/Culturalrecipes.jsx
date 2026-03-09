import React from "react";
import { Card } from "@mui/material"; // Assuming you're using MUI's Card

function Culturalrecipes({ imageSrc,altText, title }) {
  return (
    <div className="cardpart">
      <img src={imageSrc} alt={altText} />
      <Card className="card">
        <h4>{title}</h4>
      </Card>
    </div>
  );
}

export default Culturalrecipes;
