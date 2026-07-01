import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { useState } from "react";
import { Typography } from "@mui/material";

function App() {
  const [funFact, setfunFact] = useState("");
  const [facts, setFacts] = useState([]);

  const searchDogFunFact = () => {
    fetch(`https://dogapi.dog/api/v1/facts?number=${funFact}`)
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        setFacts(data.facts); // setting the array into state
      })
      // this error function is pretty standard so I will leave this here
      .catch((error) => console.error(error));
  };

  console.log(funFact);
  console.log(facts);
  // add a log to check your state
  return (
    <>
      <TextField
        label="Search"
        value={funFact}
        onChange={(event) => setfunFact(event.target.value)}
      />
      {/* Add a button to your page, here the button will trigger the fetch */}
      <Button onClick={searchDogFunFact}>Search</Button>
      {facts.map((fact) => (
        <Typography>{fact}</Typography>
      ))}
    </>
  );
}

export default App;
