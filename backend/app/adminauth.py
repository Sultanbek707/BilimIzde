"""Басқару панеліне кіру: логин + құпиясөз + рұқсат етілген құрылғы.

Render-де орнатылатын айнымалылар:
  BZ_ADMIN_USER           — логин
  BZ_ADMIN_PASSWORD_HASH  — құпиясөздің хэші (құпиясөздің өзі емес!)
  BZ_ADMIN_DEVICES        — рұқсат етілген құрылғы кодтары, үтір арқылы (мысалы ABCD-1234-...)

Хэшті өз компьютеріңде жасау (кішкентай терезе ашылады; терминалда: --console):
  python -m backend.app.adminauth
"""
from __future__ import annotations

import base64
import getpass
import hashlib
import hmac
import json
import os
import secrets
import time

ITERATIONS = 600_000
SESSION_TTL = 8 * 3600          # кіру 8 сағат жарамды
DEVICE_COOKIE = "bz_dev"
SESSION_COOKIE = "bz_adm"
COOKIE_PATH = "/api/admin"


def _env() -> tuple[str, str, set[str]]:
    user = os.environ.get("BZ_ADMIN_USER", "").strip()
    ph = os.environ.get("BZ_ADMIN_PASSWORD_HASH", "").strip()
    devs = {d.strip().upper() for d in os.environ.get("BZ_ADMIN_DEVICES", "").split(",") if d.strip()}
    return user, ph, devs


USER, PASSWORD_HASH, DEVICES = _env()


def enabled() -> bool:
    return bool(USER and PASSWORD_HASH)


def hash_password(password: str, salt: bytes | None = None, iterations: int = ITERATIONS) -> str:
    salt = salt or secrets.token_bytes(16)
    dk = hashlib.pbkdf2_hmac("sha256", password.encode(), salt, iterations)
    b = lambda x: base64.urlsafe_b64encode(x).decode().rstrip("=")
    return f"pbkdf2_sha256${iterations}${b(salt)}${b(dk)}"


def verify_password(password: str, stored: str) -> bool:
    try:
        algo, it, salt, dk = stored.split("$")
        if algo != "pbkdf2_sha256":
            return False
        pad = lambda s: base64.urlsafe_b64decode(s + "=" * (-len(s) % 4))
        calc = hashlib.pbkdf2_hmac("sha256", password.encode(), pad(salt), int(it))
        return hmac.compare_digest(calc, pad(dk))
    except (ValueError, TypeError):
        return False


def check_login(username: str, password: str) -> bool:
    user_ok = hmac.compare_digest(username.strip().encode(), USER.encode())
    pass_ok = verify_password(password, PASSWORD_HASH) if PASSWORD_HASH else False
    return bool(USER) and user_ok and pass_ok


def new_device_token() -> str:
    return secrets.token_urlsafe(32)


def device_code(token: str | None) -> str:
    """Құрылғы белгісінен адам оқитын код: ABCD-EF12-3456-7890 (белгінің өзі көрсетілмейді)."""
    if not token:
        return ""
    h = hashlib.sha256(("bz-device:" + token).encode()).hexdigest()[:16].upper()
    return "-".join(h[i:i + 4] for i in range(0, 16, 4))


def device_allowed(token: str | None) -> bool:
    code = device_code(token)
    return bool(code) and code in DEVICES


def _key() -> bytes:
    # Құпиясөз ауысса, барлық ескі кірулер өздігінен жарамсыз болады
    return hashlib.sha256(("bz-admin-session:" + PASSWORD_HASH).encode()).digest()


def make_session(device_token: str) -> str:
    payload = base64.urlsafe_b64encode(json.dumps({"u": USER, "d": device_code(device_token), "exp": int(time.time()) + SESSION_TTL}).encode()).decode()
    sig = hmac.new(_key(), payload.encode(), hashlib.sha256).hexdigest()
    return f"{payload}.{sig}"


def check_session(token: str | None, device_token: str | None) -> bool:
    if not token or not enabled() or "." not in token:
        return False
    payload, sig = token.rsplit(".", 1)
    if not hmac.compare_digest(sig, hmac.new(_key(), payload.encode(), hashlib.sha256).hexdigest()):
        return False
    try:
        d = json.loads(base64.urlsafe_b64decode(payload.encode()))
    except ValueError:
        return False
    return (d.get("u") == USER and d.get("exp", 0) > time.time()
            and device_allowed(device_token) and d.get("d") == device_code(device_token))


def _console() -> None:
    p1 = getpass.getpass("Жаңа құпиясөз (кемінде 12 таңба, терген кезде көрінбейді): ")
    if len(p1) < 12:
        raise SystemExit("Құпиясөз тым қысқа.")
    if getpass.getpass("Қайталаңыз: ") != p1:
        raise SystemExit("Құпиясөздер сәйкес емес.")
    print("\nRender-дегі BZ_ADMIN_PASSWORD_HASH мәні:\n" + hash_password(p1))


def _window() -> None:
    """Кішкентай терезе: кейбір терминалдарда getpass пернелерді қабылдамайды."""
    import tkinter as tk
    root = tk.Tk()
    root.title("BilimIzde · құпиясөз хэші")
    root.resizable(False, False)
    f = tk.Frame(root, padx=18, pady=16)
    f.pack()
    tk.Label(f, text="Жаңа құпиясөз (кемінде 12 таңба):").grid(row=0, column=0, sticky="w")
    e1 = tk.Entry(f, show="•", width=44)
    e1.grid(row=1, column=0, pady=(2, 10))
    tk.Label(f, text="Қайталаңыз:").grid(row=2, column=0, sticky="w")
    e2 = tk.Entry(f, show="•", width=44)
    e2.grid(row=3, column=0, pady=(2, 10))
    msg = tk.Label(f, text="", fg="#b00020", wraplength=380, justify="left")
    msg.grid(row=4, column=0, sticky="w")
    out = tk.Entry(f, width=44)
    out.grid(row=6, column=0, pady=(4, 0))
    out.grid_remove()

    def make(_=None):
        a, b = e1.get(), e2.get()
        if len(a) < 12:
            msg.config(text="Құпиясөз тым қысқа (кемінде 12 таңба).", fg="#b00020"); return
        if a != b:
            msg.config(text="Құпиясөздер сәйкес емес.", fg="#b00020"); return
        h = hash_password(a)
        e1.delete(0, "end"); e2.delete(0, "end")
        out.grid(); out.delete(0, "end"); out.insert(0, h); out.config(state="readonly")
        root.clipboard_clear(); root.clipboard_append(h)
        msg.config(text="Дайын! Төмендегі хэш көшірілді (Ctrl+V). Оны Render-дегі BZ_ADMIN_PASSWORD_HASH айнымалысына қой.", fg="#137333")
        print("\nRender-дегі BZ_ADMIN_PASSWORD_HASH мәні:\n" + h)

    tk.Button(f, text="Хэш жасау", command=make, padx=14, pady=4).grid(row=5, column=0, sticky="w", pady=(6, 6))
    root.bind("<Return>", make)
    e1.focus_force()
    root.lift(); root.attributes("-topmost", True); root.after(300, lambda: root.attributes("-topmost", False))
    root.mainloop()


if __name__ == "__main__":
    import sys
    if "--console" in sys.argv:
        _console()
    else:
        try:
            _window()
        except Exception:  # tkinter жоқ болса — терминалдағы нұсқа
            _console()
