import os
import subprocess
import sys
import time
import urllib.request

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
CLOUDFLARED = os.path.join(BASE_DIR, "cloudflared.exe")

def log(msg):
    print(f"[{time.strftime('%Y-%m-%d %H:%M:%S')}] {msg}", flush=True)

def is_local_server_up():
    try:
        r = urllib.request.urlopen("http://127.0.0.1:8000", timeout=5)
        return r.status == 200
    except Exception:
        return False

log("Starting Smile Kids Tunnel Watchdog...")

# Ensure local python server is up
if not is_local_server_up():
    log("Starting local Python server on port 8000...")
    subprocess.Popen([sys.executable, "server.py", "8000"], cwd=BASE_DIR)
    time.sleep(3)

tunnel_proc = None

while True:
    try:
        # Check if local server is running
        if not is_local_server_up():
            log("Local server down, restarting...")
            subprocess.Popen([sys.executable, "server.py", "8000"], cwd=BASE_DIR)
            time.sleep(2)

        # Check if tunnel process is alive
        if tunnel_proc is None or tunnel_proc.poll() is not None:
            log("Launching Cloudflare tunnel...")
            tunnel_proc = subprocess.Popen(
                [CLOUDFLARED, "tunnel", "--url", "http://127.0.0.1:8000"],
                cwd=BASE_DIR
            )
            log(f"Tunnel process started with PID {tunnel_proc.pid}")
    except Exception as e:
        log(f"Watchdog error: {e}")

    time.sleep(15)
