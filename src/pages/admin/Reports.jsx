import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import {
 Chart as ChartJS,
 CategoryScale,
 LinearScale,
 BarElement,
 Title,
 Tooltip,
 Legend
} from "chart.js";

import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

ChartJS.register(
 CategoryScale,
 LinearScale,
 BarElement,
 Title,
 Tooltip,
 Legend
);

function Reports() {

 const [tickets, setTickets] = useState([]);

 // Load tickets from localStorage
 useEffect(() => {

  const storedTickets =
   JSON.parse(localStorage.getItem("tickets")) || [];

  setTickets(storedTickets);

 }, []);

 // Ticket counts
 const total = tickets.length;

 const pending =
  tickets.filter(t => t.status === "Pending").length;

 const assigned =
  tickets.filter(t => t.status === "Assigned").length;

 const progress =
  tickets.filter(t => t.status === "In Progress").length;

 const resolved =
  tickets.filter(t => t.status === "Resolved").length;


 // Chart data
 const chartData = {
  labels: [
   "Total Tickets",
   "Pending",
   "Assigned",
   "In Progress",
   "Resolved"
  ],

  datasets: [
   {
    label: "Ticket Analytics",

    data: [
     total,
     pending,
     assigned,
     progress,
     resolved
    ],

    backgroundColor: [
     "#0D47A1",
     "#F9A825",
     "#42A5F5",
     "#FB8C00",
     "#2E7D32"
    ],

    borderRadius: 6,
    barThickness: 45
   }
  ]
 };

 // Chart options
 const options = {
  responsive: true,
  maintainAspectRatio: false,

  plugins: {
   legend: {
    display: false
   },

   title: {
    display: true,
    text: "Ticket Status Overview",
    font: {
     size: 18,
     weight: "bold"
    }
   }
  }
 };


 // Excel Download
 const downloadExcel = () => {

  const worksheet = XLSX.utils.json_to_sheet(tickets);

  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(
   workbook,
   worksheet,
   "Tickets"
  );

  const excelBuffer = XLSX.write(workbook, {
   bookType: "xlsx",
   type: "array"
  });

  const data = new Blob(
   [excelBuffer],
   {
    type:
     "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8"
   }
  );

  saveAs(data, "Ticket_Report.xlsx");

 };


 return (

  <div style={{ padding: "20px" }}>

   <h2 style={{ marginBottom: "25px" }}>
    Reports & Analytics
   </h2>

   {/* Download Button */}

   <button
    onClick={downloadExcel}
    style={{
     marginBottom: "30px",
     padding: "10px 16px",
     background: "#2E7D32",
     color: "white",
     border: "none",
     borderRadius: "6px",
     cursor: "pointer",
     fontWeight: "500"
    }}
   >
    Download Excel Report
   </button>


   {/* Chart */}

   <div
    style={{
     width: "520px",
     height: "360px",
     margin: "auto",
     background: "white",
     padding: "20px",
     borderRadius: "12px",
     boxShadow: "0 4px 10px rgba(0,0,0,0.15)"
    }}
   >

    <Bar data={chartData} options={options} />

   </div>

  </div>

 );

}

export default Reports;