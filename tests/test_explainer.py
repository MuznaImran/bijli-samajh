import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import unittest
from backend.offline_explainer import explain_bill

class ExplainerTests(unittest.TestCase):
    def test_supported_languages_return_text(self):
        data = {"current_units":180,"previous_units":140,"total_amount":4850,"due_date":None,
                "unit_change":40,"percentage_change":28.6,"usage_direction":"increased"}
        for language in ["ur","ps","pa","sd","ur-Latn","unknown"]:
            with self.subTest(language=language):
                self.assertTrue(explain_bill(data, language))

if __name__ == "__main__":
    unittest.main()
