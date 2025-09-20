
// import { useState } from "react";
// import InvoiceForm from "./components/InvoiceForm";
// import InvoicePreview from "./components/InvoicePreview";
// import ThemeToggle from "./components/ThemeToggle";
// import "./components/theme.css";

// export default function App() {
//   const [invoice, setInvoice] = useState({
//     customer: "",
//     items: [],
//     gst: 0,
//     cgst: "",
//     sgst: "",
//     overallDiscountPercent: "",
//     overallDiscountFlat: "",
//   });

//   return (
//     <div className="container py-4">
//       {/* <div className="d-flex justify-content-between align-items-center mb-4">
//         <h2 className="mb-0">Invoice Generator</h2>
//         <ThemeToggle />
//       </div> */}
// <div className="d-flex align-items-center justify-content-center justify-content-lg-between mb-4 flex-wrap">
//   <h2 className="mb-2 mb-lg-0 text-center flex-grow-1">Invoice Generator</h2>
//   <ThemeToggle />
// </div>

//       {/* <div className="row justify-content-center">
//         <div className="col-12 col-lg-10 col-xl-8">
//           <InvoiceForm invoice={invoice} setInvoice={setInvoice} />
//         </div>
//       </div> */}
//       <div className="row justify-content-center">
//   <div className="col-12 col-lg-10 col-xl-9 col-xxl-8">
//     <InvoiceForm invoice={invoice} setInvoice={setInvoice} />
//   </div>
// </div>


//       <div className="row justify-content-center mt-4">
//         <div className="col-12 col-lg-10 col-xl-8">
//           <InvoicePreview invoice={invoice} />
//         </div>
//       </div>
//     </div>
//   );
// }


import { useState } from "react";
import InvoiceForm from "./components/InvoiceForm";
import InvoicePreview from "./components/InvoicePreview";
import ThemeToggle from "./components/ThemeToggle";
import "./components/theme.css";

export default function App() {
  const [invoice, setInvoice] = useState({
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

  return (
    <div className="container py-4">
      <div className="d-flex align-items-center justify-content-center justify-content-lg-between mb-4 flex-wrap">
        <h2 className="mb-2 mb-lg-0 text-center flex-grow-1">Invoice Generator</h2>
        <ThemeToggle />
      </div>

      <div className="row justify-content-center">
        <div className="col-12 col-lg-10 col-xl-9 col-xxl-8">
          <InvoiceForm invoice={invoice} setInvoice={setInvoice} />
        </div>
      </div>

      <div className="row justify-content-center mt-4">
        <div className="col-12 col-lg-10 col-xl-8">
          {/* ✅ Pass setInvoice so reset works */}
          <InvoicePreview invoice={invoice} setInvoice={setInvoice} />
        </div>
      </div>
    </div>
  );
}
