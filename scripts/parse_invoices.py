"""Parse SEB credit card invoices from PDF files."""

from __future__ import annotations

import hashlib
import json
import logging
import re
from datetime import datetime
from pathlib import Path
from typing import Any

import pdfplumber
from dateutil import parser as date_parser

from category_config import CATEGORY_PATTERNS

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(levelname)s - %(message)s"
)
logger = logging.getLogger(__name__)

# Norwegian month names mapping
NORWEGIAN_MONTHS = {
    "januar": "January",
    "februar": "February",
    "mars": "March",
    "april": "April",
    "mai": "May",
    "juni": "June",
    "juli": "July",
    "august": "August",
    "september": "September",
    "oktober": "October",
    "november": "November",
    "desember": "December",
}



def parse_norwegian_date(date_str: str) -> str:
    """Parse Norwegian date format to ISO 8601.

    Examples:
        "01. oktober 2025" -> "2025-10-01"
        "20. november 2025" -> "2025-11-20"
    """
    date_str = date_str.strip()

    # Replace Norwegian month names with English
    for no_month, en_month in NORWEGIAN_MONTHS.items():
        date_str = date_str.replace(no_month, en_month)

    # Remove dots and extra spaces
    date_str = date_str.replace(".", "").strip()

    try:
        parsed_date = date_parser.parse(date_str, dayfirst=True)
        return parsed_date.date().isoformat()
    except Exception as e:
        logger.exception(f"Failed to parse date '{date_str}': {e}")
        return date_str


def parse_norwegian_number(num_str: str) -> float:
    """Parse Norwegian number format to float.

    Examples:
        "1.234,56" -> 1234.56
        "234,56" -> 234.56
        "1234" -> 1234.0
    """
    if not num_str:
        return 0.0

    # Remove spaces
    num_str = num_str.strip().replace(" ", "")

    # Handle Norwegian format: 1.234,56 -> 1234.56
    if "," in num_str:
        num_str = num_str.replace(".", "").replace(",", ".")

    try:
        return float(num_str)
    except ValueError as e:
        logger.exception(f"Failed to parse number '{num_str}': {e}")
        return 0.0


def infer_category(merchant: str) -> str:
    """Infer transaction category from merchant name."""
    merchant_upper = merchant.upper()

    for category, patterns in CATEGORY_PATTERNS.items():
        for pattern in patterns:
            if re.search(pattern, merchant_upper):
                return category

    return "uncategorized"


def generate_transaction_id(transaction: dict[str, Any]) -> str:
    """Generate unique transaction ID based on key fields."""
    # Create hash from card number, date, merchant, and amount
    hash_input = f"{transaction['cardNumber']}-{transaction['purchaseDate']}-{transaction['merchant']}-{transaction['amount']['nok']}"
    return hashlib.md5(hash_input.encode()).hexdigest()[:16]


def extract_text_from_pdf(pdf_path: Path) -> str:
    """Extract all text from PDF file."""
    logger.info(f"Reading PDF: {pdf_path}")

    text_parts = []
    with pdfplumber.open(pdf_path) as pdf:
        for page_num, page in enumerate(pdf.pages, 1):
            text = page.extract_text()
            if text:
                text_parts.append(f"=== PAGE {page_num} ===\n{text}")

    return "\n\n".join(text_parts)


def parse_invoice_header(text: str) -> dict[str, Any]:
    """Parse invoice header information."""
    header = {}

    # Account number
    match = re.search(r"Kontonummer\s+(\d+)", text)
    if match:
        header["accountNumber"] = match.group(1)

    # Invoice date
    match = re.search(r"Fakturadato\s+(\d+\.\s+\w+\s+\d{4})", text)
    if match:
        header["invoiceDate"] = parse_norwegian_date(match.group(1))

    # Due date
    match = re.search(r"Forfallsdato\s+(\d+\.\s+\w+\s+\d{4})", text)
    if match:
        header["dueDate"] = parse_norwegian_date(match.group(1))

    # Account holder (name and address)
    match = re.search(r"PREMIUM\s+([A-ZÆØÅ\s]+)\s+([A-ZÆØÅ\s]+\d+)\s+(\d{4}\s+[A-ZÆØÅ]+)", text, re.MULTILINE)
    if match:
        header["accountHolder"] = {
            "name": match.group(1).strip(),
            "address": match.group(2).strip(),
            "postalCode": match.group(3).split()[0],
            "city": " ".join(match.group(3).split()[1:])
        }

    return header


def parse_payment_info(text: str) -> dict[str, Any]:
    """Parse payment information section."""
    payment = {}

    # Bank account
    match = re.search(r"Bankkonto\s+([\d\s]+)", text)
    if match:
        payment["bankAccount"] = match.group(1).replace(" ", "")

    # KID number
    match = re.search(r"KID-nummer\s+(\d+)", text)
    if match:
        payment["kid"] = match.group(1)

    # Total amount
    match = re.search(r"Totalt å betale\s+([\d\.\,]+)\s+kr", text)
    if match:
        payment["totalAmount"] = parse_norwegian_number(match.group(1))

    # Minimum amount
    match = re.search(r"Minimum å betale\s+([\d\.\,]+)\s+kr", text)
    if match:
        payment["minimumAmount"] = parse_norwegian_number(match.group(1))

    return payment


def parse_balance(text: str) -> dict[str, Any]:
    """Parse balance information."""
    balance = {}

    # Previous balance
    match = re.search(r"Overført saldo fra forrige periode\s+([\d\.\,]+)\s+kr", text)
    if match:
        balance["previousBalance"] = parse_norwegian_number(match.group(1))

    # Payments received
    match = re.search(r"Sum innbetalinger denne perioden\s+(-?[\d\.\,]+)\s+kr", text)
    if match:
        balance["paymentsReceived"] = parse_norwegian_number(match.group(1))

    # New transactions
    match = re.search(r"Sum transaksjoner denne perioden\s+([\d\.\,]+)\s+kr", text)
    if match:
        balance["newTransactions"] = parse_norwegian_number(match.group(1))

    # Current balance (Saldo)
    match = re.search(r"=\s+Saldo\s+([\d\.\,]+)\s+kr", text)
    if match:
        balance["currentBalance"] = parse_norwegian_number(match.group(1))

    return balance


def parse_credit_limit(text: str) -> dict[str, Any]:
    """Parse credit limit information."""
    credit = {}

    # Credit limit (Kjøpsgrense)
    match = re.search(r"Kjøpsgrense\s+([\d\.\,]+)\s+kr", text)
    if match:
        credit["total"] = parse_norwegian_number(match.group(1))

    # Used (Benyttet)
    match = re.search(r"Benyttet\s+([\d\.\,]+)\s+kr", text)
    if match:
        credit["used"] = parse_norwegian_number(match.group(1))

    # Available (Disponibelt beløp)
    match = re.search(r"Disponibelt beløp\s+([\d\.\,]+)\s+kr", text)
    if match:
        credit["available"] = parse_norwegian_number(match.group(1))

    return credit


def parse_cards(text: str) -> list[dict[str, Any]]:
    """Parse card information."""
    cards = []

    # Find all card entries
    pattern = r"\*+(\d{4})\s+([A-ZÆØÅ\s]+?)(?:\s+([\d\.\,]+))?\s*(?=\n|$)"
    matches = re.finditer(pattern, text)

    for match in matches:
        card = {
            "cardNumber": f"************{match.group(1)}",
            "cardHolder": match.group(2).strip(),
        }
        if match.group(3):
            card["totalSpent"] = parse_norwegian_number(match.group(3))
        cards.append(card)

    return cards


def parse_transactions(text: str) -> list[dict[str, Any]]:
    """Parse transaction list from invoice text."""
    transactions = []

    # Split text by cardholder sections
    cardholder_sections = re.split(r"Transaksjoner for ([A-ZÆØÅ\s]+) - Kortnr \*+ \*+ \*+ (\d{4})", text)

    for i in range(1, len(cardholder_sections), 3):
        cardholder = cardholder_sections[i].strip()
        card_last_four = cardholder_sections[i + 1]
        section_text = cardholder_sections[i + 2]

        # Parse individual transactions
        # Format: DD.MM.YYYY MERCHANT, LOCATION DD.MM.YYYY [AMOUNT CURRENCY RATE] AMOUNT_NOK
        lines = section_text.split("\n")

        for j, line in enumerate(lines):
            line = line.strip()
            if not line or "se neste side" in line.lower() or "Sum transaksjoner" in line:
                continue

            # Match transaction pattern
            # Purchase date
            date_match = re.match(r"(\d{2}\.\d{2}\.\d{4})", line)
            if not date_match:
                continue

            purchase_date = date_match.group(1)
            remaining = line[len(purchase_date):].strip()

            # Find posting date (next date in line)
            parts = remaining.split()
            posting_date = None
            merchant_parts = []
            amount_data = {"nok": 0.0}

            # Parse backwards to get amounts and posting date
            for idx, part in enumerate(parts):
                if re.match(r"\d{2}\.\d{2}\.\d{4}", part) and not posting_date:
                    posting_date = part
                    merchant_parts = parts[:idx]
                    # Rest are amounts
                    amount_parts = parts[idx + 1:]

                    # Parse amounts
                    if amount_parts:
                        # Last element is NOK amount
                        try:
                            amount_data["nok"] = parse_norwegian_number(amount_parts[-1])
                        except (IndexError, ValueError):
                            pass

                        # Check for foreign currency
                        if len(amount_parts) >= 3:
                            try:
                                currency_match = re.match(r"([A-Z]{3})\s+([\d\,\.]+)", " ".join(amount_parts[:-1]))
                                if currency_match:
                                    currency = currency_match.group(1)
                                    rate = parse_norwegian_number(currency_match.group(2))
                                    # Find original amount (should be before currency)
                                    for ap_idx in range(len(amount_parts) - 2):
                                        try:
                                            orig_amount = parse_norwegian_number(amount_parts[ap_idx])
                                            if orig_amount > 0:
                                                amount_data["original"] = {
                                                    "value": orig_amount,
                                                    "currency": currency
                                                }
                                                amount_data["exchangeRate"] = rate
                                                break
                                        except ValueError:
                                            continue
                            except Exception:
                                pass
                    break

            if not posting_date:
                continue

            merchant = " ".join(merchant_parts).strip()
            if not merchant:
                continue

            # Parse dates
            purchase_iso = parse_norwegian_date(purchase_date.replace(".", " "))
            posting_iso = parse_norwegian_date(posting_date.replace(".", " "))

            # Split merchant and location
            merchant_location = merchant.split(",")
            merchant_name = merchant_location[0].strip()
            location = merchant_location[1].strip() if len(merchant_location) > 1 else ""

            transaction = {
                "cardNumber": f"************{card_last_four}",
                "cardHolder": cardholder,
                "purchaseDate": purchase_iso,
                "postingDate": posting_iso,
                "merchant": merchant_name,
                "location": location,
                "category": infer_category(merchant_name),
                "amount": amount_data,
                "description": ""
            }

            # Check next line for description (flight details, etc.)
            if j + 1 < len(lines):
                next_line = lines[j + 1].strip()
                if next_line and not re.match(r"\d{2}\.\d{2}\.\d{4}", next_line):
                    transaction["description"] = next_line

            # Generate ID
            transaction["id"] = generate_transaction_id(transaction)

            transactions.append(transaction)

    return transactions


def parse_invoice(pdf_path: Path) -> dict[str, Any]:
    """Parse a single invoice PDF file."""
    text = extract_text_from_pdf(pdf_path)

    invoice = {}

    # Parse header
    invoice.update(parse_invoice_header(text))

    # Generate invoice ID
    invoice["id"] = f"{invoice.get('accountNumber', 'unknown')}-{invoice.get('invoiceDate', 'unknown')}"

    # Parse payment info
    invoice["payment"] = parse_payment_info(text)

    # Parse balance
    invoice["balance"] = parse_balance(text)

    # Parse credit limit
    invoice["creditLimit"] = parse_credit_limit(text)

    # Interest rate
    match = re.search(r"Renten er ([\d\,]+)% per måned", text)
    if match:
        invoice["interestRate"] = parse_norwegian_number(match.group(1))

    # Parse period dates from balance section
    match = re.search(r"Saldo pr\. (\d+\. \w+ \d{4})", text)
    if match:
        period_end_date = parse_norwegian_date(match.group(1))
        invoice["periodEnd"] = period_end_date

    # Parse cards
    invoice["cards"] = parse_cards(text)

    # Parse payments
    payments = []
    payment_matches = re.finditer(
        r"(\d{2}\.\d{2}\.\d{4})\s+Innbetaling\s+([A-Za-z]+)\s+(-?[\d\.\,]+)",
        text
    )
    for match in payment_matches:
        payments.append({
            "date": parse_norwegian_date(match.group(1).replace(".", " ")),
            "description": "Innbetaling",
            "reference": match.group(2),
            "amount": parse_norwegian_number(match.group(3))
        })
    invoice["payments"] = payments

    # Parse transactions
    invoice["transactions"] = parse_transactions(text)

    logger.info(f"Parsed invoice: {invoice['id']} with {len(invoice['transactions'])} transactions")

    return invoice


def merge_transactions(invoices: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Merge and deduplicate transactions from all invoices."""
    transactions_by_id: dict[str, dict[str, Any]] = {}

    for invoice in invoices:
        for transaction in invoice.get("transactions", []):
            trans_id = transaction["id"]
            if trans_id not in transactions_by_id:
                transactions_by_id[trans_id] = transaction

    # Sort by purchase date
    transactions = sorted(
        transactions_by_id.values(),
        key=lambda t: t["purchaseDate"]
    )

    logger.info(f"Merged {len(transactions)} unique transactions from {len(invoices)} invoices")

    return transactions


def generate_summary(invoices: list[dict[str, Any]], transactions: list[dict[str, Any]]) -> dict[str, Any]:
    """Generate summary statistics."""
    summary = {
        "totalInvoices": len(invoices),
        "totalTransactions": len(transactions),
        "lastUpdated": datetime.now().isoformat()
    }

    if transactions:
        dates = [t["purchaseDate"] for t in transactions]
        summary["dateRange"] = {
            "earliest": min(dates),
            "latest": max(dates)
        }

        summary["totalSpent"] = sum(t["amount"]["nok"] for t in transactions)

        # By cardholder
        by_cardholder: dict[str, dict[str, Any]] = {}
        for t in transactions:
            holder = t["cardHolder"]
            if holder not in by_cardholder:
                by_cardholder[holder] = {"transactionCount": 0, "totalSpent": 0.0}
            by_cardholder[holder]["transactionCount"] += 1
            by_cardholder[holder]["totalSpent"] += t["amount"]["nok"]
        summary["byCardholder"] = by_cardholder

        # By category
        by_category: dict[str, float] = {}
        for t in transactions:
            cat = t["category"]
            by_category[cat] = by_category.get(cat, 0.0) + t["amount"]["nok"]
        summary["byCategory"] = by_category

        # By month
        by_month: dict[str, float] = {}
        for t in transactions:
            month = t["purchaseDate"][:7]  # YYYY-MM
            by_month[month] = by_month.get(month, 0.0) + t["amount"]["nok"]
        summary["byMonth"] = by_month

    return summary


def main() -> None:
    """Main entry point for invoice parser."""
    logger.info("Starting invoice parser...")

    # Paths
    base_dir = Path(__file__).parent.parent
    invoices_dir = base_dir / "invoices"
    data_dir = base_dir / "data"

    # Ensure data directory exists
    data_dir.mkdir(exist_ok=True)

    # Find all PDF files
    pdf_files = sorted(invoices_dir.glob("*.pdf"))

    if not pdf_files:
        logger.warning(f"No PDF files found in {invoices_dir}")
        return

    logger.info(f"Found {len(pdf_files)} PDF files to process")

    # Parse all invoices
    invoices = []
    for pdf_file in pdf_files:
        try:
            invoice = parse_invoice(pdf_file)
            invoices.append(invoice)
        except Exception as e:
            logger.exception(f"Failed to parse {pdf_file}: {e}")

    # Merge transactions
    transactions = merge_transactions(invoices)

    # Generate summary
    summary = generate_summary(invoices, transactions)

    # Write output files
    invoices_file = data_dir / "invoices.json"
    transactions_file = data_dir / "transactions.json"
    summary_file = data_dir / "summary.json"

    with open(invoices_file, "w", encoding="utf-8") as f:
        json.dump(invoices, f, indent=2, ensure_ascii=False)
    logger.info(f"Wrote {len(invoices)} invoices to {invoices_file}")

    with open(transactions_file, "w", encoding="utf-8") as f:
        json.dump(transactions, f, indent=2, ensure_ascii=False)
    logger.info(f"Wrote {len(transactions)} transactions to {transactions_file}")

    with open(summary_file, "w", encoding="utf-8") as f:
        json.dump(summary, f, indent=2, ensure_ascii=False)
    logger.info(f"Wrote summary to {summary_file}")

    logger.info("✅ Parsing complete!")


if __name__ == "__main__":
    main()
