// import { SHOP } from "./Header";
// import logoSrc from "../assets/logo.png";
// import { drawUnicodeText } from "../utils/malayalamFont";

// function getBillNumber() {
//   const stored = localStorage.getItem("ep_bill_counter");
//   const next = stored ? parseInt(stored) + 1 : 1001;
//   localStorage.setItem("ep_bill_counter", next);
//   return `EP-${next}`;
// }

// function getTodayDate() {
//   return new Date().toLocaleDateString("en-IN", {
//     day: "2-digit", month: "2-digit", year: "numeric",
//   });
// }

// function getBase64FromUrl(url) {
//   return new Promise((resolve) => {
//     const img = new Image();
//     img.crossOrigin = "anonymous";
//     img.onload = () => {
//       const canvas = document.createElement("canvas");
//       canvas.width = img.width;
//       canvas.height = img.height;
//       canvas.getContext("2d").drawImage(img, 0, 0);
//       resolve(canvas.toDataURL("image/jpeg"));
//     };
//     img.onerror = () => resolve(null);
//     img.src = url;
//   });
// }

// async function generatePDF(items, customer, total, billNo) {
//   const { jsPDF } = await import("jspdf");
//   const doc = new jsPDF({ unit: "mm", format: "a4" });

//   const pageW = 210;
//   const margin = 14;
//   const colWeight = 100;
//   const colQty    = 128;
//   const colRate   = 158;
//   const colAmt    = pageW - margin;
//   let y = 0;

//   // ── HEADER: dark banner full width ──────────────────────────
//   doc.setFillColor(15, 15, 15);
//   doc.rect(0, 0, pageW, 56, "F");

//   // Left red bar
//   doc.setFillColor(185, 28, 28);
//   doc.rect(0, 0, 6, 56, "F");
//   // Right green bar
//   doc.setFillColor(22, 101, 52);
//   doc.rect(pageW - 6, 0, 6, 56, "F");

//   // Decorative thin lines inside header
//   doc.setDrawColor(185, 28, 28);
//   doc.setLineWidth(0.3);
//   doc.line(6, 48, pageW - 6, 48);
//   doc.setDrawColor(22, 101, 52);
//   doc.setLineWidth(0.3);
//   doc.line(6, 50, pageW - 6, 50);

//   // Logo
//   try {
//     const logoB64 = await getBase64FromUrl(logoSrc);
//     if (logoB64) doc.addImage(logoB64, "JPEG", 10, 4, 44, 40);
//   } catch (e) {}

//   // Shop name — large, white
//   doc.setTextColor(255, 255, 255);
//   doc.setFont("helvetica", "bold");
//   doc.setFontSize(20);
//   doc.text(SHOP.name, 60, 18);

//   // Tagline
//   doc.setTextColor(134, 239, 172);
//   doc.setFont("helvetica", "italic");
//   doc.setFontSize(9);
//   doc.text(SHOP.tagline, 60, 26);

//   // Address & phone
//   doc.setTextColor(200, 200, 200);
//   doc.setFont("helvetica", "normal");
//   doc.setFontSize(8);
//   doc.text(SHOP.address, 60, 33);
//   doc.text("Ph: " + SHOP.phone, 60, 39);

//   // Bill no + date bottom right of header
//   doc.setTextColor(255, 220, 150);
//   doc.setFont("helvetica", "bold");
//   doc.setFontSize(8);
//   doc.text(`Bill No: ${billNo}`, pageW - margin - 6, 46, { align: "right" });
//   doc.text(`Date: ${getTodayDate()}`, pageW - margin - 6, 52, { align: "right" });

//   y = 56;

//   // ── CUSTOMER SECTION ────────────────────────────────────────
//   if (customer.name || customer.phone) {
//     doc.setFillColor(240, 253, 244);
//     doc.rect(0, y, pageW, 20, "F");
//     doc.setDrawColor(22, 101, 52);
//     doc.setLineWidth(0.4);
//     doc.line(0, y, pageW, y);
//     doc.line(0, y + 20, pageW, y + 20);

//     // Green left accent bar
//     doc.setFillColor(22, 101, 52);
//     doc.rect(0, y, 4, 20, "F");

//     // "BILLED TO" label
//     doc.setFont("helvetica", "bold");
//     doc.setFontSize(7.5);
//     doc.setTextColor(22, 101, 52);
//     doc.text("BILLED TO", margin + 2, y + 7);

//     // Customer name — larger font, Malayalam canvas render
//     if (customer.name) {
//       drawUnicodeText(doc, customer.name, margin + 2, y + 16, {
//         fontSize: 13,
//         color: "#0f4a23",
//         maxWidthMm: 110,
//       });
//     }

//     // Phone — right side, bigger
//     if (customer.phone) {
//       doc.setFont("helvetica", "bold");
//       doc.setFontSize(13);
//       doc.setTextColor(15, 74, 35);
//       doc.text(customer.phone, pageW - margin - 4, y + 15, { align: "right" });
//     }

//     y += 20;
//   }

//   y += 4;

//   // ── TABLE HEADER ────────────────────────────────────────────
//   doc.setFillColor(15, 15, 15);
//   doc.rect(margin - 2, y, pageW - margin * 2 + 4, 9, "F");
//   doc.setTextColor(255, 255, 255);
//   doc.setFont("helvetica", "bold");
//   doc.setFontSize(8);
//   doc.text("Product",      margin + 4,  y + 6.2);
//   doc.text("Weight",       colWeight,   y + 6.2, { align: "center" });
//   doc.text("Qty",          colQty,      y + 6.2, { align: "center" });
//   doc.text("Rate",         colRate,     y + 6.2, { align: "center" });
//   doc.text("Amount",       colAmt,      y + 6.2, { align: "right" });
//   y += 9;

//   // ── TABLE ROWS ───────────────────────────────────────────────
//   for (let idx = 0; idx < items.length; idx++) {
//     const item = items[idx];
//     const rowH = 12;

//     if (idx % 2 === 0) {
//       doc.setFillColor(250, 250, 248);
//       doc.rect(margin - 2, y, pageW - margin * 2 + 4, rowH, "F");
//     }

//     // Veg/nonveg dot
//     const isNonveg = item.type === "nonveg";
//     doc.setFillColor(isNonveg ? 185 : 22, isNonveg ? 28 : 101, isNonveg ? 28 : 52);
//     doc.circle(margin + 1.5, y + 6, 1.4, "F");

//     // Product name via canvas (supports Malayalam)
//     drawUnicodeText(doc, item.name, margin + 5, y + 9, {
//       fontSize: 10,
//       color: "#1a0a05",
//       maxWidthMm: 80,
//     });

//     // Weight, Qty, Rate, Amount — latin/numbers, use helvetica
//     doc.setFont("helvetica", "normal");
//     doc.setFontSize(9.5);
//     doc.setTextColor(40, 30, 15);
//     doc.text(item.weight || "-",                 colWeight, y + 8.5, { align: "center" });
//     doc.text(String(item.qty),                   colQty,    y + 8.5, { align: "center" });
//     doc.text(item.price.toFixed(2),              colRate,   y + 8.5, { align: "center" });
//     doc.text((item.price * item.qty).toFixed(2), colAmt,    y + 8.5, { align: "right" });

//     doc.setDrawColor(225, 215, 195);
//     doc.setLineWidth(0.2);
//     doc.line(margin - 2, y + rowH, pageW - margin + 2, y + rowH);
//     y += rowH;
//   }

//   y += 4;

//   // ── TOTAL ────────────────────────────────────────────────────
//   // Subtotal line
//   doc.setDrawColor(185, 28, 28);
//   doc.setLineWidth(0.5);
//   doc.line(pageW / 2, y, colAmt + 2, y);
//   y += 2;

//   doc.setFillColor(15, 15, 15);
//   doc.rect(0, y, pageW, 18, "F");
//   doc.setFillColor(22, 101, 52);
//   doc.rect(0, y, 6, 18, "F");
//   doc.setFillColor(185, 28, 28);
//   doc.rect(pageW - 6, y, 6, 18, "F");

//   doc.setFont("helvetica", "normal");
//   doc.setFontSize(9);
//   doc.setTextColor(134, 239, 172);
//   doc.text("TOTAL AMOUNT", margin + 8, y + 11);

//   doc.setFont("helvetica", "bold");
//   doc.setFontSize(16);
//   doc.setTextColor(255, 255, 255);
//   doc.text(`Rs. ${total.toFixed(2)}`, pageW - margin - 8, y + 12, { align: "right" });

//   y += 24;

//   // ── FOOTER ───────────────────────────────────────────────────
//   doc.setDrawColor(185, 28, 28);
//   doc.setLineWidth(0.3);
//   doc.line(margin, y, pageW / 2 - 8, y);
//   doc.setDrawColor(22, 101, 52);
//   doc.line(pageW / 2 + 8, y, pageW - margin, y);

//   y += 7;
//   doc.setFont("helvetica", "italic");
//   doc.setFontSize(10);
//   doc.setTextColor(100, 80, 60);
//   doc.text("Thank you for your purchase!", pageW / 2, y, { align: "center" });
//   y += 5;
//   doc.setFont("helvetica", "normal");
//   doc.setFontSize(8);
//   doc.setTextColor(160, 140, 120);
//   doc.text(`${SHOP.name}  ·  ${SHOP.phone}`, pageW / 2, y, { align: "center" });

//   const filename = `EP_Bill_${billNo}.pdf`;
//   doc.save(filename);
// }

// export default function BillSummary({ items, customer, onUpdateQty, onUpdatePrice, onRemove, onClear, total }) {
//   const hasItems = items.length > 0;

//   const handleDownload = async () => {
//     if (!hasItems) return;
//     const billNo = getBillNumber();
//     await generatePDF(items, customer, total, billNo);
//   };

//   const whatsappMessage = () => {
//     if (!hasItems) return "#";
//     const lines = items
//       .map((i) => `• ${i.name} ${i.weight || ""} x${i.qty} = Rs.${(i.price * i.qty).toFixed(2)}`)
//       .join("\n");
//     const msg = `*${SHOP.name}*\n${SHOP.address}\nPh: ${SHOP.phone}\n\n*Bill for ${customer.name || "Customer"}*\nDate: ${getTodayDate()}\n\n${lines}\n\n*Total: Rs.${total.toFixed(2)}*\n\nThank you for shopping with us!`;
//     const phone = customer.phone.replace(/\D/g, "");
//     return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
//   };

//   return (
//     <>
//       <div className="bill-box">
//         <div className="bill-box-header">🧾 Bill Items</div>
//         {!hasItems ? (
//           <div className="bill-empty">
//             <div className="bill-empty-icon">🫙</div>
//             <div>No items added yet</div>
//             <div style={{ fontSize: 12, marginTop: 4, color: "#BBA888" }}>
//               Go to Products tab to add items
//             </div>
//           </div>
//         ) : (
//           <>
//             {items.map((item) => (
//               <div key={item.id} className="bill-item">
//                 <div className="bill-item-left">
//                   <span className={`bill-type-dot ${item.type === "nonveg" ? "dot-nonveg" : "dot-veg"}`} />
//                   <div>
//                     <div className="bill-item-name">{item.name}</div>
//                     {item.weight && <div className="bill-item-weight">{item.weight}</div>}
//                   </div>
//                 </div>
//                 <input
//                   className="bill-item-price-input"
//                   type="number"
//                   inputMode="decimal"
//                   value={item.price}
//                   onChange={(e) => onUpdatePrice(item.id, e.target.value)}
//                   title="Edit price"
//                 />
//                 <div className="qty-control">
//                   <button className="qty-btn" onClick={() => onUpdateQty(item.id, item.qty - 1)}>−</button>
//                   <span className="qty-num">{item.qty}</span>
//                   <button className="qty-btn" onClick={() => onUpdateQty(item.id, item.qty + 1)}>+</button>
//                 </div>
//                 <div className="bill-item-total">₹{(item.price * item.qty).toFixed(2)}</div>
//                 <button className="remove-btn" onClick={() => onRemove(item.id)}>×</button>
//               </div>
//             ))}
//             <div className="bill-total-row">
//               <span className="bill-total-label">Total Amount</span>
//               <span className="bill-total-amount">₹{total.toFixed(2)}</span>
//             </div>
//           </>
//         )}
//       </div>

//       <div className="action-btns">
//         <button className={`btn-download ${!hasItems ? "btn-disabled" : ""}`} onClick={handleDownload}>
//           ⬇ Download Bill PDF
//         </button>
//         <a
//           className={`btn-whatsapp ${!hasItems || !customer.phone ? "btn-disabled" : ""}`}
//           href={whatsappMessage()}
//           target="_blank"
//           rel="noreferrer"
//           style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}
//         >
//           <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
//             <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
//             <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.528 5.85L.057 23.5l5.793-1.452A11.942 11.942 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.002-1.366l-.358-.213-3.44.862.876-3.349-.234-.375A9.818 9.818 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z"/>
//           </svg>
//           Open in WhatsApp
//         </a>
//         <button className={`btn-clear ${!hasItems ? "btn-disabled" : ""}`} onClick={onClear}>
//           🗑 Clear & New Bill
//         </button>
//       </div>
//       <div style={{ fontSize:12, color:"#BBA888", textAlign:"center", paddingBottom:8 }}>
//         Download the PDF first, then tap Open in WhatsApp to send it
//       </div>
//     </>
//   );
// }

import { SHOP } from "./Header";
import logoSrc from "../assets/logo.png";
import qrSrc from "../assets/qr.png";
import { drawUnicodeText } from "../utils/malayalamFont";

function getTodayDate() {
  return new Date().toLocaleDateString("en-IN", {
    day: "2-digit", month: "2-digit", year: "numeric",
  });
}

function getBase64FromUrl(url) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      canvas.getContext("2d").drawImage(img, 0, 0);
      resolve(canvas.toDataURL("image/png"));
    };
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

async function generatePDF(items, customer, total) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "mm", format: "a4" });

  const pageW = 210;
  const margin = 14;
  const colWeight = 100;
  const colQty = 128;
  const colRate = 158;
  const colAmt = pageW - margin;
  let y = 0;

  // ── HEADER ──────────────────────────────────────────────────
  // Background: deep forest green (from logo green)
  doc.setFillColor(15, 74, 35);
  doc.rect(0, 0, pageW, 62, "F");

  // Top accent strip: chilli red
  doc.setFillColor(185, 28, 28);
  doc.rect(0, 0, pageW, 4, "F");

  // Bottom accent strip: lime green
  doc.setFillColor(101, 163, 13);
  doc.rect(0, 58, pageW, 4, "F");

  // Subtle mid-line separator
  doc.setDrawColor(255, 255, 255);
  doc.setLineWidth(0.15);
  doc.setLineDashPattern([2, 3], 0);
  doc.line(margin, 34, pageW - margin, 34);
  doc.setLineDashPattern([], 0);

  // ── LOGO (left) ──────────────────────────────────────────────
  try {
    const logoB64 = await getBase64FromUrl(logoSrc);
    if (logoB64) doc.addImage(logoB64, "PNG", 6, 4, 52, 52);
  } catch (e) { }

  // ── SHOP INFO (center) ───────────────────────────────────────
  const cx = pageW / 2;

  // Shop name
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.setTextColor(255, 255, 255);
  doc.text(SHOP.name, cx, 20, { align: "center" });

  // Tagline
  doc.setFont("helvetica", "italic");
  doc.setFontSize(8.5);
  doc.setTextColor(134, 239, 172);
  doc.text(SHOP.tagline, cx, 28, { align: "center" });

  // Address
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(209, 250, 229);
  doc.text(SHOP.address, cx, 40, { align: "center" });

  // Phone with icon-like label
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(253, 224, 71);
  doc.text("Ph: " + SHOP.phone, cx, 49, { align: "center" });

  // Date bottom-center
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(167, 243, 208);
  doc.text(`Date: ${getTodayDate()}`, cx, 56, { align: "center" });

  // ── QR CODE (right) ──────────────────────────────────────────
  try {
    const qrB64 = await getBase64FromUrl(qrSrc);
    if (qrB64) {
      // White square background behind QR — smaller size
      doc.setFillColor(255, 255, 255);
      doc.roundedRect(pageW - 44, 8, 36, 36, 2, 2, "F");
      doc.addImage(qrB64, "PNG", pageW - 42, 10, 32, 32);
    }
  } catch (e) { }

  y = 62;

  // ── CUSTOMER SECTION ────────────────────────────────────────
  if (customer.name || customer.phone) {
    doc.setFillColor(240, 253, 244);
    doc.rect(0, y, pageW, 20, "F");
    doc.setDrawColor(22, 101, 52);
    doc.setLineWidth(0.4);
    doc.line(0, y, pageW, y);
    doc.line(0, y + 20, pageW, y + 20);

    doc.setFillColor(22, 101, 52);
    doc.rect(0, y, 4, 20, "F");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    doc.setTextColor(22, 101, 52);
    doc.text("BILLED TO", margin + 2, y + 7);

    if (customer.name) {
      drawUnicodeText(doc, customer.name, margin + 2, y + 17, {
        fontSize: 17,
        color: "#0f4a23",
        fontWeight: "bold",
        maxWidthMm: 110,
      });
    }

    if (customer.phone) {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(13);
      doc.setTextColor(15, 74, 35);
      doc.text(customer.phone, pageW - margin - 4, y + 15, { align: "right" });
    }

    y += 20;
  }

  y += 4;

  // ── TABLE HEADER ────────────────────────────────────────────
  // Red-tinted dark header for table
  doc.setFillColor(30, 10, 10);
  doc.rect(margin - 2, y, pageW - margin * 2 + 4, 9, "F");

  // Left accent pip
  doc.setFillColor(185, 28, 28);
  doc.rect(margin - 2, y, 3, 9, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.text("Product", margin + 5, y + 6.2);
  doc.text("Weight", colWeight, y + 6.2, { align: "center" });
  doc.text("Qty", colQty, y + 6.2, { align: "center" });
  doc.text("Rate", colRate, y + 6.2, { align: "center" });
  doc.text("Amount", colAmt, y + 6.2, { align: "right" });
  y += 9;

  // ── TABLE ROWS ───────────────────────────────────────────────
  for (let idx = 0; idx < items.length; idx++) {
    const item = items[idx];
    const rowH = 12;

    if (idx % 2 === 0) {
      doc.setFillColor(250, 250, 248);
      doc.rect(margin - 2, y, pageW - margin * 2 + 4, rowH, "F");
    }

    const isNonveg = item.type === "nonveg";
    doc.setFillColor(isNonveg ? 185 : 22, isNonveg ? 28 : 101, isNonveg ? 28 : 52);
    doc.circle(margin + 1.5, y + 6, 1.4, "F");

    drawUnicodeText(doc, item.name, margin + 5, y + 9, {
      fontSize: 10,
      color: "#1a0a05",
      maxWidthMm: 80,
    });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(40, 30, 15);
    doc.text(item.weight || "-", colWeight, y + 8.5, { align: "center" });
    doc.text(String(item.qty), colQty, y + 8.5, { align: "center" });
    doc.text(item.price.toFixed(2), colRate, y + 8.5, { align: "center" });
    doc.text((item.price * item.qty).toFixed(2), colAmt, y + 8.5, { align: "right" });

    doc.setDrawColor(225, 215, 195);
    doc.setLineWidth(0.2);
    doc.line(margin - 2, y + rowH, pageW - margin + 2, y + rowH);
    y += rowH;
  }

  y += 4;

  // ── TOTAL ────────────────────────────────────────────────────
  doc.setDrawColor(185, 28, 28);
  doc.setLineWidth(0.5);
  doc.line(pageW / 2, y, colAmt + 2, y);
  y += 2;

  // Total bar: deep green left, red accent right
  doc.setFillColor(15, 74, 35);
  doc.rect(0, y, pageW, 18, "F");
  doc.setFillColor(185, 28, 28);
  doc.rect(0, y, 6, 18, "F");
  doc.setFillColor(101, 163, 13);
  doc.rect(pageW - 6, y, 6, 18, "F");

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(134, 239, 172);
  doc.text("TOTAL AMOUNT", margin + 8, y + 11);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.setTextColor(255, 255, 255);
  doc.text(`Rs. ${total.toFixed(2)}`, pageW - margin - 8, y + 12, { align: "right" });

  y += 24;

  // ── FOOTER ───────────────────────────────────────────────────
  // Divider lines flanking center
  doc.setDrawColor(185, 28, 28);
  doc.setLineWidth(0.3);
  doc.line(margin, y, pageW / 2 - 10, y);
  doc.setDrawColor(101, 163, 13);
  doc.line(pageW / 2 + 10, y, pageW - margin, y);

  // Small chilli/lime emoji substitute: colored dots
  doc.setFillColor(185, 28, 28);
  doc.circle(pageW / 2 - 5, y, 1.2, "F");
  doc.setFillColor(101, 163, 13);
  doc.circle(pageW / 2 + 5, y, 1.2, "F");

  y += 7;
  doc.setFont("helvetica", "italic");
  doc.setFontSize(10);
  doc.setTextColor(100, 80, 60);
  doc.text("Thank you for your purchase!", pageW / 2, y, { align: "center" });
  y += 5;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(160, 140, 120);
  doc.text(`${SHOP.name}  ·  ${SHOP.phone}`, pageW / 2, y, { align: "center" });

  // Social media line
  y += 6;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.5);
  doc.setTextColor(185, 28, 28);
  doc.text("Instagram:", pageW / 2 - 52, y);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(80, 60, 40);
  doc.text("erivum_puliyum", pageW / 2 - 35, y);

  // Facebook label
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.5);
  doc.setTextColor(22, 101, 52);
  doc.text("Facebook:", pageW / 2 + 4, y);

  // Facebook Malayalam name via canvas
  drawUnicodeText(doc, "എരിവും പുളിയും", pageW / 2 + 22, y + 1, {
    fontSize: 8,
    color: "#503c28",
    maxWidthMm: 50,
  });

  const filename = `EP_Bill_${Date.now()}.pdf`;
  doc.save(filename);
}

export default function BillSummary({ items, customer, onUpdateQty, onUpdatePrice, onRemove, onClear, total }) {
  const hasItems = items.length > 0;

  const handleDownload = async () => {
    if (!hasItems) return;
    await generatePDF(items, customer, total);
  };

  const whatsappMessage = () => {
    if (!hasItems) return "#";
    const lines = items
      .map((i) => `• ${i.name} ${i.weight || ""} x${i.qty} = Rs.${(i.price * i.qty).toFixed(2)}`)
      .join("\n");
    // const msg = `*${SHOP.name}*\n${SHOP.address}\nPh: ${SHOP.phone}\n\n*Hi ${customer.name || "Customer"}*\nDate: ${getTodayDate()}\n\n${lines}\n\n*Total: Rs.${total.toFixed(2)}*\n\nThank you for shopping with us!`;
    const msg = 
`👋 *Hi ${customer.name || "Customer"}!*
🛍️ Here is your bill from *${SHOP.name}*
${"─".repeat(30)}
📅 Date: ${getTodayDate()}
${"─".repeat(30)}
🧾 *Order Summary*

${lines}
${"─".repeat(30)}
💰 *Total: Rs. ${total.toFixed(2)}*
${"─".repeat(30)}
🏪 *${SHOP.name}*
📍 ${SHOP.address}
📞 Ph: ${SHOP.phone}
${"─".repeat(30)}
✅ Thank you for choosing us!
🙏 Visit again!`;
    const phone = customer.phone.replace(/\D/g, "");
    return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <>
      <div className="bill-box">
        <div className="bill-box-header">🧾 Bill Items</div>
        {!hasItems ? (
          <div className="bill-empty">
            <div className="bill-empty-icon">🫙</div>
            <div>No items added yet</div>
            <div style={{ fontSize: 12, marginTop: 4, color: "#BBA888" }}>
              Go to Products tab to add items
            </div>
          </div>
        ) : (
          <>
            {items.map((item) => (
              <div key={item.id} className="bill-item">
                <div className="bill-item-left">
                  <span className={`bill-type-dot ${item.type === "nonveg" ? "dot-nonveg" : "dot-veg"}`} />
                  <div>
                    <div className="bill-item-name">{item.name}</div>
                    {item.weight && <div className="bill-item-weight">{item.weight}</div>}
                  </div>
                </div>
                <input
                  className="bill-item-price-input"
                  type="number"
                  inputMode="decimal"
                  value={item.price}
                  onChange={(e) => onUpdatePrice(item.id, e.target.value)}
                  title="Edit price"
                />
                <div className="qty-control">
                  <button className="qty-btn" onClick={() => onUpdateQty(item.id, item.qty - 1)}>−</button>
                  <span className="qty-num">{item.qty}</span>
                  <button className="qty-btn" onClick={() => onUpdateQty(item.id, item.qty + 1)}>+</button>
                </div>
                <div className="bill-item-total">₹{(item.price * item.qty).toFixed(2)}</div>
                <button className="remove-btn" onClick={() => onRemove(item.id)}>×</button>
              </div>
            ))}
            <div className="bill-total-row">
              <span className="bill-total-label">Total Amount</span>
              <span className="bill-total-amount">₹{total.toFixed(2)}</span>
            </div>
          </>
        )}
      </div>

      <div className="action-btns">
        <button className={`btn-download ${!hasItems ? "btn-disabled" : ""}`} onClick={handleDownload}>
          ⬇ Download Bill PDF
        </button>
        <a
          className={`btn-whatsapp ${!hasItems || !customer.phone ? "btn-disabled" : ""}`}
          href={whatsappMessage()}
          target="_blank"
          rel="noreferrer"
          style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.528 5.85L.057 23.5l5.793-1.452A11.942 11.942 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.002-1.366l-.358-.213-3.44.862.876-3.349-.234-.375A9.818 9.818 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z" />
          </svg>
          Open in WhatsApp
        </a>
        <button className={`btn-clear ${!hasItems ? "btn-disabled" : ""}`} onClick={onClear}>
          🗑 Clear & New Bill
        </button>
      </div>
      <div style={{ fontSize: 12, color: "#BBA888", textAlign: "center", paddingBottom: 8 }}>
        Download the PDF first, then tap Open in WhatsApp to send it
      </div>
    </>
  );
}