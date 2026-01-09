import gymImage1 from "../Assets/about1.png";
import gymImage2 from "../Assets/about2.png";
import gymImage3 from "../Assets/about3.png";
import gymImage4 from "../Assets/about4.png";
import "../Stylesheet/Style.css";


export default function About() {
  return (
    <>
      <div className="body">
        <div className="about-wrap">
        <div className="about-section">
          <div className="overlay">
            <h1>
              TRAIN HARD.<span> STAY
                STRONG...</span>
            </h1>
            <p className='p'>
              Push your limits, break barriers, and transform yourself every single day.
              Our expert trainers and state-of-the-art equipment are here to guide your journey
            </p>
            <button className="join-btn">Join Now</button>
          </div>
        </div>
        </div>
      </div>
      <section className='sec'>
        <div className="about-flex">
          <h2>Our Story</h2>
          <div className="flex">
            <div className="container1">

              <div>
                <p>Welcome to FitBelive, your ultimate fitness destination where strength, motivation, and transformation come together. At FitBelive, we believe that fitness is not just about lifting weights or counting calories — it’s about believing in your potential and unlocking the best version of yourself.</p>
                <p>Our mission is to inspire individuals to live a healthier, stronger, and more confident life. With world-class equipment, professional trainers, and a supportive environment, we make sure every workout is a step closer to your goals. Whether you want to lose weight, build muscle, boost stamina, or simply feel good about yourself — FitBelive has a program designed just for you.</p>
                <p>We take pride in creating a space where everyone feels welcome, motivated, and empowered. Our expert team is here to guide you through personalized fitness plans, nutritional advice, and progress tracking to ensure you get real, lasting results.</p>
                <p>At FitBelive, we don’t just build bodies — we build belief. Because when you believe in your fitness journey, your transformation becomes unstoppable.</p>
                <p>Believe. Train. Transform. That’s the FitBelive way. 💪🔥</p>
              </div>

            </div>

            <div className="container2">
              <img src={gymImage1} alt="gym1" className='gym' />
              <img src={gymImage2} alt="gym2" className='gym' />
              <img src={gymImage3} alt="gym2" className='gym' />
              <img src={gymImage4} alt="gym2" className='gym' />

            </div>
          </div>
        </div>
      </section>

    </>
  )
}
