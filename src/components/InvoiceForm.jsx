
// import { useState, useEffect, useRef } from "react";
// import Swal from "sweetalert2";

// export default function InvoiceForm({ invoice, setInvoice }) {
//   const emptyItem = {
//     name: "",
//     qty: "",
//     price: "",
//     size: "",
//     discountPercent: "",
//     discountFlat: "",
//   };

//   const [item, setItem] = useState(emptyItem);
//   const [errors, setErrors] = useState({});
//   const [overallTemp, setOverallTemp] = useState({
//     percent: invoice.overallDiscountPercent || "",
//     flat: invoice.overallDiscountFlat || "",
//   });

//   // ==== Refs for navigation ====
//   const customerRef = useRef(null);
//   const phoneRef = useRef(null);
//   const emailRef = useRef(null);
//   const addressRef = useRef(null);

//   const nameRef = useRef(null);
//   const qtyRef = useRef(null);
//   const sizeRef = useRef(null);
//   const priceRef = useRef(null);

//   const gstRef = useRef(null);
//   const cgstRef = useRef(null);
//   const sgstRef = useRef(null);
//   const addBtnRef = useRef(null);

//   const overallPercentRef = useRef(null);
//   const overallFlatRef = useRef(null);
//   const applyBtnRef = useRef(null);

//   const goNext = (e, nextRef) => {
//     if (e.key === "Enter") {
//       e.preventDefault();
//       nextRef?.current?.focus();
//     }
//   };

//   // === Clear errors ===
//   useEffect(() => {
//     if (Object.keys(errors).length > 0) {
//       const timer = setTimeout(() => setErrors({}), 1000);
//       return () => clearTimeout(timer);
//     }
//   }, [errors]);

//   const handleAddItem = () => {
//     const newErrors = {};
//     if (!item.name.trim()) newErrors.name = "Product name is required";
//     if (item.price === "" || isNaN(item.price))
//       newErrors.price = "Price is required and must be a number";

//     if (Object.keys(newErrors).length > 0) {
//       setErrors(newErrors);
//       return;
//     }

//     const safeItem = {
//       name: item.name.trim(),
//       qty: item.qty === "" || isNaN(item.qty) ? 1 : Number(item.qty),
//       price: parseFloat(item.price),
//       size: item.size || "",
//       discountPercent: Number(item.discountPercent) || 0,
//       discountFlat: Number(item.discountFlat) || 0,
//     };

//     setInvoice({ ...invoice, items: [...invoice.items, safeItem] });
//     setItem(emptyItem);
//     setErrors({});

//     Swal.fire({
//       icon: "success",
//       title: "Product Added",
//       text: `"${safeItem.name}" has been added successfully!`,
//       timer: 1500,
//       showConfirmButton: false,
//     });
//   };

//   const handleResetItem = () => {
//     setItem(emptyItem);
//     setErrors({});
//   };

//   const handleApplyDiscount = () => {
//     setInvoice({
//       ...invoice,
//       overallDiscountPercent: +overallTemp.percent || 0,
//       overallDiscountFlat: +overallTemp.flat || 0,
//     });
//   };

//   const isResetDisabled =
//     !item.name &&
//     !item.qty &&
//     !item.price &&
//     !item.size &&
//     !item.discountPercent &&
//     !item.discountFlat;

//   return (
//     <div className="card p-3 shadow-sm mb-4">
//       {/* ================= CUSTOMER INFO ================= */}
//       <h5 className="mb-3">Customer Details</h5>
//       <div className="row g-3">
//         <div className="col-12 col-md-6 col-lg-3">
//           <label className="form-label">Customer Name</label>
//           <input
//             ref={customerRef}
//             type="text"
//             placeholder="Enter customer name"
//             className="form-control"
//             value={invoice.customer}
//             onChange={(e) =>
//               setInvoice({ ...invoice, customer: e.target.value })
//             }
//             onKeyDown={(e) => goNext(e, phoneRef)}
//           />
//         </div>

//         <div className="col-12 col-md-6 col-lg-3">
//           <label className="form-label">Phone</label>
//           <input
//             ref={phoneRef}
//             type="tel"
//             placeholder="Enter phone number"
//             className="form-control"
//             value={invoice.phone || ""}
//             onChange={(e) => setInvoice({ ...invoice, phone: e.target.value })}
//             onKeyDown={(e) => goNext(e, emailRef)}
//           />
//         </div>

//         <div className="col-12 col-md-6 col-lg-3">
//           <label className="form-label">Email</label>
//           <input
//             ref={emailRef}
//             type="email"
//             placeholder="Enter email"
//             className="form-control"
//             value={invoice.email || ""}
//             onChange={(e) => setInvoice({ ...invoice, email: e.target.value })}
//             onKeyDown={(e) => goNext(e, addressRef)}
//           />
//         </div>

//         <div className="col-12 col-md-6 col-lg-3">
//           <label className="form-label">Address</label>
//           <input
//             ref={addressRef}
//             type="text"
//             placeholder="Enter address"
//             className="form-control"
//             value={invoice.address || ""}
//             onChange={(e) =>
//               setInvoice({ ...invoice, address: e.target.value })
//             }
//             onKeyDown={(e) => goNext(e, nameRef)}
//           />
//         </div>
//       </div>

//       {/* ================= PRODUCT SECTION ================= */}
//       <h5 className="mt-4 mb-3">Add Product</h5>
//       <div className="row g-2 align-items-end">
//         <div className="col-12 col-sm-6 col-lg-4">
//           <input
//             ref={nameRef}
//             type="text"
//             placeholder="Enter product name"
//             className={`form-control ${errors.name ? "is-invalid" : ""}`}
//             value={item.name}
//             onChange={(e) => {
//               setItem({ ...item, name: e.target.value });
//               setErrors((prev) => ({ ...prev, name: "" }));
//             }}
//             onKeyDown={(e) => goNext(e, qtyRef)}
//           />
//           {errors.name && <div className="invalid-feedback">{errors.name}</div>}
//         </div>

//         <div className="col-6 col-sm-3 col-lg-2">
//           <input
//             ref={qtyRef}
//             type="number"
//             placeholder="Qty (default 1)"
//             inputMode="numeric"
//             className="form-control"
//             value={item.qty}
//             onChange={(e) => {
//               const onlyDigits = e.target.value.replace(/\D+/g, "");
//               setItem({ ...item, qty: onlyDigits });
//             }}
//             onKeyDown={(e) => goNext(e, sizeRef)}
//           />
//         </div>

//         <div className="col-6 col-sm-3 col-lg-3">
//           <input
//             ref={sizeRef}
//             type="text"
//             placeholder="Size"
//             className="form-control"
//             value={item.size}
//             onChange={(e) => setItem({ ...item, size: e.target.value })}
//             onKeyDown={(e) => goNext(e, priceRef)}
//           />
//         </div>

//         <div className="col-6 col-sm-3 col-lg-3">
//           <input
//             ref={priceRef}
//             type="text"
//             placeholder="Price"
//             className={`form-control ${errors.price ? "is-invalid" : ""}`}
//             value={item.price}
//             onChange={(e) => {
//               setItem({ ...item, price: e.target.value });
//               setErrors((prev) => ({ ...prev, price: "" }));
//             }}
//             onKeyDown={(e) => goNext(e, gstRef)} // ✅ Jump directly to GST
//           />
//           {errors.price && (
//             <div className="invalid-feedback">{errors.price}</div>
//           )}
//         </div>
//       </div>

//       {/* ================= TAXES & BUTTONS ================= */}
//       <div className="mt-4 row g-2 align-items-end">
//         <div className="col-12 col-sm-6 col-md-3">
//           <label className="form-label">GST %</label>
//           <input
//             ref={gstRef}
//             type="number"
//             className="form-control"
//             placeholder="GST %"
//             value={invoice.gst}
//             onChange={(e) => setInvoice({ ...invoice, gst: e.target.value })}
//             onKeyDown={(e) => goNext(e, cgstRef)}
//           />
//         </div>

//         <div className="col-12 col-sm-6 col-md-3">
//           <label className="form-label">CGST %</label>
//           <input
//             ref={cgstRef}
//             type="number"
//             className="form-control"
//             placeholder="CGST %"
//             value={invoice.cgst}
//             onChange={(e) => setInvoice({ ...invoice, cgst: e.target.value })}
//             onKeyDown={(e) => goNext(e, sgstRef)}
//           />
//         </div>

//         <div className="col-12 col-sm-6 col-md-3">
//           <label className="form-label">SGST %</label>
//           <input
//             ref={sgstRef}
//             type="number"
//             className="form-control"
//             placeholder="SGST %"
//             value={invoice.sgst}
//             onChange={(e) => setInvoice({ ...invoice, sgst: e.target.value })}
//             onKeyDown={(e) => goNext(e, addBtnRef)}
//           />
//         </div>

//         <div className="col-12 col-md-3 d-flex flex-column flex-md-row gap-2 mt-2 mt-md-4">
//           <button
//             ref={addBtnRef}
//             className="btn btn-primary flex-fill"
//             onClick={handleAddItem}
//             onKeyDown={(e) => goNext(e, overallPercentRef)}
//           >
//             Add
//           </button>
//           <button
//             className="btn btn-secondary flex-fill"
//             onClick={handleResetItem}
//             disabled={isResetDisabled}
//           >
//             Reset
//           </button>
//         </div>
//       </div>

//       {/* ================= OVERALL DISCOUNT ================= */}
//       <div className="mt-4">
//         <label className="form-label">Overall Discount (%) or Flat</label>
//         <div className="row g-2 align-items-end">
//           <div className="col-12 col-sm-6 col-md-3">
//             <input
//               ref={overallPercentRef}
//               type="number"
//               placeholder="Overall Disc %"
//               className="form-control"
//               value={overallTemp.percent}
//               onChange={(e) =>
//                 setOverallTemp({ ...overallTemp, percent: e.target.value })
//               }
//               onKeyDown={(e) => goNext(e, overallFlatRef)}
//             />
//           </div>
//           <div className="col-12 col-sm-6 col-md-3">
//             <input
//               ref={overallFlatRef}
//               type="number"
//               placeholder="Overall Disc Amt"
//               className="form-control"
//               value={overallTemp.flat}
//               onChange={(e) =>
//                 setOverallTemp({ ...overallTemp, flat: e.target.value })
//               }
//               onKeyDown={(e) => goNext(e, applyBtnRef)}
//             />
//           </div>
//           <div className="col-auto">
//             <button
//               ref={applyBtnRef}
//               className="btn btn-success"
//               onClick={handleApplyDiscount}
//               disabled={
//                 (!overallTemp.percent || overallTemp.percent === "0") &&
//                 (!overallTemp.flat || overallTemp.flat === "0")
//               }
//             >
//               Apply
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
import { useState, useEffect, useRef } from "react";
import Swal from "sweetalert2";

export default function InvoiceForm({ invoice, setInvoice }) {
  const emptyItem = {
    name: "",
    qty: "",
    price: "",
    size: "",
    discountPercent: "",
    discountFlat: "",
  };

  const [item, setItem] = useState(emptyItem);
  const [errors, setErrors] = useState({});
  const [overallTemp, setOverallTemp] = useState({
    percent: invoice.overallDiscountPercent || "",
    flat: invoice.overallDiscountFlat || "",
  });

  // ==== Refs for navigation ====
  const customerRef = useRef(null);
  const phoneRef = useRef(null);
  const emailRef = useRef(null);
  const addressRef = useRef(null);

  const nameRef = useRef(null);
  const qtyRef = useRef(null);
  const sizeRef = useRef(null);
  const priceRef = useRef(null);

  const gstRef = useRef(null);
  const cgstRef = useRef(null);
  const sgstRef = useRef(null);
  const addBtnRef = useRef(null);

  const overallPercentRef = useRef(null);
  const overallFlatRef = useRef(null);
  const applyBtnRef = useRef(null);

  const goNext = (e, nextRef) => {
    if (e.key === "Enter") {
      e.preventDefault();
      nextRef?.current?.focus();
    }
  };

  // === Clear errors ===
  useEffect(() => {
    if (Object.keys(errors).length > 0) {
      const timer = setTimeout(() => setErrors({}), 2000);
      return () => clearTimeout(timer);
    }
  }, [errors]);

  // === Validate customer fields ===
  const validateCustomerFields = () => {
    const newErrors = {};
   // ✅ Customer Name validation
    if (!invoice.customer || !invoice.customer.trim()) {
      newErrors.customer = "Please provide customer name";
    }

    // phone validation (required, numeric, 10 digits max)
    if (!invoice.phone || !/^\d{10}$/.test(invoice.phone)) {
      newErrors.phone = "Phone must be a 10-digit number";
    }

    // email validation
    // if (
    //   !invoice.email ||
    //   !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(invoice.email)
    // ) {
    //   newErrors.email = "Please enter a valid email address";
    // }

    setErrors((prev) => ({ ...prev, ...newErrors }));
    return Object.keys(newErrors).length === 0;
  };

  const handleAddItem = () => {
    const newErrors = {};

    // product name validation
    if (!item.name.trim()) newErrors.name = "Product name is required";

    // price validation
    if (item.price === "" || isNaN(item.price))
      newErrors.price = "Price is required and must be a number";

    // also validate customer fields before allowing add
    if (!validateCustomerFields()) return;

    if (Object.keys(newErrors).length > 0) {
      setErrors((prev) => ({ ...prev, ...newErrors }));
      return;
    }

    const safeItem = {
      name: item.name.trim(),
      qty: item.qty === "" || isNaN(item.qty) ? 1 : Number(item.qty),
      price: parseFloat(item.price),
      size: item.size || "",
      discountPercent: Number(item.discountPercent) || 0,
      discountFlat: Number(item.discountFlat) || 0,
    };

    setInvoice({ ...invoice, items: [...invoice.items, safeItem] });
    setItem(emptyItem);
    setErrors({});

    Swal.fire({
      icon: "success",
      title: "Product Added",
      text: `"${safeItem.name}" has been added successfully!`,
      timer: 1500,
      showConfirmButton: false,
    });
  };

  const handleResetItem = () => {
    setItem(emptyItem);
    setErrors({});
  };

  const handleApplyDiscount = () => {
    setInvoice({
      ...invoice,
      overallDiscountPercent: +overallTemp.percent || 0,
      overallDiscountFlat: +overallTemp.flat || 0,
    });
  };

  const isResetDisabled =
    !item.name &&
    !item.qty &&
    !item.price &&
    !item.size &&
    !item.discountPercent &&
    !item.discountFlat;

  return (
    <div className="card p-3 shadow-sm mb-4">
      {/* ================= CUSTOMER INFO ================= */}
      <h5 className="mb-3">Customer Details</h5>
      <div className="row g-3">
        <div className="col-12 col-md-6 col-lg-3">
          <label className="form-label">Customer Name</label>
          <input
            ref={customerRef}
            type="text"
            placeholder="Enter customer name"
            className={`form-control ${errors.customer ? "is-invalid" : ""}`}
            value={invoice.customer}
            onChange={(e) =>
              setInvoice({ ...invoice, customer: e.target.value })
            }
            onKeyDown={(e) => goNext(e, phoneRef)}
          />
               {errors.customer && (
            <div className="invalid-feedback">{errors.customer}</div>
          )}
        </div>

        <div className="col-12 col-md-6 col-lg-3">
          <label className="form-label">Phone</label>
          <input
            ref={phoneRef}
            type="tel"
            placeholder="Enter phone number"
            className={`form-control ${errors.phone ? "is-invalid" : ""}`}
            value={invoice.phone || ""}
            onChange={(e) =>
              setInvoice({
                ...invoice,
                phone: e.target.value.replace(/\D/g, "").slice(0, 10),
              })
            }
            onKeyDown={(e) => goNext(e, emailRef)}
          />
          {errors.phone && (
            <div className="invalid-feedback">{errors.phone}</div>
          )}
        </div>

        <div className="col-12 col-md-6 col-lg-3">
          <label className="form-label">Email</label>
          <input
            ref={emailRef}
            type="email"
            placeholder="Enter email"
            className={`form-control ${errors.email ? "is-invalid" : ""}`}
            value={invoice.email || ""}
            onChange={(e) => setInvoice({ ...invoice, email: e.target.value })}
            onKeyDown={(e) => goNext(e, addressRef)}
          />
          {errors.email && (
            <div className="invalid-feedback">{errors.email}</div>
          )}
        </div>

        <div className="col-12 col-md-6 col-lg-3">
          <label className="form-label">Address</label>
          <input
            ref={addressRef}
            type="text"
            placeholder="Enter address"
            className="form-control"
            value={invoice.address || ""}
            onChange={(e) =>
              setInvoice({ ...invoice, address: e.target.value })
            }
            onKeyDown={(e) => goNext(e, nameRef)}
          />
        </div>
      </div>

      {/* ================= PRODUCT SECTION ================= */}
      <h5 className="mt-4 mb-3">Add Product</h5>
      <div className="row g-2 align-items-end">
        <div className="col-12 col-sm-6 col-lg-4">
          <input
            ref={nameRef}
            type="text"
            placeholder="Enter product name"
            className={`form-control ${errors.name ? "is-invalid" : ""}`}
            value={item.name}
            onChange={(e) => {
              setItem({ ...item, name: e.target.value });
              setErrors((prev) => ({ ...prev, name: "" }));
            }}
            onKeyDown={(e) => goNext(e, qtyRef)}
          />
          {errors.name && <div className="invalid-feedback">{errors.name}</div>}
        </div>

        <div className="col-6 col-sm-3 col-lg-2">
          <input
            ref={qtyRef}
            type="number"
            placeholder="Qty (default 1)"
            inputMode="numeric"
            className="form-control"
            value={item.qty}
            onChange={(e) => {
              const onlyDigits = e.target.value.replace(/\D+/g, "");
              setItem({ ...item, qty: onlyDigits });
            }}
            onKeyDown={(e) => goNext(e, sizeRef)}
          />
        </div>

        <div className="col-6 col-sm-3 col-lg-3">
          <input
            ref={sizeRef}
            type="text"
            placeholder="Size"
            className="form-control"
            value={item.size}
            onChange={(e) => setItem({ ...item, size: e.target.value })}
            onKeyDown={(e) => goNext(e, priceRef)}
          />
        </div>

        <div className="col-6 col-sm-3 col-lg-3">
          <input
            ref={priceRef}
            type="text"
            placeholder="Price"
            className={`form-control ${errors.price ? "is-invalid" : ""}`}
            value={item.price}
            onChange={(e) => {
              setItem({ ...item, price: e.target.value });
              setErrors((prev) => ({ ...prev, price: "" }));
            }}
            onKeyDown={(e) => goNext(e, gstRef)} // ✅ Jump directly to GST
          />
          {errors.price && (
            <div className="invalid-feedback">{errors.price}</div>
          )}
        </div>
      </div>

      {/* ================= TAXES & BUTTONS ================= */}
      <div className="mt-4 row g-2 align-items-end">
        <div className="col-12 col-sm-6 col-md-3">
          <label className="form-label">GST %</label>
          <input
            ref={gstRef}
            type="number"
            className="form-control"
            placeholder="GST %"
            value={invoice.gst}
            onChange={(e) => setInvoice({ ...invoice, gst: e.target.value })}
            onKeyDown={(e) => goNext(e, cgstRef)}
          />
        </div>

        <div className="col-12 col-sm-6 col-md-3">
          <label className="form-label">CGST %</label>
          <input
            ref={cgstRef}
            type="number"
            className="form-control"
            placeholder="CGST %"
            value={invoice.cgst}
            onChange={(e) => setInvoice({ ...invoice, cgst: e.target.value })}
            onKeyDown={(e) => goNext(e, sgstRef)}
          />
        </div>

        <div className="col-12 col-sm-6 col-md-3">
          <label className="form-label">SGST %</label>
          <input
            ref={sgstRef}
            type="number"
            className="form-control"
            placeholder="SGST %"
            value={invoice.sgst}
            onChange={(e) => setInvoice({ ...invoice, sgst: e.target.value })}
            onKeyDown={(e) => goNext(e, addBtnRef)}
          />
        </div>

        <div className="col-12 col-md-3 d-flex flex-column flex-md-row gap-2 mt-2 mt-md-4">
          <button
            ref={addBtnRef}
            className="btn btn-primary flex-fill"
            onClick={handleAddItem}
            onKeyDown={(e) => goNext(e, overallPercentRef)}
          >
            Add
          </button>
          <button
            className="btn btn-secondary flex-fill"
            onClick={handleResetItem}
            disabled={isResetDisabled}
          >
            Reset
          </button>
        </div>
      </div>

      {/* ================= OVERALL DISCOUNT ================= */}
      <div className="mt-4">
        <label className="form-label">Overall Discount (%) or Flat</label>
        <div className="row g-2 align-items-end">
          <div className="col-12 col-sm-6 col-md-3">
            <input
              ref={overallPercentRef}
              type="number"
              placeholder="Overall Disc %"
              className="form-control"
              value={overallTemp.percent}
              onChange={(e) =>
                setOverallTemp({ ...overallTemp, percent: e.target.value })
              }
              onKeyDown={(e) => goNext(e, overallFlatRef)}
            />
          </div>
          <div className="col-12 col-sm-6 col-md-3">
            <input
              ref={overallFlatRef}
              type="number"
              placeholder="Overall Disc Amt"
              className="form-control"
              value={overallTemp.flat}
              onChange={(e) =>
                setOverallTemp({ ...overallTemp, flat: e.target.value })
              }
              onKeyDown={(e) => goNext(e, applyBtnRef)}
            />
          </div>
          <div className="col-auto">
            <button
              ref={applyBtnRef}
              className="btn btn-success"
              onClick={handleApplyDiscount}
              disabled={
                (!overallTemp.percent || overallTemp.percent === "0") &&
                (!overallTemp.flat || overallTemp.flat === "0")
              }
            >
              Apply
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
