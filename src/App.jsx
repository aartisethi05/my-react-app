import { useState } from 'react'
import './App.css'
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';

function App() {

  return (
    <>
    
      <div>
      
<AccordianClass number={1}></AccordianClass>
<AccordianClass number={2}></AccordianClass>
<AccordianClass number={3}></AccordianClass>
      </div>
    </>
  )
}
export function AccordianClass({number}) {
  const [count, setCount] = useState(number)
  
  return (
    <>
    
      <div>
           <Accordion >
        <AccordionSummary
          //expandIcon={<ExpandMoreIcon />}
          aria-controls="panel1-content"
          id="panel1-header"
        >
          <Typography component="span">Accordion Title {count}</Typography>
        </AccordionSummary>
        <AccordionDetails>
         Accordian body {count} is here  bchbjhbhjcbhjbcjhwebjhcbwehjbwjehbhjwehrf
        </AccordionDetails>
      </Accordion>
     

      </div>
    </>
  )
}
export default App
