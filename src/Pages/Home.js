import "../Stylesheet/Style.css";
import benchpress from "../Assets/Rectangle 1.png";
import weightbar from "../Assets/Rectangle 2 .png";
import dumbbell from "../Assets/Rectangle 3.png";
import seatedbench from "../Assets/Rectangle 4.png";
import cycling from "../Assets/Rectangle 5.png";
import treadmill from "../Assets/Rectangle 6.png";
import { FaStar } from "react-icons/fa";
import Category from './Category';
import Membership from './Membership';
import Trainer from './Trainer';



export default function Home() {
    const products = [
        { title: 'Bench Press', price: '$999', para: 'Burn calories, boost stamina, and stay fit', image: benchpress },
        { title: 'Weight Bar', price: '$999', para: 'A perfect tool to build strength, tone muscles', image: weightbar },
        { title: 'Dumbbells', price: '$989', para: 'A perfect tool to build strength, tone muscles', image: dumbbell },
        { title: 'Seated Bench Press', price: '$799', para: 'Burn calories, boost stamina, and stay fit anytime', image: seatedbench },
        { title: 'Cycling', price: '$899', para: 'Burn calories, boost stamina, and stay fit anytime', image: cycling },
        { title: 'Tread Mill', price: '$989', para: 'Burn calories, boost stamina, and stay fit', image: treadmill },
    ];



    return (
        <div className='mainpage'>
            <div className="home">
                <div className="home-section">
                    <div className="lay">
                        <h1>
                            TRAIN HARD.<span> STAY
                                STRONG...</span>
                        </h1>
                        <p>
                            Push your limits, break barriers, and transform yourself every single day.
                            Our expert trainers and state-of-the-art equipment are here to guide your journey
                        </p>
                        <button className="join-btn">Join Now</button>
                    </div>

                </div>
            </div>
            <section className="gymeq">
                <h2>Our Most Advanced Gym Equiments</h2>
                <p className='gymp'>“Train smarter, push harder, and achieve more with our most advanced gym equipment.”</p>

                <div className="full-box">

                    {products.map((item, index) => (
                        <div key={index} className="box-con">
                            <div className="imagecontainer">
                            <img src={item.image} alt={item.title} className="gym" /></div>
                            <h3 className="h3">{item.title}</h3>
                            <p className="para">{item.para}</p>
                            <p className='review'><FaStar style={{ color: "#FFD100" }} className="star"/> 4.5 Reviews</p>
                            <p className="price"><span className='price-span'>1,999 </span>{item.price}</p>

                        </div>
                    ))}
                </div> 

            </section>
            <Category />
            <Membership />
            <Trainer />
        </div>
    )
}
