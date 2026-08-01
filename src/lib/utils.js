import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function sanitizeDecimalInput(rawValue) {
  const normalized = rawValue.replace(",", ".");
  if (!/^\d*\.?\d*$/.test(normalized)) return null;

  const [intPart] = normalized.split(".");
  if (intPart.length > 3) return null; // trava em 999

  return normalized;
}

export function blockNonNumericKeys(e) {
  if (["e", "E", "+", "-"].includes(e.key)) {
    e.preventDefault();
  }
}

export function formatCurrencyFromDigits(digits) {
  const onlyDigits = digits.replace(/\D/g, "");
  const cents = onlyDigits === "" ? 0 : parseInt(onlyDigits, 10);
  const capped = Math.min(cents, 1000000); // R$ 10.000,00 em centavos
  const decimal = (capped / 100).toFixed(2);
  return decimal;
}

export function displayCurrency(decimalString) {
  if (!decimalString || isNaN(Number(decimalString))) return "";
  return Number(decimalString).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}
