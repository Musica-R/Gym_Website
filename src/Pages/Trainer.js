import React from 'react'
import "../Stylesheet/Style.css";
import trainer1 from "../Assets/trainer.png";
import trainer2 from "../Assets/trainer2.png";
import trainer3 from "../Assets/trainer3.png";
import trainer4 from "../Assets/trainer4.png";

export default function Trainer() {

  const imageTrainer = [
    { images: trainer1 }, { images: trainer2 }, { images: trainer3 }, { images: trainer4 },];

  return (
    <div className="trainer-body">
      <section className="trainer">
        <h2>Our Gym Top Trainers</h2>
        <p>Our certified trainers are here to guide, motivate, and transform your fitness journey.</p>

        <div className="trainer-box">
       
          <div className="trainer-sub-box">

            {imageTrainer.map((item, index) => (

              <div key={index} className="t-s-b">
                <img src={item.images} alt='trainers' className="gyms" />
              </div>
            ))}
          </div>

        </div>

      </section>

      <section className="question-box">
        <h2>Frequently Asked Question</h2>

        <div className="question-flex">
        <div className="question-container">
          <div className="que-cont">
            <h3>Do you offer beginner-friendly programs?</h3>
            <p>Yes! We have personalized Beginner Plans with trainer guidance to help you start your fitness journey safely.</p>
          </div>
          <div className="que-cont">
            <h3> Is a personal trainer available?</h3>
            <p>Absolutely. Our certified trainers provide one-on-one coaching, workout plans, and nutrition guidance.</p>
          </div>
          <div className="que-cont">
            <h3> What types of memberships do you offer?</h3>
            <p>We offer Essential, Premium, and Elite membership plans to suit every fitness level and goal.</p>
          </div>
          <div className="que-cont">
            <h3> How can I sign up?</h3>
            <p>You can register online through our website or visit us in person to choose a plan and start your fitness journey.</p>
          </div>
        </div>
      </div>

      </section>


      <section className="subscribe">
        <div className="for-spacing">
        <h2>Stay Connected with Fit Belive</h2>
        <p>We’d love to hear from you! Whether you have questions about memberships, classes, or your fitness journey, our team is here to help.</p>
        <div className="sub-flex">
        <input type="email"  className='subscribe-input' placeholder='Enter Your Mail'/><button  className='subscribe-btn'>Subscribe</button>
        </div>
        <p style={{fontSize:"15px",fontWeight:"bold",paddingTop:"20px" }}>Subscribe to Newsletter</p>
        </div>
      </section>
    </div>
  )
}
