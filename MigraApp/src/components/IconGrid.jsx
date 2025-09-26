import { useState } from 'react';

const IconGrid = ({ items, language }) => {
  const [activeItem, setActiveItem] = useState(null);

  const handleItemClick = (index) => {
    if (activeItem === index) {
      setActiveItem(null);
    } else {
      setActiveItem(index);
    }
  };

  const getButtonText = () => {
    switch(language) {
      case 'es': return 'Acceder';
      case 'pt': return 'Acessar';
      case 'en': return 'Access';
      case 'fr': return 'Accéder';
      case 'zh': return '访问';
      default: return 'Access';
    }
  };

  return (
    <div className="icon-grid">
      {items.map((item, index) => (
        <div 
          key={index} 
          className={`icon-item ${activeItem === index ? 'active' : ''}`}
          onClick={() => handleItemClick(index)}
        >
          <div className="icon-container">
            <span className="material-icons">{item.icon}</span>
          </div>
          <h3>{item.title[language] || item.title.es}</h3>
          
          {activeItem === index && (
            <div className="item-details">
              <p>{item.description[language] || item.description.es}</p>
              {item.action && (
                <button 
                  className="action-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    item.action();
                  }}
                >
                  {getButtonText()}
                </button>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default IconGrid;