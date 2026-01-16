import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const [htNo, setHtNo] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (htNo.length > 5) {
      navigate("/results", { state: { id: htNo } });
    } else {
      alert("Please enter a valid Hall Ticket Number");
    }
  };

  return (
    <div className="ou-bg">
      <div className="content-wrapper">
        <h3 className="exam-title">B.Sc (CBCS) V Sem Nov-2025 Results</h3>

        <form className="login-box" onSubmit={handleSubmit}>
          {/* Top Row: Input */}
          <div className="input-section">
            <span className="label-text">Enter Hall Ticket No. :</span>
            <input
              type="text"
              value={htNo}
              onChange={(e) => setHtNo(e.target.value)}
              className="ht-input"
            />
            <button type="submit" className="submit-text-btn">
              Submit
            </button>
          </div>

          {/* Bottom Row: Warning */}
          <div className="warning-section">
            Please Enter 12 Digit Hall Ticket Number Ex: 170324883001,
            170324883002.
          </div>
        </form>
      </div>
    </div>
  );
};

export default Home;
