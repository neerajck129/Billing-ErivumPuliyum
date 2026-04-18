import { useState } from "react";

// ─── PRODUCT LIST ─────────────────────────────────────────────
// prices: only include available sizes. Empty {} = custom weight only.
// type: "veg" | "nonveg"
export const PRODUCTS = [
  { id: 1,  name: "ഈത്തപ്പഴം അച്ചാർ",                        type: "veg",    prices: { "300g": 100, "500g": 150 } },
  { id: 2,  name: "മാങ്ങ അച്ചാർ",                             type: "veg",    prices: { "300g": 40,  "500g": 70  } },
  { id: 3,  name: "നാരങ്ങ അച്ചാർ",                            type: "veg",    prices: { "300g": 40,  "500g": 70  } },
  { id: 4,  name: "ഉണക്കമുന്തിരി അച്ചാർ",                     type: "veg",    prices: { "300g": 120, "500g": 190 } },
  { id: 5,  name: "പപ്പായ അച്ചാർ",                            type: "veg",    prices: { "300g": 100, "500g": 130 } },
  { id: 6,  name: "കൈപ്പക്ക അച്ചാർ",                          type: "veg",    prices: { "300g": 100, "500g": 150 } },
  { id: 7,  name: "കണ്ണിമാങ്ങ അച്ചാർ",                        type: "veg",    prices: { "300g": 130, "500g": 220 } },
  { id: 8,  name: "മാങ്ങാഇഞ്ചി അച്ചാർ",                      type: "veg",    prices: { "300g": 80,  "500g": 130 } },
  { id: 9,  name: "ബീറ്റ്റൂട്ട് അച്ചാർ",                      type: "veg",    prices: { "300g": 70,  "500g": 130 } },
  { id: 10, name: "ചേന അച്ചാർ",                               type: "veg",    prices: { "300g": 100, "500g": 150 } },
  { id: 11, name: "വെളുത്തുള്ളി അച്ചാർ",                      type: "veg",    prices: { "300g": 120, "500g": 170 } },
  { id: 12, name: "മാങ്ങ നാരങ്ങ മിക്സഡ് അച്ചാർ",              type: "veg",    prices: { "300g": 100, "500g": 170 } },
  { id: 13, name: "മാങ്ങ മുളക് മിക്സഡ് അച്ചാർ",               type: "veg",    prices: { "300g": 100, "500g": 130 } },
  { id: 14, name: "പപ്പായ മുളക് മിക്സഡ് അച്ചാർ",              type: "veg",    prices: { "300g": 100, "500g": 150 } },
  { id: 15, name: "പച്ചമുളക് പുളി മിക്സഡ് അച്ചാർ",            type: "veg",    prices: { "300g": 100, "500g": 150 } },
  { id: 16, name: "ഈത്തപ്പഴം ചേന മിക്സഡ് അച്ചാർ",            type: "veg",    prices: { "300g": 100, "500g": 150 } },
  { id: 17, name: "ഉപ്പ് നാരങ്ങ മുളക് മിക്സഡ് അച്ചാർ",       type: "veg",    prices: { "300g": 100, "500g": 130 } },
  { id: 18, name: "ഈത്തപ്പഴം നാരങ്ങ മിക്സഡ് അച്ചാർ",         type: "veg",    prices: { "300g": 100, "500g": 150 } },
  { id: 19, name: "ഈത്തപ്പഴം ചെറി ഉണക്കമുന്തിരി മിക്സഡ് അച്ചാർ", type: "veg", prices: { "300g": 120, "500g": 190 } },
  { id: 20, name: "ബീഫ് അച്ചാർ",                              type: "nonveg", prices: { "300g": 290, "500g": 480 } },
  { id: 21, name: "ചെമ്മീൻ അച്ചാർ",                           type: "nonveg", prices: { "300g": 280, "500g": 480 } },
  { id: 22, name: "ചൂര അച്ചാർ",                               type: "nonveg", prices: { "300g": 280, "500g": 480 } },
  { id: 23, name: "ചിക്കൻ അച്ചാർ",                            type: "nonveg", prices: { "300g": 270, "500g": 470 } },
  { id: 24, name: "കല്ലുമ്മക്കായ അച്ചാർ",                     type: "nonveg", prices: { "300g": 450, "500g": 700 } },
  { id: 25, name: "മത്തി",                                     type: "nonveg", prices: { "300g": 120, "500g": 230 } },
  { id: 26, name: "ഇരുന്തു / കക്ക അച്ചാർ",                   type: "nonveg", prices: { "300g": 180 } },
  { id: 27, name: "കൂന്തൾ",                                   type: "nonveg", prices: {} },
  { id: 28, name: "അരിനെല്ലി (ഉപ്പിലിട്ടത്)",                 type: "veg",    prices: { "300g": 80 } },
  { id: 29, name: "മാങ്ങ (ഉപ്പിലിട്ടത്)",                     type: "veg",    prices: { "300g": 80 } },
  { id: 30, name: "കാന്താരി മുളക് (ഉപ്പിലിട്ടത്)",            type: "veg",    prices: { "300g": 70 } },
  { id: 31, name: "നെല്ലിക്ക (ഉപ്പിലിട്ടത്)",                 type: "veg",    prices: { "300g": 80 } },
  { id: 32, name: "വെളുത്തുള്ളി (ഉപ്പിലിട്ടത്)",              type: "veg",    prices: { "100g": 170 } },
  { id: 33, name: "അവലോസ് പൊടി",                              type: "veg",    prices: { "350g": 110, "500g": 160 } },
  { id: 34, name: "ചെമ്മീൻ ചമ്മന്തി പൊടി",                   type: "veg",    prices: { "100g": 100 } },
  { id: 35, name: "കുവ്വ പൊടി",                               type: "veg",    prices: { "300g": 350, "500g": 600 } },
  { id: 36, name: "ഡ്രൈ വെജിറ്റബിൾ",                          type: "veg",    prices: { "250g": 350 } },
];

// Size picker bottom sheet
function SizePicker({ product, onSelect, onClose }) {
  const [customWeight, setCustomWeight] = useState("");
  const [customPrice, setCustomPrice] = useState("");
  if (!product) return null;

  const isNonveg = product.type === "nonveg";
  const availableSizes = Object.keys(product.prices || {});
  const hasFixedSizes = availableSizes.length > 0;

  const handleFixedSelect = (size) => {
    onSelect(product, size, product.prices[size]);
    onClose();
  };

  const handleCustomSelect = () => {
    if (!customWeight.trim() || !customPrice || parseFloat(customPrice) <= 0) return;
    onSelect(product, customWeight.trim(), parseFloat(customPrice));
    onClose();
  };

  return (
    <div className="picker-overlay" onClick={onClose}>
      <div className="picker-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="picker-handle" />
        <div className="picker-header">
          <span className={`picker-dot ${isNonveg ? "dot-nonveg" : "dot-veg"}`} />
          <div className="picker-title">{product.name}</div>
        </div>

        {hasFixedSizes && (
          <>
            <div className="picker-subtitle">Select size</div>
            <div className="picker-sizes">
              {availableSizes.map((size) => (
                <button
                  key={size}
                  className={`picker-size-btn ${isNonveg ? "picker-nonveg" : "picker-veg"}`}
                  onClick={() => handleFixedSelect(size)}
                >
                  <span className="picker-size-label">{size}</span>
                  <span className="picker-size-price">₹{product.prices[size]}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {/* Custom weight entry */}
        <div className="picker-subtitle" style={{ marginTop: hasFixedSizes ? 12 : 0 }}>
          {hasFixedSizes ? "Or enter custom weight" : "Enter weight & price"}
        </div>
        <div className="picker-custom-row">
          <input
            className="custom-input"
            placeholder="Weight (e.g. 200g)"
            value={customWeight}
            onChange={(e) => setCustomWeight(e.target.value)}
          />
          <input
            className="custom-input"
            placeholder="₹ Price"
            type="number"
            inputMode="decimal"
            value={customPrice}
            onChange={(e) => setCustomPrice(e.target.value)}
          />
          <button
            className={`picker-custom-add ${isNonveg ? "add-nonveg-btn" : "add-veg-btn"}`}
            onClick={handleCustomSelect}
          >
            Add
          </button>
        </div>

        <button className="picker-cancel" onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
}

export default function ProductGrid({ billItems, onAdd, onAddCustom }) {
  const [pickerProduct, setPickerProduct] = useState(null);
  const [customName, setCustomName] = useState("");
  const [customWeight, setCustomWeight] = useState("");
  const [customPrice, setCustomPrice] = useState("");
  const [customQty, setCustomQty] = useState("1");

  const getTotalQty = (productId) =>
    billItems.filter((i) => i.productId === productId).reduce((s, i) => s + i.qty, 0);

  const handleSizeSelect = (product, size, price) => {
    onAdd({
      id: `${product.id}-${size}-${Date.now()}`,
      productId: product.id,
      name: product.name,
      weight: size,
      price,
      type: product.type,
    });
  };

  const handleCustomAdd = () => {
    if (!customName.trim() || !customPrice || parseFloat(customPrice) <= 0) return;
    onAddCustom({
      name: customName.trim(),
      weight: customWeight.trim() || "-",
      price: parseFloat(customPrice),
      qty: parseInt(customQty) || 1,
    });
    setCustomName("");
    setCustomWeight("");
    setCustomPrice("");
    setCustomQty("1");
  };

  const renderCard = (product) => {
    const totalQty = getTotalQty(product.id);
    const inBill = totalQty > 0;
    const isNonveg = product.type === "nonveg";
    const sizes = Object.keys(product.prices || {});

    return (
      <button
        key={product.id}
        className={`product-card ${isNonveg ? "card-nonveg" : "card-veg"} ${inBill ? "in-bill" : ""}`}
        onClick={() => setPickerProduct(product)}
      >
        {inBill && <span className="product-card-qty">{totalQty}</span>}
        <div className="product-card-name">{product.name}</div>
        {sizes.length > 0 ? (
          <>
            <div className={`product-card-sizes ${isNonveg ? "sizes-nonveg" : "sizes-veg"}`}>
              {sizes.map((s, i) => (
                <span key={s}>{i > 0 && <span className="size-dot"> · </span>}₹{product.prices[s]}</span>
              ))}
            </div>
            <div className="product-card-size-labels">{sizes.join(" · ")}</div>
          </>
        ) : (
          <div className="product-card-size-labels" style={{ color: "#999", fontStyle: "italic" }}>
            custom weight
          </div>
        )}
        {!inBill && (
          <span className={`product-card-add ${isNonveg ? "add-nonveg" : "add-veg"}`}>+</span>
        )}
      </button>
    );
  };

  const vegProducts = PRODUCTS.filter((p) => p.type === "veg");
  const nonvegProducts = PRODUCTS.filter((p) => p.type === "nonveg");

  return (
    <>
      <div className="type-section-label veg-label">
        <span className="type-dot dot-veg" /> Veg Pickles
      </div>
      <div className="product-grid">{vegProducts.map(renderCard)}</div>

      <div className="type-section-label nonveg-label" style={{ marginTop: 20 }}>
        <span className="type-dot dot-nonveg" /> Non-Veg Pickles
      </div>
      <div className="product-grid">{nonvegProducts.map(renderCard)}</div>

      {/* Custom Item */}
      <div className="section-label" style={{ marginTop: 20 }}>Custom Item</div>
      <div className="custom-item-box">
        <div className="custom-item-title">Add item not in the list</div>
        <div className="custom-item-grid">
          <input className="custom-input" placeholder="Product name" value={customName} onChange={(e) => setCustomName(e.target.value)} />
          <input className="custom-input" placeholder="Weight (e.g. 500g)" value={customWeight} onChange={(e) => setCustomWeight(e.target.value)} />
          <input className="custom-input" placeholder="₹ Price" type="number" inputMode="decimal" value={customPrice} onChange={(e) => setCustomPrice(e.target.value)} />
          <input className="custom-input" placeholder="Qty" type="number" inputMode="numeric" value={customQty} onChange={(e) => setCustomQty(e.target.value)} min="1" />
        </div>
        <button className="custom-add-btn" onClick={handleCustomAdd}>+ Add to Bill</button>
      </div>

      <SizePicker
        product={pickerProduct}
        onSelect={handleSizeSelect}
        onClose={() => setPickerProduct(null)}
      />
    </>
  );
}
