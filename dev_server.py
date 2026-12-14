import http.server
import socketserver
from pathlib import Path

PORT = 4173
ROOT = Path(__file__).resolve().parent


class QuietNoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate")
        super().end_headers()


if __name__ == "__main__":
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(("127.0.0.1", PORT), QuietNoCacheHandler) as httpd:
        print(f"Serving Aangan Atelier at http://127.0.0.1:{PORT}")
        httpd.serve_forever()
