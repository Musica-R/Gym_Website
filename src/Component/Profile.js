import React from 'react'
import gymImage from "../Assets/Ellipse 3.png";


export default function Profile() {
    return (
        <div>
            <div className="img"
                style={{ display: "flex" }}
            >
                <img src={gymImage} alt="gymimg" width="40"
                    height="40" style={{ borderRadius: "50%" ,marginTop:'4px'}} />
                <div className="text"
                >
                    <h2 style={{ margin: "0px", fontSize: "16px", marginLeft: "15px" , color:'white' }}> Nic  <p style={{ margin: "0px", fontSize: "15px", marginLeft: "1px" ,color:'white'  }}>Doctor</p></h2>
                </div>
            </div>
        </div>
    )
};
