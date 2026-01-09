import React, { useState } from "react";
import { motion } from "framer-motion";
import batch1 from "../Assets/batch2.png";

export default function PremiumPlan() {
  const [flip, setFlip] = useState(false);

  return (
    <div className="plan-card" onClick={() => setFlip(!flip)}>
      <motion.div
        animate={{ rotateY: flip ? 180 : 0 }}
        whileHover={{ rotateY: 180 }}
        transition={{
          duration: 1,
          ease: [0.45, 0, 0.55, 1],
        }}
        className="plan-motion"
      >
        {/* FRONT SIDE */}
        <div className="child2 plan-front">
          <div className="flex-con">
            <h3>Premium Plan</h3>
            <p>
              “Perfect for newcomers — start your fitness journey with guided
              workouts and steady progress.”
            </p>
            <div className="view">
              <div className="button">View Plan</div>
            </div>
          </div>
        </div>

        {/* BACK SIDE */}
        <div className="plan-back">
          <div className="plan-box">
            <img src={batch1} alt="batch" width="40px" height="40px" />
            <h3>Premium</h3>
            <p>
              “Perfect for newcomers — start your fitness journey with guided
              workouts and steady progress.”
            </p>
            <h3>
              $39
              <span className="month-text">/Month</span>
            </h3>
          </div>

          <div className="plan-list">
            <ul>
              <li>Personalized Beginner Workout Plan</li>
              <li>Access to Basic Gym Equipment</li>
              <li>Free Fitness Assessment & Body Analysis</li>
              <li>One-on-One Trainer Guidance</li>
              <li>Introductory Yoga & Cardio Sessions</li>
              <li>Nutritional Tips for Beginners</li>
              <li>Flexible Workout Timings</li>
              <li>Progress Tracking & Monthly Evaluation</li>
            </ul>
          </div>

          <div className="button start-btn">Start Plan</div>
        </div>
      </motion.div>
    </div>
  );
}
