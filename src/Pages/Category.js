import trend from "../Assets/gym1.png";
import dumbbells from "../Assets/gym2.png";
import barbell from "../Assets/gym3.png";
import yoga from "../Assets/gym4.png";
import "../Stylesheet/Style.css";
import Category1 from "../Assets/Category1.png";
import Category2 from "../Assets/Category.png";
import Category3 from "../Assets/Category3.png";
import { FaUserAlt } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";
import React, { useEffect } from "react";

export default function Category() {


  useEffect(() => {
    AOS.init({
      duration: 1500, // animation duration in ms
      once: true,     // animation happens only once
    });
  }, []);

  const category = [
    { name: 'Tread Mill', images: trend },
    { name: 'Dumbbells', images: dumbbells },
    { name: 'BarBell', images: barbell },
    { name: 'Yoga', images: yoga }

  ];
  return (

    <div className="caty" id="category">
      <section className='Category'>
        <h2>We have all Category in Our Gym</h2>
        <div className="parent">
          <div className="category-box">
            {category.map((item, index) => (
              <div key={index} className="box-cat">

                <img src={item.images} alt={item.name} className="gyms" />

                <p className="Category-h3">{item.name}</p>
              </div>
            ))}
          </div>


        </div>
      </section>

      <section className="Category-2">
        <h2 className="boosty">Boost Your Achievements</h2>
        <p className="category-p">Your body can stand almost anything. It’s your mind you have to convince.”</p>
        <div className="full-div">
          <div data-aos="fade-down" className="fade-up">
            <div className="b1">
              <div className="b1-box1">
                <img src={Category1} alt="cat1" className="Category1" />
              </div>
              <div className="b1-box2">
                <h3>“Balance your body, calm your mind, and strengthen your spirit with every yoga session.”</h3>
                <p>“Balance your body, calm your mind, and strengthen your spirit with every yoga session.”</p>
                <button className="btn">View Details  <span className="btnspan"> &gt;</span></button>
                <p className="cont-icon">  <FaUserAlt title="Contact" />  Yoga Specialist Team </p>
              </div>
            </div>
          </div>

          <div className="b2">
            <div data-aos="fade-right">
              <div className="b2-box1">
                <img src={Category2} alt="Category2" className="Category2" />
                <div className="b2-box2">
                  <h3>“Push your limits and sculpt your chest with every bench press.  Strength, power, and  results start here.”</h3>
                  <p>“Balance your body, calm your mind, and strengthen your spirit with every yoga session.”</p>
                  <button className="btn">View Details  <span className="btnspan"> &gt;</span></button>
                  <p className="cont-icon">  <FaUserAlt title="Contact" />  Specialist Team </p>
                </div>
              </div>
            </div>

            <div data-aos="fade-left">
              <div className="b2-box2-main">
                <img src={Category3} alt="Category3" className="Category3" />
                <div className="b2-box2">
                  <h3>“Lift heavy, grow stronger, and conquer every challenge.  Every rep takes you closer to your strongest </h3>
                  <p>“Balance your body, calm your mind, and strengthen your spirit with every yoga session.”</p>
                  <button className="btn">View Details  <span className="btnspan"> &gt;</span></button>
                  <p className="cont-icon">  <FaUserAlt title="Contact" />  Specialist Team </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <br /><br />


    </div>
  )
}
