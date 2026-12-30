#!/usr/bin/env python3
"""Hardened static HTTP server for Dead Byte Society (PentArg).

Serves only an explicit allowlist of public site assets:
- Disables directory listings and trailing-slash redirects
- Blocks unreferenced assets, dotfiles, source files (including server.py), and traversal
- Removes Server version headers and adds basic security headers
"""

from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

ROOT_DIR = Path(__file__).resolve().parent
HOST = "127.0.0.1"
PORT = 8000

# Strict allowlist: URL path -> (relative file path, Content-Type)
ALLOWED_ROUTES = {
    "/": ("index.html", "text/html; charset=utf-8"),
    "/index.html": ("index.html", "text/html; charset=utf-8"),
    "/styles.css": ("styles.css", "text/css; charset=utf-8"),
    "/app.js": ("app.js", "application/javascript; charset=utf-8"),
    "/assets/images/wordmark.webp": ("assets/images/wordmark.webp", "image/webp"),
    "/assets/images/raven-patch.webp": ("assets/images/raven-patch.webp", "image/webp"),
    "/assets/images/owl-patch.webp": ("assets/images/owl-patch.webp", "image/webp"),
    "/assets/images/raven-engraving.webp": ("assets/images/raven-engraving.webp", "image/webp"),
    "/assets/images/favicon.png": ("assets/images/favicon.png", "image/png"),
}

SECURITY_HEADERS = {
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "no-referrer",
    "Permissions-Policy": "geolocation=(), microphone=(), camera=(), payment=(), usb=()",
    "Content-Security-Policy": (
        "default-src 'self'; "
        "img-src 'self' data:; "
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; "
        "font-src 'self' https://fonts.gstatic.com; "
        "script-src 'self'; "
        "connect-src 'self' https://formspree.io; "
        "frame-ancestors 'none'; "
        "base-uri 'self'; "
        "form-action 'self' https://formspree.io"
    ),
    "Cache-Control": "no-store",
}


class HardenedStaticHandler(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    server_version = ""
    sys_version = ""
    error_content_type = "text/plain; charset=utf-8"
    error_message_format = "%(message)s\n"

    def send_response(self, code, message=None):
        """Emit status line and Date header without leaking Server banner."""
        self.log_request(code)
        self.send_response_only(code, message)
        self.send_header("Date", self.date_time_string())
        for header, value in SECURITY_HEADERS.items():
            self.send_header(header, value)

    def _send_plain(self, status: HTTPStatus, body: str, head_only: bool = False):
        data = (body + "\n").encode("utf-8")
        self.send_response(status, status.phrase)
        self.send_header("Content-Type", "text/plain; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Connection", "close")
        self.end_headers()
        if not head_only:
            self.wfile.write(data)
        self.close_connection = True

    def _serve_route(self, head_only: bool = False):
        raw_path = urlsplit(self.path).path
        entry = ALLOWED_ROUTES.get(raw_path)
        if entry is None:
            self._send_plain(HTTPStatus.NOT_FOUND, "Not Found", head_only=head_only)
            return

        rel_path, content_type = entry
        file_path = (ROOT_DIR / rel_path).resolve()
        if not file_path.is_file() or not file_path.is_relative_to(ROOT_DIR):
            self._send_plain(HTTPStatus.NOT_FOUND, "Not Found", head_only=head_only)
            return

        data = file_path.read_bytes()
        self.send_response(HTTPStatus.OK)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Connection", "close")
        self.end_headers()
        if not head_only:
            self.wfile.write(data)
        self.close_connection = True

    def do_GET(self):
        self._serve_route(head_only=False)

    def do_HEAD(self):
        self._serve_route(head_only=True)

    def _method_not_allowed(self):
        self.send_response(HTTPStatus.METHOD_NOT_ALLOWED)
        self.send_header("Allow", "GET, HEAD")
        self.send_header("Content-Type", "text/plain; charset=utf-8")
        body = b"Method Not Allowed\n"
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Connection", "close")
        self.end_headers()
        self.wfile.write(body)
        self.close_connection = True

    def do_POST(self):
        self._method_not_allowed()

    def do_PUT(self):
        self._method_not_allowed()

    def do_DELETE(self):
        self._method_not_allowed()

    def do_PATCH(self):
        self._method_not_allowed()

    def do_OPTIONS(self):
        self._method_not_allowed()

    def do_TRACE(self):
        self._method_not_allowed()


def main():
    server = ThreadingHTTPServer((HOST, PORT), HardenedStaticHandler)
    print(f"Hardened server listening on http://{HOST}:{PORT}/", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
