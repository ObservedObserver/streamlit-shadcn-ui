### Basic Usage

```py
import pandas as pd
import streamlit_shadcn_ui as ui
# Sample data
data = [
    {"invoice": "INV001", "paymentStatus": "Paid", "totalAmount": 500, "paymentMethod": "Credit Card"},
    {"invoice": "INV002", "paymentStatus": "Unpaid", "totalAmount": 200, "paymentMethod": "Cash"},
    {"invoice": "INV003", "paymentStatus": "Paid", "totalAmount": 150, "paymentMethod": "Debit Card"},
    {"invoice": "INV004", "paymentStatus": "Unpaid", "totalAmount": 350, "paymentMethod": "Credit Card"},
    {"invoice": "INV005", "paymentStatus": "Paid", "totalAmount": 400, "paymentMethod": "PayPal"},
    # Add more records as needed
]

# Creating a DataFrame
invoice_df = pd.DataFrame(data)

ui.table(
    data=invoice_df,
    caption="Recent invoices",
    max_height=300,
)

```

### Static tables in Elements

Call `el.table(data, columns=..., caption=..., max_height=..., key=...)`
inside a tab, a Card content slot, or another Elements layout. It uses
the pinned Table's native column alignment. Use column mappings or
`ui.TableColumn` to select and label fields. An explicit center or right
alignment raises a validation error in Elements. The enclosing layout
supplies width. Static tables accept up to 10,000 rows and 10,000 columns.
Their data shares the root's 2 MiB payload limit with its other nodes. See the [two-tab chart and table example](./charts.md).

For sorting, selection, and row actions, use the standalone
[Data Table](./data_table.md).
