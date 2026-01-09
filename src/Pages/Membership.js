import ElitePlan from "../Component/Elite Plan";
import PlanCard from "../Component/Plancard";
import PremiumPlan from "../Component/Premium Plan";
import Profile from "../Component/Profile";
import "../Stylesheet/Style.css";
import { FaStar } from "react-icons/fa";

export default function Membership() {
  return (
    <div className='Membership'>

      <section className="member">
        <h2>Choose Your Membership</h2>
        <p>Flexible Plan To Fit Your Goal Start 14  Days Free Trails</p>

        <div className="member-box">

          <div className="member-par">
           <PlanCard />
          <PremiumPlan />
         <ElitePlan />
           
          </div>

        </div>
      </section>

      <section className="member2">

        <div className="memberbox">
          <h3>What Our Members Says</h3>
          <p className="memberp">From beginners to pros, everyone finds motivation, support, and real transformation here.</p>
         
        
          <div className="member-box-con">

            <div className="membox1">
              <fieldset>
                <legend>“</legend>
                <Profile />
                <FaStar style={{ color: "#FFD100" }} /> <FaStar style={{ color: "#FFD100" }} /> <FaStar style={{ color: "#FFD100" }} /> <FaStar style={{ color: "#FFD100" }} />
                <div className="legend-p">
                <p className="l-p">“The best gym experience I’ve ever
                   had — friendly trainers and top-notch equipment The best gym experience
                    I’ve ever had — friendly trainers and top-notch equipment!”</p>
                    </div>
              </fieldset>
            </div>

            <div className="membox1">
              <fieldset>
                <legend>“</legend>
                <Profile />
                <FaStar style={{ color: "#FFD100" }} /> <FaStar style={{ color: "#FFD100" }} />   <FaStar style={{ color: "#FFD100" }} /> <FaStar style={{ color: "#FFD100" }} />
                <div className="legend-p">
                <p className="l-p">“The best gym experience I’ve ever
                   had — friendly trainers and top-notch equipment The best gym experience
                    I’ve ever had — friendly trainers and top-notch equipment!”</p>
                    </div>
              </fieldset>
            </div>
            <div className="membox1">
              <fieldset>
                <legend>“</legend>
                <Profile />
                <FaStar style={{ color: "#FFD100" }} /> <FaStar style={{ color: "#FFD100" }} />   <FaStar style={{ color: "#FFD100" }} /> <FaStar style={{ color: "#FFD100" }} />
                 <div className="legend-p">
                <p className="l-p">“The best gym experience I’ve ever
                   had — friendly trainers and top-notch equipment The best gym experience
                    I’ve ever had — friendly trainers and top-notch equipment!”</p>
                    </div>
              </fieldset>
            </div>
            <div className="membox1">
              <fieldset>
                <legend>“</legend>
                <Profile />
                <FaStar style={{ color: "#FFD100" }} /> <FaStar style={{ color: "#FFD100" }} />   <FaStar style={{ color: "#FFD100" }} /> <FaStar style={{ color: "#FFD100" }} />
                 <div className="legend-p">
                <p className="l-p">“The best gym experience I’ve ever
                   had — friendly trainers and top-notch equipment The best gym experience
                    I’ve ever had — friendly trainers and top-notch equipment!”</p>
                    </div>
              </fieldset>
            </div>


          </div>




        </div>

      </section>

    </div>
  )
}
