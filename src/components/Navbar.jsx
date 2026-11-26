// Right-side vertical navigation bar matching the original green sidebar on desktop,
// and adapting cleanly to a bottom bar on narrow mobile screens.

const NAV_ITEMS = [
  { id: 'menu', label: 'Menu', icon: '🍽️' },
  { id: 'order', label: 'Order', icon: '🛒' },
  { id: 'recent', label: 'Recent Orders', icon: '🕒' },
  { id: 'addremove', label: 'Add / Remove Dish', icon: '➕➖' },
];

function Navbar({ activeTab, onSelectTab }) {
  return (
    <nav
      aria-label="Primary Navigation"
      className="no-print fixed bottom-0 left-0 right-0 z-10 flex w-full flex-row items-center justify-around bg-[#90ee90] px-2 py-2 shadow-[0_-2px_5px_rgba(0,0,0,0.1)] md:bottom-auto md:left-auto md:right-0 md:top-0 md:h-screen md:w-[120px] md:flex-col md:justify-center md:px-0 md:py-[10px] md:shadow-[-2px_0_5px_rgba(0,0,0,0.1)]"
    >
      {NAV_ITEMS.map((item) => {
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectTab(item.id)}
            className={`flex h-[56px] w-[82px] cursor-pointer flex-col items-center justify-center rounded-[8px] border-2 border-[#4CAF50] p-[5px] text-center text-[11px] transition-colors duration-300 md:my-[15px] md:h-[60px] md:w-[100px] md:text-[12px] ${
              isActive
                ? 'bg-[#4CAF50] text-white'
                : 'bg-white text-black hover:bg-[#4CAF50] hover:text-white'
            }`}
          >
            <span className="mb-1 text-[20px] leading-none md:text-[24px]">
              {item.icon}
            </span>
            <span className="leading-tight">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

export default Navbar;
