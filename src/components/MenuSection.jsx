import { useState } from 'react';

// Renders the clickable dish cards for the active category.
// Clicking a dish card adds it to the cart (or increments its quantity) and triggers a brief click scale animation.

function MenuSection({ dishes, selectedCategory, onAddToCart }) {
  const [clickedDish, setClickedDish] = useState(null);
  const categoryDishes = dishes[selectedCategory] || [];

  const handleDishClick = (dish) => {
    onAddToCart(dish, selectedCategory);
    setClickedDish(dish.name);
    setTimeout(() => {
      setClickedDish((prev) => (prev === dish.name ? null : prev));
    }, 150);
  };

  if (categoryDishes.length === 0) {
    return (
      <div className="mt-6 w-full text-center text-[#333]">
        No dishes in this category.
      </div>
    );
  }

  return (
    <div className="mt-6 flex w-full flex-wrap justify-start gap-6">
      {categoryDishes.map((dish, idx) => {
        const isClicked = clickedDish === dish.name;
        return (
          <div
            key={`${selectedCategory}-${dish.name}-${idx}`}
            role="button"
            tabIndex={0}
            onClick={() => handleDishClick(dish)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleDishClick(dish);
              }
            }}
            className={`mb-4 box-border flex w-full cursor-pointer flex-col items-center rounded-[12px] border-2 border-[#4CAF50] bg-white p-4 shadow-[0_2px_8px_rgba(0,0,0,0.07)] transition-all duration-150 select-none sm:w-[calc(50%-24px)] sm:min-w-[180px] sm:max-w-[240px] ${
              isClicked ? 'scale-95 shadow-[0_2px_6px_rgba(0,0,0,0.2)]' : ''
            }`}
          >
            {dish.imageUrl && (
              <img
                src={dish.imageUrl}
                alt={dish.name}
                className="mb-3 block h-[140px] w-full rounded-[8px] bg-[#f0f0f0] object-cover"
              />
            )}
            <div className="text-center">
              <div className="text-[#333]">{dish.name}</div>
              <div className="text-[#333]">₹{dish.price}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default MenuSection;
