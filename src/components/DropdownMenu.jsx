import React from 'react';
import './DropdownMenu.css';

const DropdownMenu = ({ isOpen }) => {
  // Define the nested category links
  const categories = [
    // --- FIX: Updated URLs to use full slugs matching App.jsx routes ---
    { name: 'Technology', url: '/courses/technology' },
    { name: 'Business', url: '/courses/business' },
    { name: 'Creative', url: '/courses/creative' },
    { name: 'Health', url: '/courses/health' },
    { name: 'Education', url: '/courses/education' },
  ];

  if (!isOpen) {
    return null; // Don't render if it's not open
  }

  return (
    <div className="dropdown-menu-container">
      <ul className="dropdown-list">
        {categories.map((category) => (
          <li key={category.name}>
            <a href={category.url} className="dropdown-item-link">
              {category.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DropdownMenu;