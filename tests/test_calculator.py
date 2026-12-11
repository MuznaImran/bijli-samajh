import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import unittest
from backend.bill_calculator import validate_and_calculate

class CalculatorTests(unittest.TestCase):
    def test_increase(self):
        result = validate_and_calculate({"current_units":180,"previous_units":140,"total_amount":4850,"due_date":"2026-12-20"})
        self.assertEqual(result["unit_change"], 40)
        self.assertEqual(result["percentage_change"], 28.6)
        self.assertEqual(result["usage_direction"], "increased")

    def test_decrease(self):
        result = validate_and_calculate({"current_units":100,"previous_units":120,"total_amount":1000})
        self.assertEqual(result["unit_change"], -20)
        self.assertEqual(result["usage_direction"], "decreased")

    def test_zero_previous(self):
        result = validate_and_calculate({"current_units":10,"previous_units":0,"total_amount":100})
        self.assertIsNone(result["percentage_change"])

    def test_negative_rejected(self):
        with self.assertRaises(ValueError):
            validate_and_calculate({"current_units":-1,"previous_units":0,"total_amount":100})

    def test_bad_date_rejected(self):
        with self.assertRaises(ValueError):
            validate_and_calculate({"current_units":1,"previous_units":0,"total_amount":100,"due_date":"20-12-2026"})

if __name__ == "__main__":
    unittest.main()
