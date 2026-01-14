import { useState } from 'react';
import MobileCard from '../components/MobileCard';
import './Pages.css';
import './Mobiles.css';

// Parent Component
const Mobiles = () => {
  // State to store the selected mobile data received from child
  const [selectedMobile, setSelectedMobile] = useState(null);

  // Callback function to receive data from child component
  // This function is passed as prop to child
  const handleMobileSelect = (mobileData) => {
    console.log('Data received from child:', mobileData);
    setSelectedMobile(mobileData);
  };

  // Function to clear selection
  const clearSelection = () => {
    setSelectedMobile(null);
  };

  // Mobile data array - each mobile has its own details passed as props
  const mobilesData = [
    {
      id: 1,
      name: 'iPhone 15 Pro Max',
      brand: 'Apple',
      price: 159900,
      image: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-15-pro-max.jpg',
      specs: {
        display: '6.7" Super Retina XDR OLED',
        processor: 'A17 Pro Chip',
        ram: '8 GB',
        storage: '256 GB',
        camera: '48MP + 12MP + 12MP',
        battery: '4441 mAh',
      },
    },
    {
      id: 2,
      name: 'Samsung Galaxy S24 Ultra',
      brand: 'Samsung',
      price: 134999,
      image: 'https://m.media-amazon.com/images/I/71lD7eGdW-L._SX679_.jpg',
      specs: {
        display: '6.8" Dynamic AMOLED 2X',
        processor: 'Snapdragon 8 Gen 3',
        ram: '12 GB',
        storage: '256 GB',
        camera: '200MP + 12MP + 50MP + 10MP',
        battery: '5000 mAh',
      },
    },
    {
      id: 3,
      name: 'OnePlus 12',
      brand: 'OnePlus',
      price: 64999,
      image: 'https://fdn2.gsmarena.com/vv/bigpic/oneplus-12.jpg',
      specs: {
        display: '6.82" LTPO AMOLED',
        processor: 'Snapdragon 8 Gen 3',
        ram: '12 GB',
        storage: '256 GB',
        camera: '50MP + 48MP + 64MP',
        battery: '5400 mAh',
      },
    },
    {
      id: 4,
      name: 'Google Pixel 8 Pro',
      brand: 'Google',
      price: 106999,
      image: 'https://fdn2.gsmarena.com/vv/bigpic/google-pixel-8-pro.jpg',
      specs: {
        display: '6.7" LTPO OLED',
        processor: 'Google Tensor G3',
        ram: '12 GB',
        storage: '128 GB',
        camera: '50MP + 48MP + 48MP',
        battery: '5050 mAh',
      },
    },
    {
      id: 5,
      name: 'Xiaomi 14 Pro',
      brand: 'Xiaomi',
      price: 59999,
      image: 'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-14-pro.jpg',
      specs: {
        display: '6.73" LTPO AMOLED',
        processor: 'Snapdragon 8 Gen 3',
        ram: '12 GB',
        storage: '256 GB',
        camera: '50MP + 50MP + 50MP',
        battery: '4880 mAh',
      },
    },
    {
      id: 6,
      name: 'Realme GT 5 Pro',
      brand: 'Realme',
      price: 44999,
      image: 'https://fdn2.gsmarena.com/vv/bigpic/realme-gt5-pro.jpg',
      specs: {
        display: '6.78" AMOLED',
        processor: 'Snapdragon 8 Gen 3',
        ram: '16 GB',
        storage: '256 GB',
        camera: '50MP + 8MP + 50MP',
        battery: '5400 mAh',
      },
    },
  ];

  return (
    <div className="page mobiles-page">
      <h1>Mobile Phones</h1>
      <p>Click on any mobile card to see how data passes from Child to Parent component.</p>

      {/* Selected Mobile Panel - Shows data received from child */}
      {selectedMobile && (
        <div className="selected-mobile-panel">
          <div className="panel-header">
            <h2>📱 Selected Mobile (Data from Child)</h2>
            <button className="close-btn" onClick={clearSelection}>✕</button>
          </div>
          <div className="panel-content">
            <img src={selectedMobile.image} alt={selectedMobile.name} />
            <div className="panel-details">
              <h3>{selectedMobile.name}</h3>
              <p className="panel-brand">{selectedMobile.brand}</p>
              <p className="panel-price">₹{selectedMobile.price.toLocaleString()}</p>
              <div className="panel-specs">
                <p><strong>Display:</strong> {selectedMobile.specs.display}</p>
                <p><strong>Processor:</strong> {selectedMobile.specs.processor}</p>
                <p><strong>RAM:</strong> {selectedMobile.specs.ram}</p>
                <p><strong>Storage:</strong> {selectedMobile.specs.storage}</p>
                <p><strong>Camera:</strong> {selectedMobile.specs.camera}</p>
                <p><strong>Battery:</strong> {selectedMobile.specs.battery}</p>
              </div>
            </div>
          </div>
          <p className="data-flow-note">
            ⬆️ This data was passed from the <strong>Child (MobileCard)</strong> to <strong>Parent (Mobiles)</strong> via callback function!
          </p>
        </div>
      )}
{/* // Showing list of mobiles in child component */}
      <div className="mobiles-grid">
        {mobilesData.map((mobile) => (
          <MobileCard
            key={mobile.id}
            id={mobile.id}
            name={mobile.name}
            brand={mobile.brand}
            price={mobile.price}
            image={mobile.image}
            specs={mobile.specs}
            onSelect={handleMobileSelect}  // Passing callback to child
          />
        ))}
      </div>
    </div>
  );
};

export default Mobiles;
