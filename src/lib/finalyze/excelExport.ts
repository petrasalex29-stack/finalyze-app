import * as XLSX from "xlsx";
import { transactions } from "./mockData";

type Row = (string | number | null)[];

export function exportBudgetToExcel(idleCash: number) {
  const totalIncome = transactions.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0);
  const totalExpense = transactions.filter((t) => t.amount < 0).reduce((s, t) => s + t.amount, 0);
  const net = totalIncome + totalExpense;
  const now = new Date();
  const stamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  const generated = now.toLocaleString("en-GB");

  const aoa: Row[] = [];
  aoa.push(["FINALYZE — EXECUTIVE BUDGET REPORT"]);
  aoa.push([`Reporting Period: ${stamp}`, "", "", `Generated: ${generated}`]);
  aoa.push([]);
  aoa.push(["SUMMARY"]);
  aoa.push(["Total Income", "", "", totalIncome]);
  aoa.push(["Total Expenses", "", "", totalExpense]);
  aoa.push(["Net Cash Flow", "", "", net]);
  aoa.push(["Idle Cash Identified", "", "", idleCash]);
  aoa.push([]);
  aoa.push(["DATE", "TRANSACTION", "CATEGORY", "AMOUNT (EUR)", "STATUS"]);

  const headerRowIdx = aoa.length - 1;
  const txStartRow = aoa.length;

  transactions.forEach((t) => {
    aoa.push([t.date, t.merchant, t.category.toUpperCase(), t.amount, t.amount >= 0 ? "INCOME" : "EXPENSE"]);
  });

  const ws = XLSX.utils.aoa_to_sheet(aoa);

  ws["!cols"] = [
    { wch: 14 },
    { wch: 34 },
    { wch: 20 },
    { wch: 18 },
    { wch: 14 },
  ];

  ws["!merges"] = [
    { s: { r: 0, c: 0 }, e: { r: 0, c: 4 } },
    { s: { r: 3, c: 0 }, e: { r: 3, c: 4 } },
  ];

  const currencyFmt = '€#,##0.00;[Red](€#,##0.00);"–"';

  const setCell = (addr: string, patch: XLSX.CellObject extends infer T ? Partial<T> : never) => {
    const cell = ws[addr];
    if (!cell) return;
    ws[addr] = { ...cell, ...patch } as XLSX.CellObject;
  };

  // Title
  setCell("A1", {
    s: {
      font: { name: "Calibri", sz: 16, bold: true, color: { rgb: "FF000000" } },
      alignment: { horizontal: "center", vertical: "center" },
      fill: { patternType: "solid", fgColor: { rgb: "FF00FF7F" } },
    },
  } as never);
  ws["!rows"] = ws["!rows"] || [];
  ws["!rows"][0] = { hpt: 28 };

  // Meta row
  ["A2", "D2"].forEach((a) =>
    setCell(a, {
      s: { font: { name: "Calibri", sz: 10, italic: true, color: { rgb: "FF555555" } } },
    } as never),
  );

  // Summary header
  setCell("A4", {
    s: {
      font: { name: "Calibri", sz: 12, bold: true, color: { rgb: "FFFFFFFF" } },
      fill: { patternType: "solid", fgColor: { rgb: "FF111111" } },
      alignment: { horizontal: "left", vertical: "center" },
    },
  } as never);

  // Summary rows (A5:D8)
  for (let r = 4; r <= 7; r++) {
    const label = `A${r + 1}`;
    const val = `D${r + 1}`;
    setCell(label, {
      s: { font: { name: "Calibri", sz: 11, bold: true }, alignment: { horizontal: "left" } },
    } as never);
    setCell(val, {
      z: currencyFmt,
      s: {
        font: { name: "Calibri", sz: 11, bold: true, color: { rgb: "FF006B3C" } },
        alignment: { horizontal: "right" },
        numFmt: currencyFmt,
      },
    } as never);
  }

  // Table header row
  const headerRowExcel = headerRowIdx + 1;
  ["A", "B", "C", "D", "E"].forEach((col) => {
    setCell(`${col}${headerRowExcel}`, {
      s: {
        font: { name: "Calibri", sz: 11, bold: true, color: { rgb: "FFFFFFFF" } },
        fill: { patternType: "solid", fgColor: { rgb: "FF000000" } },
        alignment: { horizontal: "center", vertical: "center" },
        border: {
          top: { style: "thin", color: { rgb: "FF00FF7F" } },
          bottom: { style: "thin", color: { rgb: "FF00FF7F" } },
        },
      },
    } as never);
  });
  ws["!rows"][headerRowIdx] = { hpt: 22 };

  // Transaction rows
  for (let i = 0; i < transactions.length; i++) {
    const r = txStartRow + i + 1;
    const isIncome = transactions[i].amount >= 0;
    ["A", "B", "C", "E"].forEach((col) =>
      setCell(`${col}${r}`, {
        s: {
          font: { name: "Calibri", sz: 10 },
          alignment: { horizontal: col === "B" ? "left" : "center", vertical: "center" },
        },
      } as never),
    );
    setCell(`D${r}`, {
      z: currencyFmt,
      s: {
        font: { name: "Calibri", sz: 10, bold: true, color: { rgb: isIncome ? "FF006B3C" : "FFB00020" } },
        alignment: { horizontal: "right", vertical: "center" },
        numFmt: currencyFmt,
      },
    } as never);
  }

  // Freeze under table header
  ws["!freeze"] = { xSplit: 0, ySplit: headerRowExcel };

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Executive Budget");

  XLSX.writeFile(wb, `FinAlyze-Budget-${stamp}.xlsx`, { cellStyles: true });
}
