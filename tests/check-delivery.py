"""Inspect downloaded test messages offline. Never print addresses, paths or message text."""
import argparse
import json
import re
from email import policy
from email.parser import BytesParser
from pathlib import Path


def inspect(raw, marker, receiver):
    message = BytesParser(policy=policy.default).parsebytes(raw)
    if str(message.get("Subject", "")) != "【配送試験】" + marker:
        raise ValueError("wrong subject")
    plain = message.get_body(preferencelist=("plain",))
    text = plain.get_content() if plain else ""
    roles = [key for key, label in (("admin", "管理者通知"), ("reply", "自動返信"))
             if label + " " + marker in text]
    if len(roles) != 1:
        raise ValueError("missing role")
    # Report only the first matching receiver header. This is not signature verification.
    headers = message.get_all("Authentication-Results", [])
    header = next((str(h) for h in headers
                   if str(h).split(";", 1)[0].strip().lower() == receiver.lower()), "")
    results = {}
    for method in ("spf", "dkim", "dmarc"):
        match = re.search(r"(?:^|[;\s])" + method + r"\s*=\s*(pass|fail|softfail|neutral|none|temperror|permerror|policy)\b", header, re.I)
        results[method] = match.group(1).lower() if match else "unknown"
    return {
        "role": roles[0],
        "japanese": "日本語の確認 ① ￥1,234" in text,
        "reply_to_present": bool(message.get("Reply-To")),
        "html": message.get_body(preferencelist=("html",)) is not None,
        "reported_authentication": results,
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("marker")
    parser.add_argument("receiver", help="Receiving server authserv-id, e.g. mx.google.com")
    parser.add_argument("files", type=Path, nargs="+")
    parser.add_argument("--expect-reply", action="store_true")
    parser.add_argument("--expect-reply-to", action="store_true")
    args = parser.parse_args()
    if not re.fullmatch(r"PF-(local|smtp)-[a-f0-9]{12}", args.marker):
        parser.error("Invalid test marker")
    try:
        reports = [inspect(path.read_bytes(), args.marker, args.receiver) for path in args.files]
    except (ValueError, OSError, LookupError, TypeError):
        parser.exit(1, "Check the message format and test marker. No message contents logged.\n")
    print(json.dumps(reports, indent=2))
    expected = ["admin", "reply"] if args.expect_reply else ["admin"]
    if sorted(r["role"] for r in reports) != expected or not all(
        r["japanese"] and r["reply_to_present"] == (args.expect_reply_to and r["role"] == "admin")
        and (r["role"] != "reply" or r["html"]) for r in reports
    ):
        parser.exit(1, "Check message count, encoding, Reply-To and reply HTML.\n")


if __name__ == "__main__":
    main()
