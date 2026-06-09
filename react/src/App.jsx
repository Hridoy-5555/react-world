import { Suspense } from "react";
import countries from "./component/countries/countries";
input countries from "./component/countries/countries";

const contriespromises = fetch('https://openapi.programming-hero.com/api/all')
  .then(response => response.json())
  
function App() {


  return (
    <>
    <Suspense fallback={<div>Loading...</div>}>
    <countries contriespromises={contriespromises}>

    </countries>
    </Suspense>
    </>
  );
}

export default App;