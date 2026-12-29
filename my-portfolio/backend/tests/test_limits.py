import tempfile
import unittest
from types import SimpleNamespace

from utils.limits import DailyLimiter, client_ip


class LimitTests(unittest.TestCase):
    def test_per_visitor_limit_survives_restart(self):
        with tempfile.TemporaryDirectory() as folder:
            limiter = DailyLimiter("t", per_visitor=2, total=100, folder=folder)
            self.assertTrue(limiter.allow("1.1.1.1"))
            self.assertTrue(limiter.allow("1.1.1.1"))
            self.assertFalse(limiter.allow("1.1.1.1"))
            restarted = DailyLimiter("t", per_visitor=2, total=100, folder=folder)
            self.assertFalse(restarted.allow("1.1.1.1"))

    def test_total_limit_stops_ip_switching(self):
        with tempfile.TemporaryDirectory() as folder:
            limiter = DailyLimiter("t", per_visitor=5, total=2, folder=folder)
            self.assertTrue(limiter.allow("a"))
            self.assertTrue(limiter.allow("b"))
            self.assertFalse(limiter.allow("c"))

    def test_faked_forwarded_address_is_ignored(self):
        request = SimpleNamespace(headers={"x-forwarded-for": "9.9.9.9, 2.2.2.2:5000"}, client=None)
        self.assertEqual(client_ip(request), "2.2.2.2")


if __name__ == "__main__":
    unittest.main()
