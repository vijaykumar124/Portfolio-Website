import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Shopify Developer</h4>
                <h5>Custom Storefronts & Digital Commerce</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Engineered custom Shopify storefronts featuring digital PDF
              delivery, automated dropshipping workflows, and external catalog
              imports for MakerCNC Designs, Steuersalat, and The Green Lady.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>CRO & Redesign Specialist</h4>
                <h5>Storefront Redesign & Growth</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Delivered full theme redesigns, homepage UX overhauls, CSV catalog
              migrations, Klaviyo lifecycle automation, and CRO enhancements
              across Pressed by Kio, Inkbolt, Pentart USA, and Eynstyn
              Athletics.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Lead Shopify Developer</h4>
                <h5>End-to-End E-Commerce & B2B</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Leading full-cycle Shopify builds from storefront architecture and
              B2B multi-category catalogs to policy compliance and launch QA for
              Ellen J Goods and Alieva Spa.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
