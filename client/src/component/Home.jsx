
import { useRef, useState } from 'react';
import img2 from '../img/Sydney vehicle photography.png'
import emailjs from '@emailjs/browser';
import Spinner from 'react-bootstrap/Spinner';

const Home = () => {
  const [form, setForm] = useState({})
  const FomRef = useRef()
  const [show, setShow] = useState(true)
  const [isloading, setisloading] = useState(false)
  const publickKey = process.env.REACT_APP_PUBLIC_KEY
  const servicekey = process.env.REACT_APP_SERVICE_ID
  const tamplateKey=  process.env.REACT_APP_TEMPLATE_ID


const handelOnChange =(e) =>{
const {name, value} = e.target


setForm({...form, [name]:value , 'adminemail':"anishdani11@gmail.com"})
}
 
const handelOnclick = () =>{
   setShow(false)
}
 
  const sendEmail = async(e) =>{
 e.preventDefault();
 try {
    setisloading(true)
  setShow(false)

   const response = await emailjs.send(servicekey,tamplateKey, form,{publicKey:publickKey});
   
   if(response.status === 200){
console.log('Email sent successfully!')
setisloading(false)
   }else{
    console.log('encounter some proble!!')
   }



 } catch (error) {
   console.error('Error sending email ', error);
 }

  }


  
  return (
    <><div className="website">




      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="container">
          <div className="row g-4 align-items-stretch">

            {/* LEFT SIDE */}
            <div className="col-lg-6">
              <div className="hero-left">

                <div className="hero-content">
                  <span className="hero-label">
                    PRIVATE TRANSFERS / AUSTRALIA
                  </span>

                  <h1>
                    Reliable pickup
                    <br />
                    and drop-off
                  </h1>

                  <p>
                    Convenient door-to-door transport.
                    <br />
                    Fixed fares, reliable service, day or night.
                  </p>
                </div>

                {/* ADD YOUR OWN IMAGE HERE */}
                <div className="hero-image">
                <img src={img2} alt="" />
                  <div className="image-placeholder">
             
                 
                  </div>
                </div>

              </div>
            </div>


            {/* RIGHT SIDE - BOOKING FORM */}
         <div className="col-lg-6" id="quote">
          {show === true ?    <div className="booking-card">

                <div className="booking-heading">
                  <div>
                    <h2>Get a free quote</h2>
                    <p>Tell us about your trip and we'll send you a fixed fare.</p>
                  </div>

                  <span className="no-payment">
                    ESTIMATE No Payment Required
                  </span>
                </div>


                {/* TRIP TYPE */}
                <div className="trip-options mb-3">
                  <label className="trip-option active">
                    <input
                      type="radio"
                      name="tripType"
                      value='OneWay'
                      onChange={handelOnChange}
                    />
                    One way
                  </label>

                  <label className="trip-option">
                    <input
                      type="radio"
                      name="tripType"
                      value='retured'
                      onChange={handelOnChange}
                    />
                    Return trip
                  </label>
                </div>


                <form ref={FomRef} onSubmit={sendEmail}>

                  <div className="row g-2">

                    {/* PICKUP */}
                    <div className="col-md-6">
                      <label className="form-label">
                        Pick-up location
                      </label>
                      <input
                      name='pickup'
                        type="text"
                        className="form-control"
                        placeholder="Select or enter address"
                        required
                         onChange={handelOnChange}
                      />
                    </div>

                    {/* DROPOFF */}
                    <div className="col-md-6">
                      <label className="form-label">
                        Drop-off location
                      </label>
                      <input
                      name='dropoff'
                        type="text"
                        className="form-control"
                        placeholder="Select or enter address"
                        required
                              onChange={handelOnChange}
                      />
                    </div>

                    {/* DATE */}
                    <div className="col-md-6">
                      <label className="form-label">
                        Pick-up date
                      </label>
                      <input
                      name='date'
                        type="date"
                        className="form-control"
                        required
                              onChange={handelOnChange}
                      />
                    </div>

                    {/* TIME */}
                    <div className="col-md-6">
                      <label className="form-label">
                        Pick-up time
                      </label>
                      <input
                      name='time'
                        type="time"
                        className="form-control"
                        required
                              onChange={handelOnChange}
                      />
                    </div>

                    {/* PASSENGERS */}
                    <div className="col-md-6"       onChange={handelOnChange}>
                      <label className="form-label">
                        Passengers
                      </label>
                      <select className="form-select" name="passanger" required >
                        <option value="" >Select number</option>
                        {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                          <option key={n} value={n}>{n}</option>
                        ))}
                      </select>
                    </div>

                    {/* LUGGAGE */}
                    <div className="col-md-6"       onChange={handelOnChange}>
                      <label className="form-label">
                        Luggage
                      </label>
                      <select className="form-select"name="luggage">
                        <option value="" >Select number of bags</option>
                        {[0, 1, 2, 3, 4, 5, 6].map((n) => (
                          <option key={n} value={n}>{n}</option>
                        ))}
                      </select>
                    </div>

                    {/* NAME */}
                    <div className="col-md-6">
                      <label className="form-label">
                        Full name
                      </label>
                      <input
                      name='fullname'
                        type="text"
                        className="form-control"
                        placeholder="Your name"
                        required
                              onChange={handelOnChange}
                      />
                    </div>

                    {/* PHONE */}
                    <div className="col-md-6">
                      <label className="form-label">
                        Mobile number
                      </label>
                      <input
                      name='mobile'
                        type="tel"
                        className="form-control"
                        placeholder="04XX XXX XXX"
                        required
                              onChange={handelOnChange}
                      />
                    </div>

                    {/* EMAIL */}
                    <div className="col-md-6">
                      <label className="form-label">
                        Email address
                      </label>
                      <input
                      name='email'
                        type="email"
                        className="form-control"
                        placeholder="you@example.com"
                        required
                              onChange={handelOnChange}
                      />
                    </div>

                    {/* EXTRAS */}
                    <div className="col-md-6">
                      <label className="form-label">
                        Trip extras
                      </label>
                      <input
                      name='tripextra'
                        type="text"
                        className="form-control"
                        placeholder="Flight, child seats or notes"
                              onChange={handelOnChange}
                      />
                    </div>

                  </div>

                  <button type="submit" className="submit-quote"  >
                    Request my free quote
                    <i className="bi bi-arrow-right ms-2"></i>
                  </button>

                  <p className="form-note">
                    No obligation. Free cancellation up to 24 hours before pickup.
                  </p>

                </form>

              </div>:
               
               <div className="success-page">
                    {isloading === true ? <Spinner animation="border" role="status">
      <span className="visually-hidden">Loading...</span>
    </Spinner>: 
      <div className="success-card">
    
     <div className="success-icon">
          <i className="bi bi-check-lg"></i>
        </div>

        <span className="success-label">REQUEST SUBMITTED</span>

        <h1>Thank You!</h1>

        <h3>Your quote request has been received.</h3>

        <p>
          Thank you for choosing us. We have successfully received
          your request and our team will review your details.
          We will get back to you as soon as possible.
        </p>

        <div className="success-info">
          <i className="bi bi-envelope-check"></i>
          <span>
            Please keep an eye on your email or phone for an update
            regarding your quote.
          </span>
         

      
        </div>

        <button
          className="success-button" onClick={handelOnclick}
        >
          <i className="bi bi-arrow-repeat"></i>
          Request Another Quote
        </button>

    

        <div className="success-footer">
          Thank you for travelling with us!
        </div>
        </div>
 
        }
      
    </div>
    }    
            </div>
            

            
            
             
           

          </div>
        </div>
      </section>


      {/* TRUST INFORMATION */}
      <section className="trust-section" id="services">
        <div className="container">
          <div className="trust-bar">

            <div>
              <strong>24/7</strong>
              <span>Service</span>
            </div>

            <div>
              <strong>Australia</strong>
              <span>Wide Service</span>
            </div>

            <div>
              <strong>Reliable</strong>
              <span>Professional Drivers</span>
            </div>

            <div>
              <strong>Fixed</strong>
              <span>Upfront Fares</span>
            </div>

          </div>
        </div>
      </section>

    </div>
  
    </>
  )
}

export default Home