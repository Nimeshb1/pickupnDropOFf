import img from '../img/logo.png'
import { MdPermPhoneMsg } from "react-icons/md";


const Navbar = () => {
  return (
    <>      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg bg-white">
        <div className="container">

        <img src={img} alt="" height={70} path="/" className='navMobile'/>
          <div className="d-flex align-items-center gap-4">
             <a href="/" className="nav-link  d-md-block">
              Home
            </a>


            <a href="/services" className="nav-link  d-md-block">
              Services
            </a>
            <a href="/pricing" className="nav-link  d-md-block">
              Pricing
            </a>

             
<div className='animations '>
 <a href="tel:0411667860" className="phone-link " style={{color:'white',boxShadow:'0 1px 1px 0.1px #201f1f ', padding:"2px", borderRadius:'5px', backgroundColor:'#c8172e'}}>
         <lable><MdPermPhoneMsg /> 0452 207 431</lable>  
            </a>
            
</div>
 
    

            <a href="/" className="btn quote-nav d-none">
              Get a free quote
            </a>
          </div>

        </div>
      </nav></>
  )
}

export default Navbar