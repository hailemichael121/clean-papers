import { saveAs } from "file-saver";
// Removed: import * as XLSX from "xlsx";
import * as ExcelJS from "exceljs";
import jsPDF from "jspdf";
import "jspdf-autotable";

export interface ExportData {
  headers: string[];
  data: any[];
  filename: string;
  title?: string;
}

export const exportToCSV = (exportData: ExportData) => {
  const { headers, data, filename } = exportData;

  const csvContent = [
    headers.join(","),
    ...data.map((row) =>
      headers
        .map((header) => {
          const value = row[header] || "";
          // Escape commas and quotes
          return typeof value === "string" &&
            (value.includes(",") || value.includes('"'))
            ? `"${value.replace(/"/g, '""')}"`
            : value;
        })
        .join(",")
    ),
  ].join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  saveAs(blob, `${filename}.csv`);
};

export const exportToExcel = async (exportData: ExportData) => {
  const { headers, data, filename } = exportData;

  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet("Data");

  // Add headers
  worksheet.columns = headers.map((header) => ({ header, key: header }));

  // Add data rows
  worksheet.addRows(data);

  // Generate a buffer and save the file
  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });
  saveAs(blob, `${filename}.xlsx`);
};

export const exportToPDF = (exportData: ExportData) => {
  const { headers, data, filename, title } = exportData;

  const doc = new jsPDF();

  if (title) {
    doc.setFontSize(16);
    doc.text(title, 14, 22);
  }

  const tableData = data.map((row) =>
    headers.map((header) => row[header] || "")
  );
  (doc as any).autoTable({
    head: [headers],
    body: tableData,
    startY: title ? 30 : 20,
    styles: { fontSize: 8 },
    headStyles: { fillColor: [41, 128, 185] },
  });

  doc.save(`${filename}.pdf`);
};

// Specific export functions for different data types
export const exportProducts = (
  products: any[],
  format: "csv" | "excel" | "pdf"
) => {
  const exportData: ExportData = {
    headers: ["name", "category", "price", "stock", "status"],
    data: products.map((product) => ({
      name: product.name,
      category: product.category,
      price: `ETB ${product.price}`,
      stock: product.stock,
      status: product.status,
    })),
    filename: `products_${new Date().toISOString().split("T")[0]}`,
    title: "Products Report",
  };

  switch (format) {
    case "csv":
      exportToCSV(exportData);
      break;
    case "excel":
      exportToExcel(exportData);
      break;
    case "pdf":
      exportToPDF(exportData);
      break;
  }
};

export const exportOrders = (
  orders: any[],
  format: "csv" | "excel" | "pdf"
) => {
  const exportData: ExportData = {
    headers: ["id", "customer", "total", "status", "date"],
    data: orders.map((order) => ({
      id: order.id,
      customer: order.shippingAddress.name,
      total: `ETB ${order.total}`,
      status: order.status,
      date: order.createdAt.toLocaleDateString(),
    })),
    filename: `orders_${new Date().toISOString().split("T")[0]}`,
    title: "Orders Report",
  };

  switch (format) {
    case "csv":
      exportToCSV(exportData);
      break;
    case "excel":
      exportToExcel(exportData);
      break;
    case "pdf":
      exportToPDF(exportData);
      break;
  }
};

export const exportCustomers = (
  customers: any[],
  format: "csv" | "excel" | "pdf"
) => {
  const exportData: ExportData = {
    headers: ["name", "email", "phone", "totalOrders", "totalSpent", "status"],
    data: customers.map((customer) => ({
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      totalOrders: customer.totalOrders,
      totalSpent: `ETB ${customer.totalSpent}`,
      status: customer.status,
    })),
    filename: `customers_${new Date().toISOString().split("T")[0]}`,
    title: "Customers Report",
  };

  switch (format) {
    case "csv":
      exportToCSV(exportData);
      break;
    case "excel":
      exportToExcel(exportData);
      break;
    case "pdf":
      exportToPDF(exportData);
      break;
  }
};

export const exportInventory = (
  inventory: any[],
  format: "csv" | "excel" | "pdf"
) => {
  const exportData: ExportData = {
    headers: [
      "name",
      "category",
      "currentStock",
      "minStock",
      "maxStock",
      "unitCost",
      "totalValue",
      "status",
    ],
    data: inventory.map((item) => ({
      name: item.name,
      category: item.category,
      currentStock: item.currentStock,
      minStock: item.minStock,
      maxStock: item.maxStock,
      unitCost: `ETB ${item.unitCost}`,
      totalValue: `ETB ${item.totalValue}`,
      status: item.status,
    })),
    filename: `inventory_${new Date().toISOString().split("T")[0]}`,
    title: "Inventory Report",
  };

  switch (format) {
    case "csv":
      exportToCSV(exportData);
      break;
    case "excel":
      exportToExcel(exportData);
      break;
    case "pdf":
      exportToPDF(exportData);
      break;
  }
};
