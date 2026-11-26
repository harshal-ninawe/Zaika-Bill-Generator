import { useRef, useState } from 'react';

// Provides Add and Remove dish management forms, matching the original toggle and form styling.

function ManageDishes({ categories, dishes, onAddDish, onRemoveDish }) {
  const [mode, setMode] = useState('add');

  // Add form state
  const [addCategory, setAddCategory] = useState(categories[0]);
  const [dishName, setDishName] = useState('');
  const [dishPrice, setDishPrice] = useState('');
  const [addMsg, setAddMsg] = useState('');
  const fileInputRef = useRef(null);

  // Remove form state
  const [removeCategory, setRemoveCategory] = useState(categories[0]);
  const [selectedRemoveDish, setSelectedRemoveDish] = useState(
    dishes[categories[0]]?.[0]?.name || ''
  );
  const [removeMsg, setRemoveMsg] = useState('');

  const removeList = dishes[removeCategory] || [];

  const showTempMessage = (setter, text) => {
    setter(text);
    setTimeout(() => setter(''), 1500);
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    const trimmedName = dishName.trim();
    const numericPrice = Number(dishPrice);
    if (!trimmedName || !numericPrice || numericPrice < 1) return;

    const file = fileInputRef.current?.files?.[0];
    const finalizeAdd = (imageUrl) => {
      onAddDish(addCategory, {
        name: trimmedName,
        price: numericPrice,
        imageUrl,
      });
      setDishName('');
      setDishPrice('');
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      showTempMessage(setAddMsg, 'Dish added!');
    };

    if (file) {
      const reader = new FileReader();
      reader.onload = (evt) => {
        finalizeAdd(evt.target?.result || '');
      };
      reader.readAsDataURL(file);
    } else {
      finalizeAdd('');
    }
  };

  const handleRemoveCategoryChange = (newCat) => {
    setRemoveCategory(newCat);
    const nextList = dishes[newCat] || [];
    setSelectedRemoveDish(nextList[0]?.name || '');
  };

  const handleRemoveSubmit = () => {
    const targetDish = selectedRemoveDish || removeList[0]?.name || '';
    if (!targetDish) return;

    if (
      window.confirm(
        `Are you sure you want to remove "${targetDish}" from ${removeCategory}?`
      )
    ) {
      onRemoveDish(removeCategory, targetDish);
      const remaining = removeList.filter((d) => d.name !== targetDish);
      setSelectedRemoveDish(remaining[0]?.name || '');
      showTempMessage(setRemoveMsg, 'Dish removed!');
    }
  };

  return (
    <div className="w-full">
      {/* Add / Remove Mode Toggle */}
      <div className="mb-5 flex justify-center gap-2.5">
        <button
          type="button"
          onClick={() => setMode('add')}
          className={`cursor-pointer rounded-[20px] border-none px-[30px] py-[10px] text-[16px] transition-colors duration-200 ${
            mode === 'add'
              ? 'bg-[#4CAF50] font-bold text-white'
              : 'bg-[#e0e0e0] text-[#333]'
          }`}
        >
          Add
        </button>
        <button
          type="button"
          onClick={() => {
            setMode('remove');
            setSelectedRemoveDish(dishes[removeCategory]?.[0]?.name || '');
          }}
          className={`cursor-pointer rounded-[20px] border-none px-[30px] py-[10px] text-[16px] transition-colors duration-200 ${
            mode === 'remove'
              ? 'bg-[#4CAF50] font-bold text-white'
              : 'bg-[#e0e0e0] text-[#333]'
          }`}
        >
          Remove
        </button>
      </div>

      {mode === 'add' ? (
        <>
          <form
            onSubmit={handleAddSubmit}
            className="mx-auto mt-[30px] flex max-w-[370px] flex-col gap-[18px] rounded-[18px] border-2 border-[#4CAF50] bg-gradient-to-br from-[#e8f5e9] from-60% to-[#b2dfdb] px-7 pt-8 pb-7 shadow-[0_4px_24px_rgba(76,175,80,0.10),0_1.5px_6px_rgba(0,0,0,0.04)] transition-shadow duration-200 hover:shadow-[0_8px_32px_rgba(76,175,80,0.18),0_2px_8px_rgba(0,0,0,0.08)]"
          >
            <label className="mb-0.5 flex flex-col items-start text-[16px] font-semibold tracking-[0.02em] text-[#388e3c]">
              Category:
              <select
                value={addCategory}
                onChange={(e) => setAddCategory(e.target.value)}
                required
                className="mt-[7px] w-full rounded-[8px] border-[1.5px] border-[#a5d6a7] bg-[#f9fff9] px-3 py-2.5 text-[16px] text-black outline-none transition-colors duration-200 focus:border-[#4CAF50] focus:bg-[#e8f5e9]"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </label>

            <label className="mb-0.5 flex flex-col items-start text-[16px] font-semibold tracking-[0.02em] text-[#388e3c]">
              Dish Name:
              <input
                type="text"
                value={dishName}
                onChange={(e) => setDishName(e.target.value)}
                required
                className="mt-[7px] w-full rounded-[8px] border-[1.5px] border-[#a5d6a7] bg-[#f9fff9] px-3 py-2.5 text-[16px] text-black outline-none transition-colors duration-200 focus:border-[#4CAF50] focus:bg-[#e8f5e9]"
              />
            </label>

            <label className="mb-0.5 flex flex-col items-start text-[16px] font-semibold tracking-[0.02em] text-[#388e3c]">
              Image (optional):
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="mt-[7px] w-full rounded-[8px] bg-[#f9fff9] py-1.5 text-[15px] text-[#388e3c]"
              />
            </label>

            <label className="mb-0.5 flex flex-col items-start text-[16px] font-semibold tracking-[0.02em] text-[#388e3c]">
              Price (INR):
              <input
                type="number"
                min="1"
                value={dishPrice}
                onChange={(e) => setDishPrice(e.target.value)}
                required
                className="mt-[7px] w-full rounded-[8px] border-[1.5px] border-[#a5d6a7] bg-[#f9fff9] px-3 py-2.5 text-[16px] text-black outline-none transition-colors duration-200 focus:border-[#4CAF50] focus:bg-[#e8f5e9]"
              />
            </label>

            <button
              type="submit"
              className="mt-3.5 cursor-pointer rounded-[10px] border-none bg-gradient-to-r from-[#43e97b] to-[#38f9d7] py-3 text-[18px] font-bold tracking-[0.04em] text-white shadow-[0_2px_8px_rgba(76,175,80,0.10)] transition-all duration-200 hover:from-[#4CAF50] hover:to-[#43e97b] hover:shadow-[0_4px_16px_rgba(76,175,80,0.18)]"
            >
              Create
            </button>
          </form>
          <div className="mt-2.5 min-h-[22px] text-center text-[16px] font-semibold tracking-[0.02em] text-[#388e3c]">
            {addMsg}
          </div>
        </>
      ) : (
        <>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mx-auto mt-[30px] flex max-w-[370px] flex-col gap-[18px] rounded-[18px] border-2 border-[#4CAF50] bg-gradient-to-br from-[#e8f5e9] from-60% to-[#b2dfdb] px-7 pt-8 pb-7 shadow-[0_4px_24px_rgba(76,175,80,0.10),0_1.5px_6px_rgba(0,0,0,0.04)] transition-shadow duration-200 hover:shadow-[0_8px_32px_rgba(76,175,80,0.18),0_2px_8px_rgba(0,0,0,0.08)]"
          >
            <label className="mb-0.5 flex flex-col items-start text-[16px] font-semibold tracking-[0.02em] text-[#388e3c]">
              Category:
              <select
                value={removeCategory}
                onChange={(e) => handleRemoveCategoryChange(e.target.value)}
                required
                className="mt-[7px] w-full rounded-[8px] border-[1.5px] border-[#a5d6a7] bg-[#f9fff9] px-3 py-2.5 text-[16px] text-black outline-none transition-colors duration-200 focus:border-[#4CAF50] focus:bg-[#e8f5e9]"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </label>

            <label className="mb-0.5 flex flex-col items-start text-[16px] font-semibold tracking-[0.02em] text-[#388e3c]">
              Dishes:
              <select
                value={selectedRemoveDish}
                onChange={(e) => setSelectedRemoveDish(e.target.value)}
                required
                className="mt-[7px] w-full rounded-[8px] border-[1.5px] border-[#a5d6a7] bg-[#f9fff9] px-3 py-2.5 text-[16px] text-black outline-none transition-colors duration-200 focus:border-[#4CAF50] focus:bg-[#e8f5e9]"
              >
                {removeList.length === 0 ? (
                  <option value="">No dishes available</option>
                ) : (
                  removeList.map((d) => (
                    <option key={d.name} value={d.name}>
                      {d.name}
                    </option>
                  ))
                )}
              </select>
            </label>

            <button
              type="button"
              disabled={removeList.length === 0}
              onClick={handleRemoveSubmit}
              className="mt-3.5 cursor-pointer rounded-[10px] border-none bg-gradient-to-r from-[#ff5252] to-[#ff1744] py-3 text-[18px] font-bold tracking-[0.04em] text-white shadow-[0_2px_8px_rgba(255,82,82,0.10)] transition-all duration-200 enabled:hover:from-[#d50000] enabled:hover:to-[#ff5252] enabled:hover:shadow-[0_4px_16px_rgba(255,82,82,0.18)] disabled:cursor-not-allowed disabled:bg-[#ffcdd2] disabled:bg-none"
            >
              Remove
            </button>
          </form>
          <div className="mt-2.5 min-h-[22px] text-center text-[16px] font-semibold tracking-[0.02em] text-[#388e3c]">
            {removeMsg}
          </div>
        </>
      )}
    </div>
  );
}

export default ManageDishes;
