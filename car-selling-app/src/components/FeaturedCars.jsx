import React, { useState } from 'react';
import CarCard from './CarCard';
import './FeaturedCars.css';

const allCars = [
  {
    id: 1,
    name: 'Toyota Camry',
    year: '2023',
    make: 'Toyota',
    mileage: '12,500 mi',
    fuel: 'Hybrid',
    transmission: 'Automatic',
    price: '$28,900',
    priceNum: 28900,
    condition: 'Certified',
    emoji: '🚗',
  },
  {
    id: 2,
    name: 'BMW 3 Series',
    year: '2022',
    make: 'BMW',
    mileage: '18,200 mi',
    fuel: 'Gasoline',
    transmission: 'Automatic',
    price: '$42,500',
    priceNum: 42500,
    condition: 'Pre-Owned',
    emoji: '🏎️',
  },
  {
    id: 3,
    name: 'Mercedes C-Class',
    year: '2023',
    make: 'Mercedes',
    mileage: '8,100 mi',
    fuel: 'Gasoline',
    transmission: 'Automatic',
    price: '$51,000',
    priceNum: 51000,
    condition: 'Certified',
    emoji: '🚙',
  },
  {
    id: 4,
    name: 'Audi A4',
    year: '2022',
    make: 'Audi',
    mileage: '22,400 mi',
    fuel: 'Gasoline',
    transmission: 'Automatic',
    price: '$38,750',
    priceNum: 38750,
    condition: 'Pre-Owned',
    emoji: '🚘',
  },
  {
    id: 5,
    name: 'Honda Civic',
    year: '2024',
    make: 'Honda',
    mileage: '4,300 mi',
    fuel: 'Gasoline',
    transmission: 'CVT',
    price: '$24,500',
    priceNum: 24500,
    condition: 'New',
    emoji: '🚗',
  },
  {
    id: 6,
    name: 'Ford Mustang',
    year: '2023',
    make: 'Ford',
    mileage: '9,800 mi',
    fuel: 'Gasoline',
    transmission: 'Manual',
    price: '$46,200',
    priceNum: 46200,
    condition: 'Pre-Owned',
    emoji: '🏁',
  },
  {
    id: 7,
    name: 'Tesla Model 3',
    year: '2023',
    make: 'Tesla',
    mileage: '11,000 mi',
    fuel: 'Electric',
    transmission: 'Automatic',
    price: '$39,900',
    priceNum: 39900,
    condition: 'Certified',
    emoji: '⚡',
  },
  {
    id: 8,
    name: 'Porsche 911',
    year: '2022',
    make: 'Porsche',
    mileage: '6,700 mi',
    fuel: 'Gasoline',
    transmission: 'Automatic',
    price: '$118,000',
    priceNum: 118000,
    condition: 'Pre-Owned',
    emoji: '🏎️',
  },
];

const FeaturedCars = ({ filters }) => {
  const [showAll, setShowAll] = useState(false);

  const filteredCars = allCars.filter((car) => {
    if (filters) {
      if (filters.make && filters.make !== '' && car.make !== filters.make) return false;
      if (filters.minPrice && car.priceNum < Number(filters.minPrice)) return false;
      if (filters.maxPrice && car.priceNum > Number(filters.maxPrice)) return false;
    }
    return true;
  });

  const displayedCars = showAll ? filteredCars : filteredCars.slice(0, 6);

  return (
    <section className="featured-section">
      <div className="featured-container">
        <div className="section-header">
          <p className="section-eyebrow">Our Inventory</p>
          <h2 className="section-title">Featured Vehicles</h2>
          <p className="section-subtitle">
            Hand-picked premium cars available for immediate purchase
          </p>
        </div>

        {filteredCars.length === 0 ? (
          <div className="no-results">
            <span>🔍</span>
            <p>No cars match your search criteria. Try adjusting your filters.</p>
          </div>
        ) : (
          <>
            <div className="cars-grid">
              {displayedCars.map((car) => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
            {filteredCars.length > 6 && (
              <div className="load-more">
                <button className="load-more-btn" onClick={() => setShowAll(!showAll)}>
                  {showAll ? 'Show Less' : `Load More (${filteredCars.length - 6} more)`}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default FeaturedCars;
