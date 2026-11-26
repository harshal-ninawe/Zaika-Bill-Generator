import { useState } from 'react';
import { INITIAL_CATEGORIES, INITIAL_DISHES } from './data/menuData';
import Navbar from './components/Navbar';
import MenuSection from './components/MenuSection';
import BillSummary from './components/BillSummary';
import RecentOrders from './components/RecentOrders';
import ManageDishes from './components/ManageDishes';

function App() {
  // Core application state
  const [dishes, setDishes] = useState(INITIAL_DISHES);
  const [activeTab, setActiveTab] = useState('menu');
  const [selectedCategory, setSelectedCategory] = useState('Starters');
  const [cart, setCart] = useState({});
  const [recentOrders, setRecentOrders] = useState([]);
  const [lastOrder, setLastOrder] = useState(null);

  // Add a dish to the cart or increment its quantity if already present
  const addToCart = (dish, category) => {
    setCart((prevCart) => {
      const existing = prevCart[dish.name];
      if (existing) {
        return {
          ...prevCart,
          [dish.name]: { ...existing, quantity: existing.quantity + 1 },
        };
      }
      return {
        ...prevCart,
        [dish.name]: { ...dish, category, quantity: 1 },
      };
    });
  };

  // Increment or decrement quantity; removes the item when quantity drops to 0 or below
  const updateQuantity = (dishName, delta) => {
    setCart((prevCart) => {
      const existing = prevCart[dishName];
      if (!existing) return prevCart;

      const nextQty = existing.quantity + delta;
      if (nextQty <= 0) {
        const updatedCart = { ...prevCart };
        delete updatedCart[dishName];
        return updatedCart;
      }

      return {
        ...prevCart,
        [dishName]: { ...existing, quantity: nextQty },
      };
    });
  };

  // Finalize the current cart into a placed order and store it in recent orders
  const placeOrder = () => {
    const items = Object.values(cart);
    if (items.length === 0) return;

    const order = {
      date: new Date().toLocaleString(),
      items: items.map((item) => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price,
      })),
      total: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    };

    setRecentOrders((prev) => [order, ...prev]);
    setLastOrder(order);
  };

  // Clear active cart and placed order state after printing the bill
  const resetAfterPrint = () => {
    setCart({});
    setLastOrder(null);
  };

  const deleteRecentOrder = (indexToRemove) => {
    setRecentOrders((prev) => prev.filter((_, idx) => idx !== indexToRemove));
  };

  const addDish = (category, newDish) => {
    setDishes((prev) => ({
      ...prev,
      [category]: [...(prev[category] || []), newDish],
    }));
  };

  const removeDish = (category, dishName) => {
    setDishes((prev) => ({
      ...prev,
      [category]: (prev[category] || []).filter((d) => d.name !== dishName),
    }));
  };

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId);
    if (tabId === 'menu') {
      setSelectedCategory('Starters');
    }
  };

  return (
    <div className="flex min-h-screen bg-[#f9f9f9] print:block print:bg-white">
      {/* Main workspace area (leaves room for fixed right navbar on desktop and bottom bar on mobile) */}
      <main className="flex flex-1 flex-col items-center justify-start bg-[#f9f9f9] p-5 pb-28 text-center md:pr-[140px] md:pb-5 print:block print:bg-white print:p-0 print:text-left">
        <div className="no-print mt-5 mb-10 w-full">
          <div className="font-['Segoe_UI',Tahoma,Geneva,Verdana,sans-serif] text-[36px] font-black text-[#333] md:text-[48px]">
            Zaika Kitchen &amp; Dining
          </div>
          <hr className="mt-5 w-full border-0 border-t-4 border-[#4CAF50]" />

          {/* Category filter pills are displayed exclusively in the Menu tab */}
          {activeTab === 'menu' && (
            <div className="categories-scrollbar mt-6 flex w-full flex-row gap-4 overflow-x-auto pb-2">
              {INITIAL_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`cursor-pointer rounded-[20px] border-none px-6 py-2.5 text-[16px] whitespace-nowrap transition-colors duration-200 ${
                      isActive
                        ? 'bg-[#4CAF50] font-bold text-white'
                        : 'bg-[#e0e0e0] text-[#333]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="w-full">
          {activeTab === 'menu' && (
            <MenuSection
              dishes={dishes}
              selectedCategory={selectedCategory}
              onAddToCart={addToCart}
            />
          )}

          {activeTab === 'order' && (
            <BillSummary
              cart={cart}
              lastOrder={lastOrder}
              onUpdateQuantity={updateQuantity}
              onPlaceOrder={placeOrder}
              onResetAfterPrint={resetAfterPrint}
            />
          )}

          {activeTab === 'recent' && (
            <RecentOrders
              recentOrders={recentOrders}
              onDeleteOrder={deleteRecentOrder}
            />
          )}

          {activeTab === 'addremove' && (
            <ManageDishes
              categories={INITIAL_CATEGORIES}
              dishes={dishes}
              onAddDish={addDish}
              onRemoveDish={removeDish}
            />
          )}
        </div>
      </main>

      <Navbar activeTab={activeTab} onSelectTab={handleSelectTab} />
    </div>
  );
}

export default App;
