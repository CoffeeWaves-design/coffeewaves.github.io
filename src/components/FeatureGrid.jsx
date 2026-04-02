import './FeatureGrid.css';

const coldDrinks = [
  { name: 'Chocolate', price: '35' },
  { name: 'Chocolate Vanilla', price: '35' },
  { name: 'Caramel Vanilla', price: '35' },
  { name: 'Vanilla', price: '30' },
  { name: 'Mocha', price: '35' },
  { name: 'Caramel Coffee', price: '35' },
  { name: 'Toffee Coffee', price: '30' },
  { name: 'Coffee', price: '30' },
  { name: 'Almond milk', price: '+10' },
  { name: 'Water', price: '5' }
];

const hotDrinks = [
  { name: 'Espresso', price: '15' },
  { name: 'Double espresso', price: '20' },
  { name: 'Machiato', price: '20' },
  { name: 'Mocha', price: '25' },
  { name: 'Cappuccino', price: '25' },
  { name: 'Latte', price: '25' },
  { name: 'Hot chocolate', price: '25' },
  { name: 'Tea', price: '10' },
  { name: 'Tea with milk', price: '15' }
];

const FeatureGrid = () => {
  return (
    <section className="feature-grid-section" id="menu">
      <div className="section-header">
        <h2>Wave After Wave</h2>
        <p>Menu</p>
      </div>
      <div className="menu-container">

        <div className="menu-column">
          <h3 className="menu-title">Cold drinks:</h3>
          <ul className="menu-list">
            {coldDrinks.map((item, idx) => (
              <li key={idx} className="menu-item">
                <span className="menu-name">{item.name}</span>
                <span className="menu-dots"></span>
                <span className="menu-price">{item.price}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="menu-column">
          <h3 className="menu-title">Hot drinks:</h3>
          <ul className="menu-list">
            {hotDrinks.map((item, idx) => (
              <li key={idx} className="menu-item">
                <span className="menu-name">{item.name}</span>
                <span className="menu-dots"></span>
                <span className="menu-price">{item.price}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
};

export default FeatureGrid;
