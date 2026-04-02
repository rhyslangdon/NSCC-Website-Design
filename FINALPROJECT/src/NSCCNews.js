import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';


function NSCCNews() {
  const cards = [
    {
      title: "Castles made of sand",
      text: "Coastal property owners in Atlantic Canada are losing land to rising sea levels and record storm surges...",
      avatarColor: "#3498db"
    },
    {
      title: "MarineNav, Precise Design win naval tech challenge",
      text: "Precise Design has been recognized for developing advanced technologies to improve naval operations through the...",
      avatarColor: "#3498db"
    },
    {
      title: "C2R2 take workforce and innovation solutions to Parliament Hill",
      text: "Canadian Colleges for a Resilient Recovery (C2R2), a coalition of 15 post-secondary institutions including...",
      avatarColor: "#3498db"
    },
  ];

  const handleTitleHover = (e) => {
    e.target.style.setProperty('color', '#164181ff', 'important');
  };

  const handleTitleLeave = (e) => {
    e.target.style.setProperty('color', '#333', 'important');
  };

  return (
    <div className="container py-5 rounded-4 pt-2" style={{ backgroundColor: '#e9ecef' }}>
      <div className="text-center mb-4 bg-dark text-white p-3 rounded-3 mx-3">
        <h2>NSCC News</h2>
      </div>

      <div className="row g-4 rounded-4 pb-3 px-3">
        {cards.map((card, index) => (
          <div className="col-md-4" key={index}>
            <div className="card h-100 shadow-sm border-0 p-3">
              <div className="d-flex align-items-center mb-2">
                <div
                  className="me-2"
                  style={{
                    width: '40px',
                    height: '40px',
                    backgroundColor: card.avatarColor,
                    borderRadius: '50%',
                    minWidth: '40px',
                    minHeight: '40px'
                  }}
                ></div>
                <h5 className="card-title mb-0">
                  <a 
                    href="#" 
                    className="text-decoration-none text-dark"
                    style={{ 
                      transition: 'color 0.2s ease'
                    }}
                    onMouseEnter={handleTitleHover}
                    onMouseLeave={handleTitleLeave}
                  >
                    {card.title}
                  </a>
                </h5>
              </div>
              <p className="card-text">{card.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default NSCCNews;