
// import jsPDF from "jspdf";
// import autoTable from "jspdf-autotable";
// import logo from "../assets/images/testingLogo.png"; // check path

// export default function generatePDF(
//   invoice,
//   subtotal,
//   afterOverallDisc,
//   gstAmt,
//   cgstAmt,
//   sgstAmt,
//   total
// ) {
//   const doc = new jsPDF("p", "pt", "a4");

//   const lightBlue = "#5DADE2"; // soft light blue for lines
//   const darkBlue = "#0B4F6C"; // used for table header + thank you text

//   // === Logo (bigger) + Company Name (left) ===
//   const img = new Image();
//   img.src = logo;
//   doc.addImage(img, "PNG", 40, 20, 100, 60);

//   doc.setFont("helvetica", "bold");
//   doc.setFontSize(18);
//   doc.setTextColor("#000");
//     doc.text("Demo company store", 40, 100);
//   // doc.text("Poddar Plumbing Store", 40, 100);

//   // === Invoice Date (top right corner) ===
//   const today = new Date().toLocaleDateString("en-IN");
//   doc.setFont("helvetica", "normal");
//   doc.setFontSize(10);
//   doc.setTextColor("#333");
//   doc.text(`Invoice Date: ${today}`, 400, 40);

//   // === Company Address (right side, below date) ===
//   doc.setFont("helvetica", "normal");
//   doc.setFontSize(10);
//   doc.setTextColor("#333");
//   // doc.text("53/A Badal Bose Sarani,", 400, 60);
//   // doc.text("Howrah -711109", 400, 75);
//   // doc.text("Phone: 7003430804", 400, 90);
//     doc.text("52/B AJSC Bose Sarani,", 400, 60);
//   doc.text("Howrah -711109", 400, 75);
//   doc.text("Phone: 7003430704", 400, 90)

//   // Divider Line (light blue)
//   doc.setDrawColor(lightBlue);
//   doc.line(40, 130, 550, 130);

//   // === Bill To ===
//   doc.setFont("helvetica", "bold");
//   doc.setFontSize(12);
//   doc.setTextColor("#000");
//   doc.text("Bill To:", 40, 150);

//   doc.setFont("helvetica", "normal");
//   doc.setFontSize(10);
//   doc.setTextColor("#000");
//   doc.text(invoice.customer || "-", 40, 170);
//   if (invoice.phone) doc.text(`Phone: ${invoice.phone}`, 40, 185);
//   if (invoice.email) doc.text(`Email: ${invoice.email}`, 40, 200);
//   if (invoice.address) doc.text(`Address: ${invoice.address}`, 40, 215);

//   // === Items Table (with SL column) ===
//   const tableColumn = ["SL", "Item Description", "Qty", "Rate", "Total"];
//   const tableRows = invoice.items.map((it, index) => [
//     index + 1,
//     it.name,
//     it.qty,
//     `Rs.${Number(it.price).toFixed(2)}`,
//     `Rs.${(it.qty * it.price).toFixed(2)}`,
//   ]);

//   autoTable(doc, {
//     startY: 250,
//     head: [tableColumn],
//     body: tableRows,
//     theme: "grid",
//     headStyles: {
//       fillColor: darkBlue,
//       textColor: "#fff",
//       halign: "center",
//       fontStyle: "bold",
//     },
//     bodyStyles: {
//       halign: "center",
//       font: "helvetica",
//       fontStyle: "normal",
//       textColor: "#000",
//     },
//     styles: { fontSize: 10 },
//   });

//   // === Totals Section ===
//   let finalY = doc.lastAutoTable.finalY + 30;
//   doc.setFont("helvetica", "normal");
//   doc.setFontSize(10);
//   doc.setTextColor("#000");

//   doc.text(`Subtotal: Rs.${subtotal.toFixed(2)}`, 400, finalY);
//   finalY += 15;

//   if (invoice.overallDiscountPercent || invoice.overallDiscountFlat) {
//     const discountText = invoice.overallDiscountPercent
//       ? `Overall Discount (${invoice.overallDiscountPercent}%): -Rs.${(
//           (subtotal * invoice.overallDiscountPercent) /
//           100
//         ).toFixed(2)}`
//       : `Overall Discount: -Rs.${invoice.overallDiscountFlat}`;
//     doc.text(discountText, 400, finalY);
//     finalY += 15;
//   }

//   // reverted back to plain text (same as Subtotal/Discount)
//   doc.text(`Total Amount Due: Rs.${total.toFixed(2)}`, 400, finalY);

//   // === Push Terms & Conditions & Sign near bottom of page ===
//   const pageHeight = doc.internal.pageSize.height;
//   const footerY = pageHeight - 120;

//   doc.setFont("helvetica", "bold");
//   doc.setFontSize(10);
//   doc.setTextColor("#000");
//   doc.text("Terms and Conditions", 40, footerY);

//   doc.setFont("helvetica", "normal");
//   doc.setFontSize(9);
//   doc.setTextColor("#444");
//   doc.text(
//     "1. Goods once sold will not be taken back.\n" +
//       "2. All disputes subject to Howrah jurisdiction only.",
//     40,
//     footerY + 15
//   );

//   doc.setFont("helvetica", "normal");
//   doc.setFontSize(10);
//   doc.setTextColor("#000");
//   doc.text("Authorized Signatory", 450, footerY + 15);

//   // === Thank You + Bottom Line ===
//   doc.setFont("helvetica", "bold");
//   doc.setFontSize(11);
//   doc.setTextColor(darkBlue);
//   doc.text("Thank you for purchasing!", 200, pageHeight - 40);

//   doc.setDrawColor(lightBlue);
//   doc.line(40, pageHeight - 30, 550, pageHeight - 30);

//   // === Save ===
//   doc.save(`Invoice_${invoice.customer || "Customer"}.pdf`);
// }







import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import logo from "../assets/images/testingLogo.png"; // check path

export default function generatePDF(
  invoice,
  subtotal,
  afterOverallDisc,
  gstAmt,
  cgstAmt,
  sgstAmt,
  total
) {
  const doc = new jsPDF("p", "pt", "a4");

  const lightBlue = "#5DADE2"; // soft light blue for lines
  const darkBlue = "#0B4F6C"; // used for table header + thank you text

  // === Logo (bigger) + Company Name (left) ===
  const img = new Image();
  img.src = logo;
  doc.addImage(img, "PNG", 40, 20, 100, 60);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.setTextColor("#000");
  doc.text("Demo company store", 40, 100);
  // doc.text("Poddar Plumbing Store", 40, 100);

  // === Invoice Date (top right corner) ===
  const today = new Date().toLocaleDateString("en-IN");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor("#333");
  doc.text(`Invoice Date: ${today}`, 400, 40);

  // === Company Address (right side, below date) ===
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor("#333");
  doc.text("52/B AJSC Bose Sarani,", 400, 60);
  doc.text("Howrah -711109", 400, 75);
  doc.text("Phone: 1234567890", 400, 90);

  // Divider Line (light blue)
  doc.setDrawColor(lightBlue);
  doc.line(40, 130, 550, 130);

  // === Bill To ===
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor("#000");
  doc.text("Bill To:", 40, 150);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor("#000");
  doc.text(invoice.customer || "-", 40, 170);
  if (invoice.phone) doc.text(`Phone: ${invoice.phone}`, 40, 185);
  if (invoice.email) doc.text(`Email: ${invoice.email}`, 40, 200);
  if (invoice.address) doc.text(`Address: ${invoice.address}`, 40, 215);

  // === Items Table (with SL column) ===
  const tableColumn = ["SL", "Item Description", "Qty", "Rate", "Total"];
  const tableRows = invoice.items.map((it, index) => [
    index + 1,
    it.name,
    it.qty,
    `Rs.${Number(it.price).toFixed(2)}`,
    `Rs.${(it.qty * it.price).toFixed(2)}`,
  ]);

  autoTable(doc, {
    startY: 250,
    head: [tableColumn],
    body: tableRows,
    theme: "grid",
    headStyles: {
      fillColor: darkBlue,
      textColor: "#fff",
      halign: "center",
      fontStyle: "bold",
    },
    bodyStyles: {
      halign: "center",
      font: "helvetica",
      fontStyle: "normal",
      textColor: "#000",
    },
    styles: { fontSize: 10 },
  });

  // === Totals Section ===
  let finalY = doc.lastAutoTable.finalY + 30;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor("#000");

  doc.text(`Subtotal: Rs.${subtotal.toFixed(2)}`, 400, finalY);
  finalY += 15;

  if (invoice.overallDiscountPercent || invoice.overallDiscountFlat) {
    const discountText = invoice.overallDiscountPercent
      ? `Overall Discount (${invoice.overallDiscountPercent}%): -₹${(
          (subtotal * invoice.overallDiscountPercent) /
          100
        ).toFixed(2)}`
      : `Overall Discount: -Rs.${invoice.overallDiscountFlat}`;
    doc.text(discountText, 400, finalY);
    finalY += 15;
  }

  // reverted back to plain text (same as Subtotal/Discount)
  doc.text(`Total Amount Due: Rs.${total.toFixed(2)}`, 400, finalY);

  // === Push Terms & Conditions & Sign near bottom of page ===
  const pageHeight = doc.internal.pageSize.height;
  const footerY = pageHeight - 120;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor("#000");
  doc.text("Terms and Conditions", 40, footerY);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor("#444");
  doc.text(
    "1. Goods once sold will not be taken back.\n" +
      "2. All disputes subject to Howrah jurisdiction only.",
    40,
    footerY + 15
  );

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor("#000");
  doc.text("Authorized Signatory", 450, footerY + 15);

  // === Thank You + Bottom Line ===
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(darkBlue);
  doc.text("Thank you for purchasing!", 200, pageHeight - 40);

  doc.setDrawColor(lightBlue);
  doc.line(40, pageHeight - 30, 550, pageHeight - 30);

  // === Save / Open (desktop vs mobile) ===
  const fileName = `Invoice_${invoice.customer || "Customer"}.pdf`;

  // Detect if mobile
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  if (isMobile) {
    // Open in new tab for mobile
    const pdfBlob = doc.output("bloburl");
    window.open(pdfBlob, "_blank");
  } else {
    // Auto download for desktop
    doc.save(fileName);
  }
}
