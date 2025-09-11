#!/usr/bin/env python3
"""
Simple HTTP server to serve the website locally.
Run this script and visit http://localhost:8000 to view the website.
"""

import http.server
import socketserver
import webbrowser
import os
import sys

PORT = 8000

class CustomHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=os.path.dirname(os.path.abspath(__file__)), **kwargs)

def serve_website():
    """Start the local development server"""
    try:
        with socketserver.TCPServer(("", PORT), CustomHandler) as httpd:
            print(f"🚀 Server starting at http://localhost:{PORT}")
            print("📁 Serving files from:", os.path.dirname(os.path.abspath(__file__)))
            print("⏹️  Press Ctrl+C to stop the server")
            print()
            
            # Try to open the browser automatically
            try:
                webbrowser.open(f'http://localhost:{PORT}')
                print("🌐 Opening browser...")
            except:
                print("💡 Manually open http://localhost:8000 in your browser")
            
            httpd.serve_forever()
            
    except KeyboardInterrupt:
        print("\n👋 Server stopped. Goodbye!")
        sys.exit(0)
    except OSError as e:
        if "Address already in use" in str(e):
            print(f"❌ Port {PORT} is already in use. Try a different port or stop the other server.")
        else:
            print(f"❌ Error starting server: {e}")
        sys.exit(1)

if __name__ == "__main__":
    serve_website()