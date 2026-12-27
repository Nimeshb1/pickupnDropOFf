
import './App.css';

import Home from './component/Home';
import { BrowserRouter, Route, Routes } from "react-router";
import Services from './component/Service';
import Navbar from './component/Navbar';
import Pricing from './component/Pricing';
import Footer from './component/footer';
import './footer.css';
import './Pricing.css'
import'./Thankyou.css'


function App() {
  return (
    <>
        <BrowserRouter>
        <Navbar/>
 <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/services" element={<Services />} />
  <Route path="/pricing" element={<Pricing />} />
</Routes>
<Footer/>
        </BrowserRouter>
    </>
    
  );
}

export default App;
