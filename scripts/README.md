# Invoice PDF Parser

Python script to parse SEB credit card invoices from PDF files into structured JSON data.

## Features

- **Full PDF Extraction**: Extracts all invoice data including header, balance, credit limit, cards, and transactions
- **Norwegian Format Support**: Handles Norwegian date formats (e.g., "01. oktober 2025") and number formats (e.g., "1.234,56")
- **Multi-Currency**: Parses foreign currency transactions with exchange rates (DKK, SEK, EUR, USD)
- **Category Inference**: Automatically categorizes transactions (groceries, transport, dining, etc.)
- **Deduplication**: Merges transactions from multiple invoices without duplicates
- **Statistics**: Generates summary statistics by cardholder, category, and month

## Usage

```bash
# Run parser
npm run parse

# Or directly with uv
uv run python scripts/parse_invoices.py
```

## Output

The parser creates three JSON files in the `data/` directory:

### `invoices.json`
Array of individual invoice objects with full details:
- Account and cardholder information
- Invoice dates and payment details
- Balance summary
- Credit limit
- Cards on account
- All transactions for that period

### `transactions.json`
Merged, deduplicated list of all transactions:
- Sorted chronologically by purchase date
- Unique transaction IDs
- Full transaction details including currency conversion

### `summary.json`
Aggregated statistics:
- Total invoices and transactions
- Date range
- Total amount spent
- Spending by cardholder
- Spending by category
- Spending by month

## Data Structure

All data follows TypeScript interfaces defined in `src/types/invoice.ts`:
- `Invoice` - Complete invoice record
- `Transaction` - Individual transaction
- `Summary` - Statistics summary

## Category Inference

Transactions are automatically categorized based on merchant name:
- `groceries` - EXTRA, KIWI, REMA, etc.
- `transport` - SAS, Norwegian, parking, transit
- `dining` - Restaurants, fast food
- `subscriptions` - Google, Spotify, Viaplay, etc.
- `fitness` - SATS, gym memberships
- `shopping` - Clothing, electronics stores
- `pharmacy` - Apotek, health
- `entertainment` - Events, games
- `other_services` - Car service, dental, etc.
- `uncategorized` - Unknown merchants

## Adding New Invoices

1. Download PDF invoice from SEB
2. Place in `invoices/` directory
3. Run `npm run parse`
4. New transactions automatically merged into `transactions.json`

## Implementation Details

- **PDF Library**: pdfplumber (Python)
- **Date Parsing**: python-dateutil with Norwegian month mapping
- **Transaction ID**: MD5 hash of card number, date, merchant, and amount
- **Logging**: Detailed progress and error logging via Python logging module
