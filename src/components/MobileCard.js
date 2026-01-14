import './MobileCard.css';

// Child Component - receives onSelect callback from parent
// When clicked, sends mobile data back to parent
const MobileCard = ({ id, name, brand, price, image, specs, onSelect }) => {
  
  // Function to handle click - passes data from child to parent
  const handleSelectMobile = () => {
    // Creating mobile object to send to parent
    const mobileData = {
      id,
      name,
      brand,
      price,
      image,
      specs
    };
    // Calling parent's callback function with child's data
    onSelect(mobileData);
  };

  return (
    <div className="mobile-card">
      <div className="mobile-image">
        <img src={image} alt={name} />
      </div>
      <div className="mobile-details">
        <h3 className="mobile-name">{name}</h3>
        <p className="mobile-brand">{brand}</p>
        <p className="mobile-price">₹{price.toLocaleString()}</p>
        <div className="mobile-specs">
          <h4>Specifications:</h4>
          <ul>
            <li><strong>Display:</strong> {specs.display}</li>
            <li><strong>Processor:</strong> {specs.processor}</li>
            <li><strong>RAM:</strong> {specs.ram}</li>
            <li><strong>Storage:</strong> {specs.storage}</li>
            <li><strong>Camera:</strong> {specs.camera}</li>
            <li><strong>Battery:</strong> {specs.battery}</li>
          </ul>
        </div>
        <button className="select-btn" onClick={handleSelectMobile}>
          Select This Mobile
        </button>
      </div>
    </div>
  );
};

export default MobileCard;
