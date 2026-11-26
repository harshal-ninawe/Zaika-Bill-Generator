// Displays the active cart / bill summary, handles placing an order,
// and triggers browser printing via window.print() with a dedicated print-only receipt.

function BillSummary({
  cart,
  lastOrder,
  onUpdateQuantity,
  onPlaceOrder,
  onResetAfterPrint,
}) {
  // Derived billing values computed directly during render
  const cartItems = Object.values(cart);
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const grandTotal = subtotal;

  const handlePrintBill = () => {
    // Reset active cart and placed order state once the print dialog completes
    window.addEventListener('afterprint', onResetAfterPrint, { once: true });
    window.print();
  };

  // Placed order view: shows finalized items, total, Print Bill button, and hidden print-only receipt
  if (lastOrder) {
    return (
      <>
        <div className="no-print w-full">
          <div className="mx-auto mt-[30px] mb-[10px] w-full max-w-[400px]">
            {lastOrder.items.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between border-b border-[#c8e6c9] py-3 text-[17px]"
              >
                <span className="flex-[2] text-left">{item.name}</span>
                <span className="flex-1 text-center">x{item.quantity}</span>
                <span className="flex-1 text-right">
                  ₹{item.price * item.quantity}
                </span>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-[18px] mb-6 w-full max-w-[400px] text-right text-[20px] font-bold text-[#388e3c]">
            <b>Total:</b> ₹{lastOrder.total}
          </div>

          <button
            type="button"
            onClick={handlePrintBill}
            className="mx-auto block cursor-pointer rounded-[10px] border-none bg-gradient-to-r from-[#43e97b] to-[#38f9d7] px-10 py-3 text-[18px] font-bold tracking-[0.04em] text-white shadow-[0_2px_8px_rgba(76,175,80,0.10)] transition-all duration-200 hover:from-[#4CAF50] hover:to-[#43e97b] hover:shadow-[0_4px_16px_rgba(76,175,80,0.18)]"
          >
            Print Bill
          </button>
        </div>

        {/* Clean receipt layout shown only when printing (@media print) */}
        <div className="print-only hidden p-8 font-[Arial,sans-serif] text-black">
          <div className="mb-2 text-center text-[2.2rem] font-bold">
            Zaika Kitchen &amp; Dining
          </div>
          <div className="mb-[18px] text-center text-[1.1rem]">
            {lastOrder.date}
          </div>
          <table className="mb-[18px] w-full border-collapse">
            <thead>
              <tr>
                <th className="border border-[#444] bg-[#f0f0f0] px-3 py-2 text-center">
                  Item
                </th>
                <th className="border border-[#444] bg-[#f0f0f0] px-3 py-2 text-center">
                  Quantity
                </th>
                <th className="border border-[#444] bg-[#f0f0f0] px-3 py-2 text-center">
                  Amount (₹)
                </th>
              </tr>
            </thead>
            <tbody>
              {lastOrder.items.map((item) => (
                <tr key={item.name}>
                  <td className="border border-[#444] px-3 py-2 text-center">
                    {item.name}
                  </td>
                  <td className="border border-[#444] px-3 py-2 text-center">
                    {item.quantity}
                  </td>
                  <td className="border border-[#444] px-3 py-2 text-center">
                    {item.price * item.quantity}
                  </td>
                </tr>
              ))}
              <tr>
                <td
                  colSpan={2}
                  className="border border-[#444] px-3 py-2 text-center font-bold"
                >
                  Total
                </td>
                <td className="border border-[#444] px-3 py-2 text-center font-bold">
                  ₹{lastOrder.total}
                </td>
              </tr>
            </tbody>
          </table>
          <div className="mt-8 text-right text-[1.1rem]">
            Regards,
            <br />
            Zaika Kitchen &amp; Dining
          </div>
        </div>
      </>
    );
  }

  // Empty cart view
  if (cartItems.length === 0) {
    return (
      <div className="mx-auto mt-[30px] mb-[10px] w-full max-w-[400px]">
        <div>No items in order.</div>
      </div>
    );
  }

  // Active cart editing view before placing the order
  return (
    <div className="no-print w-full">
      <div className="mx-auto mt-[30px] mb-[10px] w-full max-w-[400px]">
        {cartItems.map((item) => (
          <div
            key={item.name}
            className="flex items-center justify-between border-b border-[#c8e6c9] py-3 text-[17px]"
          >
            <span className="flex-[2] text-left">{item.name}</span>
            <span className="flex-1 text-center">
              <button
                type="button"
                aria-label={`Decrease quantity of ${item.name}`}
                onClick={() => onUpdateQuantity(item.name, -1)}
                className="mr-2 inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border-none bg-[#ff3333] align-middle text-[18px] leading-none text-white transition-colors duration-200 hover:bg-[#c00]"
              >
                -
              </button>
              x{item.quantity}
            </span>
            <span className="flex-1 text-right">
              ₹{item.price * item.quantity}
            </span>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-[18px] mb-6 w-full max-w-[400px] text-right text-[20px] font-bold text-[#388e3c]">
        <b>Total:</b> ₹{grandTotal}
      </div>

      <button
        type="button"
        onClick={onPlaceOrder}
        className="mx-auto block cursor-pointer rounded-[10px] border-none bg-gradient-to-r from-[#43e97b] to-[#38f9d7] px-10 py-3 text-[18px] font-bold tracking-[0.04em] text-white shadow-[0_2px_8px_rgba(76,175,80,0.10)] transition-all duration-200 hover:from-[#4CAF50] hover:to-[#43e97b] hover:shadow-[0_4px_16px_rgba(76,175,80,0.18)]"
      >
        Place Order
      </button>
    </div>
  );
}

export default BillSummary;
