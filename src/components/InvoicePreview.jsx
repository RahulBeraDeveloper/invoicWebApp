
// import { useState, useEffect } from "react";
// import Swal from "sweetalert2";
// import Confetti from "react-confetti";
// import generatePDF from "../utils/pdfGenerator";

// export default function InvoicePreview({ invoice, setInvoice }) {
//   const [loading, setLoading] = useState(false);
//   const [celebrate, setCelebrate] = useState(false);
//   const [windowSize, setWindowSize] = useState({
//     width: window.innerWidth,
//     height: window.innerHeight,
//   });

//   // ---- Handle window resize for full-screen confetti ----
//   useEffect(() => {
//     const handleResize = () =>
//       setWindowSize({
//         width: window.innerWidth,
//         height: window.innerHeight,
//       });

//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   // ---- helpers ----
//   const calcItemNet = (it) => {
//     const amount = it.qty * it.price;
//     const pct = (amount * (it.discountPercent || 0)) / 100;
//     const flat = it.discountFlat || 0;
//     return amount - pct - flat;
//   };

//   const subtotal = invoice.items.reduce((sum, it) => sum + calcItemNet(it), 0);

//   // overall discount
//   const overallPct = (subtotal * (invoice.overallDiscountPercent || 0)) / 100;
//   const overallFlat = invoice.overallDiscountFlat || 0;
//   const afterOverallDisc = subtotal - overallPct - overallFlat;

//   const total = afterOverallDisc;

//   // ---- Generate PDF with loader + success flow ----
//   const handleDownload = async () => {
//     if (!invoice.items || invoice.items.length === 0) {
//       Swal.fire({
//         title: "No Products!",
//         text: "Please add at least one product before generating the invoice.",
//         icon: "warning",
//         confirmButtonText: "OK",
//       });
//       return;
//     }

//     try {
//       setLoading(true);

//       await new Promise((res) => setTimeout(res, 1000));

//       await generatePDF(
//         invoice,
//         subtotal,
//         afterOverallDisc,
//         0, // GST ignored
//         0, // CGST ignored
//         0, // SGST ignored
//         total,
//         "../assets/images/ppsLogo.jpg"
//       );

//       setLoading(false);

//       Swal.fire({
//         title: "🎉 Success!",
//         text: "Invoice PDF generated successfully!",
//         icon: "success",
//         confirmButtonText: "Awesome!",
//       }).then(() => {
//         setCelebrate(true);

//         // ✅ Reset invoice data after success
//         setInvoice({
//           customer: "",
//           items: [],
//           overallDiscountPercent: "",
//           overallDiscountFlat: "",
//         });

//         setTimeout(() => setCelebrate(false), 4000);
//       });
//     } catch (err) {
//       console.error(err);
//       setLoading(false);
//       Swal.fire("Error", "Something went wrong while generating PDF!", "error");
//     }
//   };

//   return (
//     <>
//       {/* 🎊 Full-screen Confetti */}
//       {celebrate && (
//         <Confetti
//           width={windowSize.width}
//           height={windowSize.height}
//           recycle={false}
//           numberOfPieces={600}
//           gravity={0.3}
//           style={{ position: "fixed", top: 0, left: 0, zIndex: 9999 }}
//         />
//       )}

//       <div className="card p-3">
//         <h5>Preview</h5>

//         <p>
//           <strong>Customer:</strong> {invoice.customer || "-"}
//         </p>

//         <table className="table table-bordered">
//           <thead>
//             <tr>
//               <th>Item</th>
//               <th>Qty</th>
//               <th>Price</th>
//               <th>Net</th>
//             </tr>
//           </thead>
//           <tbody>
//             {invoice.items.length > 0 ? (
//               invoice.items.map((it, i) => (
//                 <tr key={i}>
//                   <td>{it.name}</td>
//                   <td>{it.qty}</td>
//                   <td>₹{Number(it.price).toFixed(2)}</td>
//                   <td>₹{calcItemNet(it).toFixed(2)}</td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="4" className="text-center">
//                   No products added yet
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>

//         <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
//         {invoice.overallDiscountPercent ? (
//           <p>
//             Overall Discount ({invoice.overallDiscountPercent}%): -₹
//             {overallPct.toFixed(2)}
//           </p>
//         ) : null}
//         {invoice.overallDiscountFlat ? (
//           <p>Overall Discount (Amt): -₹{overallFlat.toFixed(2)}</p>
//         ) : null}

//         <h5 className="mt-3">Grand Total: ₹{total.toFixed(2)}</h5>

//         <button
//           className="btn btn-success mt-3"
//           onClick={handleDownload}
//           disabled={loading}
//         >
//           {loading ? "Generating PDF..." : "Download / Print PDF"}
//         </button>
//       </div>
//     </>
//   );
// }
import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import Confetti from "react-confetti";
import generatePDF from "../utils/pdfGenerator";

export default function InvoicePreview({ invoice, setInvoice }) {
  const [loading, setLoading] = useState(false);
  const [celebrate, setCelebrate] = useState(false);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  // ---- Handle window resize for full-screen confetti ----
  useEffect(() => {
    const handleResize = () =>
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ---- helpers ----
  const calcItemNet = (it) => {
    const amount = it.qty * it.price;
    const pct = (amount * (it.discountPercent || 0)) / 100;
    const flat = it.discountFlat || 0;
    return amount - pct - flat;
  };

  const subtotal = invoice.items.reduce((sum, it) => sum + calcItemNet(it), 0);

  // overall discount
  const overallPct = (subtotal * (invoice.overallDiscountPercent || 0)) / 100;
  const overallFlat = invoice.overallDiscountFlat || 0;
  const afterOverallDisc = subtotal - overallPct - overallFlat;

  const total = afterOverallDisc;

  // ---- Generate PDF with loader + success flow ----
  const handleDownload = async () => {
    if (!invoice.items || invoice.items.length === 0) {
      Swal.fire({
        title: "No Products!",
        text: "Please add at least one product before generating the invoice.",
        icon: "warning",
        confirmButtonText: "OK",
      });
      return;
    }

    try {
      setLoading(true);

      await new Promise((res) => setTimeout(res, 1000));

      await generatePDF(
        invoice,
        subtotal,
        afterOverallDisc,
        0, // GST ignored
        0, // CGST ignored
        0, // SGST ignored
        total,
        "../assets/images/testingLogo.png"
      );

      setLoading(false);

      Swal.fire({
        title: "🎉 Success!",
        text: "Invoice PDF generated successfully!",
        icon: "success",
        confirmButtonText: "Awesome!",
      }).then(() => {
        setCelebrate(true);

        // ✅ Reset full invoice data after success
        setInvoice({
          customer: "",
          phone: "",
          email: "",
          address: "",
          items: [],
          gst: "",
          cgst: "",
          sgst: "",
          overallDiscountPercent: "",
          overallDiscountFlat: "",
        });

        setTimeout(() => setCelebrate(false), 4000);
      });
    } catch (err) {
      console.error(err);
      setLoading(false);
      Swal.fire("Error", "Something went wrong while generating PDF!", "error");
    }
  };

  return (
    <>
      {/* 🎊 Full-screen Confetti */}
      {celebrate && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={600}
          gravity={0.3}
          style={{ position: "fixed", top: 0, left: 0, zIndex: 9999 }}
        />
      )}

      <div className="card p-3">
        <h5>Preview</h5>

        <p>
          <strong>Customer:</strong> {invoice.customer || "-"}
        </p>

        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Item</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Net</th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.length > 0 ? (
              invoice.items.map((it, i) => (
                <tr key={i}>
                  <td>{it.name}</td>
                  <td>{it.qty}</td>
                  <td>₹{Number(it.price).toFixed(2)}</td>
                  <td>₹{calcItemNet(it).toFixed(2)}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center">
                  No products added yet
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
        {invoice.overallDiscountPercent ? (
          <p>
            Overall Discount ({invoice.overallDiscountPercent}%): -₹
            {overallPct.toFixed(2)}
          </p>
        ) : null}
        {invoice.overallDiscountFlat ? (
          <p>Overall Discount (Amt): -₹{overallFlat.toFixed(2)}</p>
        ) : null}

        <h5 className="mt-3">Grand Total: ₹{total.toFixed(2)}</h5>

        <button
          className="btn btn-success mt-3"
          onClick={handleDownload}
          disabled={loading}
        >
          {loading ? "Generating PDF..." : "Download / Print PDF"}
        </button>
      </div>
    </>
  );
}
