"""Daily request limits: per visitor, plus a site-wide cap against IP switching.

Counts are saved to a small file so a restart does not reset them.
Works for a single server process (one uvicorn worker).
"""
import hashlib
import json
import os
from datetime import datetime, timezone
from pathlib import Path


def client_ip(request) -> str:
    """Azure appends the real address LAST; earlier entries can be faked."""
    forwarded = request.headers.get("x-forwarded-for", "")
    ip = forwarded.split(",")[-1].strip()
    if not ip:
        return request.client.host if request.client else "unknown"
    if ip.startswith("["):              # [ipv6]:port
        return ip[1:].split("]")[0]
    if ip.count(":") == 1:              # ipv4:port
        return ip.split(":")[0]
    return ip


class DailyLimiter:
    def __init__(self, name: str, per_visitor: int, total: int, folder: str = None):
        self.per_visitor = per_visitor
        self.total = total
        folder = folder or os.getenv("LIMITS_DIR") or str(Path(__file__).resolve().parent.parent / "data")
        self.path = Path(folder) / f"limits_{name}.json"
        self.state = {"day": "", "total": 0, "visitors": {}}
        try:
            self.state = json.loads(self.path.read_text(encoding="utf-8"))
        except (OSError, ValueError):
            pass

    def allow(self, ip: str) -> bool:
        today = datetime.now(timezone.utc).strftime("%Y-%m-%d")
        if self.state.get("day") != today:
            self.state = {"day": today, "total": 0, "visitors": {}}
        key = hashlib.sha256(ip.encode()).hexdigest()[:16]   # no raw IPs on disk
        used = self.state["visitors"].get(key, 0)
        if used >= self.per_visitor or self.state["total"] >= self.total:
            return False
        self.state["visitors"][key] = used + 1
        self.state["total"] += 1
        try:
            self.path.parent.mkdir(parents=True, exist_ok=True)
            self.path.write_text(json.dumps(self.state), encoding="utf-8")
        except OSError:
            pass
        return True
