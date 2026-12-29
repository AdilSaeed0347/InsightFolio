"""
backend/services/formatter.py

Light clean-up only. The model already controls length and structure, so nothing
here cuts, reorders or re-punctuates sentences.
"""
import re
from typing import Any, Dict

_URL = r"https?://[^\s<>()\[\]\"']+"
_EMAIL = r"[\w.+-]+@[\w-]+\.[\w.-]*\w"


class ResponseFormatter:
    def __init__(self):
        self._urls = set()
        self._emails = set()

    def set_knowledge(self, text: str):
        """Only links that appear in the knowledge file are ever shown."""
        self._urls = {u.rstrip(".,;:") for u in re.findall(_URL, text)}
        self._emails = set(re.findall(_EMAIL, text))

    async def format_response(self, data: Dict[str, Any], language: str = "en") -> Dict[str, Any]:
        data["answer"] = self.clean(data.get("answer", ""))
        data.setdefault("images", [])
        data.setdefault("show_images_after_ms", 0)
        return data

    def clean(self, answer: str) -> str:
        answer = re.sub(r"</?[a-zA-Z][^>]*>", "", answer)
        answer = re.sub(r"^\s*(Based on|According to) the (information|context)[^,:]*[,:]\s*", "",
                        answer, flags=re.I)
        answer = re.sub(r"【[^】]*】", "", answer)          # citation marks some models add
        answer = re.sub(r"(?m)^(\s*)[*•]\s+", r"\1- ", answer)

        # One pass over markdown links, bare URLs and emails, so none is linked twice.
        pattern = rf"\[([^\]\n]+)\]\(([^)\n]+)\)|<?({_URL})>?|(?:mailto:)?({_EMAIL})"
        answer = re.sub(pattern, self._link, answer)
        answer = re.sub(r"[ \t]+\n", "\n", answer)
        return re.sub(r"\n{3,}", "\n\n", answer).strip()

    def _link(self, m: re.Match) -> str:
        label, target, url, email = m.groups()
        if label is not None:
            known = target.rstrip("/") in {u.rstrip("/") for u in self._urls}
            mail = target.replace("mailto:", "") in self._emails
            if mail:
                return f"[{label}](mailto:{target.replace('mailto:', '')})"
            return f"[{label}]({target})" if known else label
        if url is not None:
            bare = url.rstrip(".,;:*")
            tail = url[len(bare):]
            if bare.rstrip("/") not in {u.rstrip("/") for u in self._urls}:
                return tail                               # unknown link: drop it
            return f"[{self._name(bare)}]({bare}){tail}"
        return f"[{email}](mailto:{email})" if email in self._emails else email

    @staticmethod
    def _name(url: str) -> str:
        for domain, name in (("linkedin.com", "LinkedIn"), ("facebook.com", "Facebook"),
                             ("medium.com", "Medium"), ("x.com", "X"), ("coursera.org", "Certificate")):
            if re.search(rf"//(www\.)?{re.escape(domain)}/", url):
                return name
        if "github.com" in url:
            parts = url.rstrip("/").split("/")
            return f"GitHub: {parts[-1]}" if len(parts) > 4 else "GitHub"
        return "Link"
