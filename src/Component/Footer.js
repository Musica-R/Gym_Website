import "../Stylesheet/Style.css"; // use ../ to go up one folder
import icon from "../Assets/Container.png";
import icon1 from "../Assets/Frame.png";
import { FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <div className='footer'>
      <div className="box">
        <div className="con1">
          <h1>FIT BELIVE</h1>
          <p>At FitBeLive, we believe fitness is more than just exercise — it’s a lifestyle. Our mission is to empower.</p>
          <img src={icon} alt="icon"  className="footerimage"/>
        </div>
        <div className="con2">
          <h3>Quick Links</h3>
          <ul className="footer-ul">
            <li>Home</li>
            <li>Category</li>
            <li>MemberShip</li>
            <li>Trainer</li>
            <li>Contact Us</li>
          </ul>

        </div>
        <div className="con3">
          <h3>Contact Us</h3>
          <ul className="footer-ul">
            <li><img src={icon1} alt="icon1" className='img1'/> +91 9876543210</li>
      
            <li> <FaEnvelope style={{color :"  #FFD100"}}/> info@fitbelive.com</li>
            <li>123 Sports Complex, Green</li>
            <li>Avenue,</li>
            <li>Mumbai, Maharashtra 400001</li>
          </ul>
        </div>
      </div>
    </div>
  )
}