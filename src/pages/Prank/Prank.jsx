import { useNavigate } from "react-router-dom";
import "./Prank.css";

const Prank = () => {
  const navigate = useNavigate();

  return (
    <div className="sankranthi-container">
      <div className="card-box">
        {/* The Reveal */}
        <h1 className="troll-title">Results are not out yet! 😜</h1>

        {/* The Wish */}
        <div className="festive-box">
          <h2 className="main-wish">Happy Sankranthi!</h2>
          <div className="emojis">🪁 🌾 🌞 🐄</div>
          <p className="message">
            May this festival bring you happiness, prosperity, and amazing
            grades in the future!
          </p>
        </div>

        <button className="back-btn" onClick={() => navigate("/")}>
          Prank Someone Else
        </button>
      </div>
    </div>
  );
};

export default Prank;
