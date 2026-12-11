"""Validated, provider-neutral electricity bill calculations."""
from datetime import datetime

REQUIRED_NUMERIC = ("current_units", "previous_units", "total_amount")

def validate_and_calculate(bill):
    if not isinstance(bill, dict):
        raise ValueError("Bill must be an object.")
    values = {}
    for key in REQUIRED_NUMERIC:
        raw = bill.get(key)
        try:
            number = float(raw)
        except (TypeError, ValueError):
            raise ValueError(f"{key} must be a number.")
        if number < 0:
            raise ValueError(f"{key} cannot be negative.")
        values[key] = number

    if values["current_units"] > 1_000_000 or values["previous_units"] > 1_000_000:
        raise ValueError("Unit reading is outside the supported range.")
    if values["total_amount"] > 100_000_000:
        raise ValueError("Bill amount is outside the supported range.")

    due_date = str(bill.get("due_date", "")).strip()
    if due_date:
        try:
            datetime.strptime(due_date, "%Y-%m-%d")
        except ValueError:
            raise ValueError("Due date must use YYYY-MM-DD format.")

    change = values["current_units"] - values["previous_units"]
    percentage = None
    if values["previous_units"] > 0:
        percentage = round((change / values["previous_units"]) * 100, 1)

    return {
        "current_units": round(values["current_units"], 2),
        "previous_units": round(values["previous_units"], 2),
        "total_amount": round(values["total_amount"], 2),
        "due_date": due_date or None,
        "unit_change": round(change, 2),
        "percentage_change": percentage,
        "usage_direction": "increased" if change > 0 else "decreased" if change < 0 else "unchanged"
    }
