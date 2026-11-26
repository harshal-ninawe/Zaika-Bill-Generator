// Displays placed order history with timestamps, item breakdowns, totals, and delete actions.

function RecentOrders({ recentOrders, onDeleteOrder }) {
  if (recentOrders.length === 0) {
    return <div>No recent orders.</div>;
  }

  return (
    <div className="w-full">
      {recentOrders.map((order, idx) => (
        <div
          key={`${order.date}-${idx}`}
          className="mx-auto my-[18px] max-w-[420px] rounded-[12px] border-2 border-[#b2dfdb] bg-[#f9fff9] px-6 py-[18px] shadow-[0_2px_8px_rgba(76,175,80,0.06)]"
        >
          <div className="mb-2 text-[14px] font-semibold text-[#388e3c]">
            {order.date}
          </div>
          <ul className="mb-2.5 list-disc pl-5 text-left">
            {order.items.map((item) => (
              <li key={item.name}>
                {item.name} x{item.quantity} - ₹{item.price * item.quantity}
              </li>
            ))}
          </ul>
          <div>
            <b>Total:</b> ₹{order.total}
          </div>
          <button
            type="button"
            onClick={() => onDeleteOrder(idx)}
            className="mt-2.5 cursor-pointer rounded-[6px] border-none bg-[#ff3333] px-4 py-1.5 text-[1rem] text-white transition-colors duration-200 hover:bg-[#c00]"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default RecentOrders;
