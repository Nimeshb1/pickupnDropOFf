import React from "react";


const Footer = () => {
    const services = [
  {
   
    icon: "bi-airplane",
    title: "Airport transfers",
    description: "Door-to-door for T1, T2 and T3. Flight tracking included."
  },
  {
    icon: "bi-suitcase-lg-fill",
    title: "Cruise terminal transfers",
    description: "Rides to Circular Quay's Overseas Passenger Terminal and White Bay."
  },
  {
    icon: "bi-briefcase",
    title: "Corporate & business",
    description: "Executive rides with monthly invoicing and itemised receipts."
  },
  {
    icon: "bi-truck",
    title: "Group & minibus",
    description: "Transfers for up to 11 passengers. Luggage trailers available."
  },
  {
    icon: "bi-moon-stars",
    title: "Early morning & late night",
    description: "Pick-ups for early departures and late arrivals, 24/7."
  },
  {
    icon: "bi-building",
    title: "Hotel transfers",
    description: "Direct rides to Sydney CBD and airport-precinct hotels."
  },
  {
    icon: "bi-geo-alt",
    title: "Point-to-point transfers",
    description: "From one Sydney address to another, with a fixed fare."
  }
];
  return (
    <>  
    


      {/* FOOTER */}
      <div style={{marginTop:"50px"}}>
         <footer className="services-footer">
        <div className="footer-content">

          <div>
            <h6>PickUp n Drop Off</h6>

            <p>
              Auburn NSW 2194&nbsp; · &nbsp;
              ABN 000 000 0000&nbsp; · &nbsp;
              BSP-0000
            </p>
          </div>

          <div className="footer-contact">
            <a href="tel:0411667860">
              0452 207 431
            </a>

            <a href="mailto:info@ramsairporttransfer.com.au">
              Anishdani11@gmail.com
            </a>
          </div>

        </div>
      </footer>
      </div>
     </>
  )
}

export default Footer