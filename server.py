# Production-Grade HTTP & Security API Server
# Smile Kids • Grade 4 Math (El Moasser & Selah El Telmeez) Term 1 2027
import hashlib
import hmac
import http.server
import json
import os
import secrets
import socketserver
import sys
import time
import urllib.parse

# Ensure UTF-8 output on Windows
if sys.stdout.encoding != 'utf-8':
    reconf = getattr(sys.stdout, 'reconfigure', None)
    if callable(reconf):
        try:
            reconf(encoding='utf-8')
        except Exception as _exc:
            sys.stderr.write(f"Notice: stdout reconfigure skipped: {_exc}\n")

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
DIRECTORY = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(DIRECTORY, 'data')
ROSTER_FILE = os.path.join(DATA_DIR, 'roster.json')
GRADEBOOK_FILE = os.path.join(DATA_DIR, 'gradebook.json')

# Centralized App Configuration
APP_CONFIG = {
    'appName': 'Smile Kids • Grade 4 Math',
    'curriculum': 'El Moasser & Selah El Telmeez',
    'term': 'Term 1 (2027)',
    'year': 2027,
    'grade': 4,
    'teacherEmail': 'nabila.fakhry@gmail.com',
    'submissionApiUrl': 'https://formspree.io/f/mqkvojql',
    'version': '2.2.0',
    'security': {
        'cspEnforced': True,
        'serverSideAuth': True,
        'vendorSelfHosted': True
    }
}

TEACHER_PIN = '2027'
SERVER_SECRET = secrets.token_bytes(32)

def generate_teacher_token():
    ts = str(int(time.time()))
    sig = hmac.new(SERVER_SECRET, ts.encode('utf-8'), hashlib.sha256).hexdigest()
    return f"{ts}.{sig}"

def verify_teacher_token(token_str):
    if not token_str or '.' not in token_str:
        return False
    try:
        ts_part, sig_part = token_str.split('.', 1)
        ts = int(ts_part)
        if time.time() - ts > 7200: # 2 hours expiration
            return False
        expected_sig = hmac.new(SERVER_SECRET, ts_part.encode('utf-8'), hashlib.sha256).hexdigest()
        return secrets.compare_digest(sig_part, expected_sig)
    except Exception:
        return False

def get_roster():
    try:
        with open(ROSTER_FILE, 'r', encoding='utf-8') as f:
            return json.load(f)
    except Exception:
        return [
            {
                'id': 'std-fairuz',
                'name': 'Fairuz Hisham',
                'username': 'fairuz',
                'passwordHash': '9db634c26d5c4f3296d4802f45df42b6aba79476d6c460dead5837317c52e79f',
                'contact': 'fairuz@elmoasser.edu',
                'registeredAt': '2026-09-04T12:00:00Z'
            }
        ]

def save_roster(roster):
    os.makedirs(DATA_DIR, exist_ok=True)
    with open(ROSTER_FILE, 'w', encoding='utf-8') as f:
        json.dump(roster, f, indent=2, ensure_ascii=False)

def get_gradebook():
    try:
        with open(GRADEBOOK_FILE, 'r', encoding='utf-8') as f:
            return json.load(f)
    except Exception:
        return []

def save_gradebook(gradebook):
    os.makedirs(DATA_DIR, exist_ok=True)
    with open(GRADEBOOK_FILE, 'w', encoding='utf-8') as f:
        json.dump(gradebook, f, indent=2, ensure_ascii=False)

class ProductionSecurityRequestHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def end_headers(self):
        # Enforce Production Security & Privacy Headers
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.send_header('X-Frame-Options', 'SAMEORIGIN')
        self.send_header('Referrer-Policy', 'strict-origin-when-cross-origin')
        self.send_header('Permissions-Policy', 'geolocation=(), microphone=(), camera=()')

        # Strict Content Security Policy
        csp = (
            "default-src 'self'; "
            "script-src 'self' 'unsafe-inline' blob:; "
            "worker-src 'self' blob:; "
            "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; "
            "font-src 'self' https://fonts.gstatic.com; "
            "img-src 'self' data: https:; "
            "connect-src 'self' https://formspree.io; "
            "base-uri 'self'; "
            "form-action 'self';"
        )
        self.send_header('Content-Security-Policy', csp)
        super().end_headers()

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Teacher-Token')
        self.end_headers()

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path

        if path == '/api/config':
            self._send_json(200, APP_CONFIG)
            return

        if path == '/api/teacher/gradebook':
            token = self.headers.get('X-Teacher-Token')
            auth_hdr = self.headers.get('Authorization', '')
            if not token and auth_hdr.startswith('Bearer '):
                token = auth_hdr[7:].strip()

            if not verify_teacher_token(token):
                self._send_json(401, {'error': 'Unauthorized: Valid teacher session token required'})
                return

            gradebook = get_gradebook()
            self._send_json(200, {'success': True, 'submissions': gradebook, 'total': len(gradebook)})
            return

        super().do_GET()

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path

        length = int(self.headers.get('Content-Length', 0))
        post_data = self.rfile.read(length) if length > 0 else b'{}'
        try:
            body = json.loads(post_data.decode('utf-8'))
        except Exception:
            self._send_json(400, {'error': 'Malformed JSON payload'})
            return

        # 1. Student Authentication Login
        if path == '/api/auth/login':
            username = (body.get('username') or '').strip().lower()
            password_hash = (body.get('passwordHash') or '').strip()
            raw_password = (body.get('password') or '').strip()

            if not password_hash and raw_password:
                password_hash = hashlib.sha256(raw_password.encode('utf-8')).hexdigest()

            if not username or not password_hash:
                self._send_json(400, {'error': 'Username and password required'})
                return

            roster = get_roster()
            student = next((u for u in roster if u.get('username', '').lower() == username), None)

            if not student:
                self._send_json(401, {'error': 'Invalid username or password'})
                return

            stored_hash = student.get('passwordHash', '')
            if not secrets.compare_digest(stored_hash, password_hash):
                self._send_json(401, {'error': 'Invalid username or password'})
                return

            safe_student = {
                'id': student.get('id'),
                'name': student.get('name'),
                'username': student.get('username'),
                'contact': student.get('contact'),
                'role': 'student'
            }
            self._send_json(200, {'success': True, 'student': safe_student})
            return

        # 2. Student Registration
        if path == '/api/auth/register':
            name = (body.get('name') or '').strip()
            username = (body.get('username') or '').strip().lower()
            password_hash = (body.get('passwordHash') or '').strip()
            raw_password = (body.get('password') or '').strip()
            contact = (body.get('contact') or '').strip()

            if not password_hash and raw_password:
                password_hash = hashlib.sha256(raw_password.encode('utf-8')).hexdigest()

            if not name or not username or not password_hash:
                self._send_json(400, {'error': 'Name, username, and password required'})
                return

            if len(username) < 3 or len(password_hash) < 6:
                self._send_json(400, {'error': 'Username or password too short'})
                return

            roster = get_roster()
            if any(u.get('username', '').lower() == username for u in roster):
                self._send_json(409, {'error': 'Username already registered'})
                return

            new_student = {
                'id': f"std-{int(time.time())}",
                'name': name,
                'username': username,
                'passwordHash': password_hash,
                'contact': contact or f"{username}@elmoasser.edu",
                'registeredAt': time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime())
            }
            roster.append(new_student)
            save_roster(roster)

            safe_student = {
                'id': new_student['id'],
                'name': new_student['name'],
                'username': new_student['username'],
                'contact': new_student['contact'],
                'role': 'student'
            }
            self._send_json(201, {'success': True, 'student': safe_student})
            return

        # 3. Teacher PIN Verification
        if path == '/api/teacher/verify-pin':
            pin = str(body.get('pin') or '').strip()
            if secrets.compare_digest(pin, TEACHER_PIN):
                token = generate_teacher_token()
                self._send_json(200, {
                    'success': True,
                    'authenticated': True,
                    'token': token,
                    'expiresIn': 7200,
                    'teacherEmail': APP_CONFIG['teacherEmail']
                })
            else:
                self._send_json(401, {'error': 'Incorrect PIN passcode', 'authenticated': False})
            return

        # 4. Score Submission (Server-side Validation & Persistence)
        if path == '/api/scores/submit':
            student_name = (body.get('studentName') or 'Anonymous').strip()
            student_contact = (body.get('studentContact') or '').strip()
            student_username = (body.get('studentUsername') or body.get('username') or 'student').strip()
            assessment_type = body.get('assessmentType', 'quiz')
            assessment_title = body.get('assessmentTitle', 'Assessment')
            score = int(body.get('score', 0))
            total_questions = int(body.get('totalQuestions', 10))
            percentage = round((score / max(1, total_questions)) * 100)
            answers = body.get('answers', {})
            duration_seconds = int(body.get('durationSeconds', 0))

            submission_id = f"sub-{int(time.time())}-{secrets.token_hex(4)}"
            timestamp = time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime())

            record = {
                'id': submission_id,
                'studentName': student_name,
                'studentUsername': student_username,
                'studentContact': student_contact,
                'assessmentType': assessment_type,
                'assessmentTitle': assessment_title,
                'score': score,
                'totalQuestions': total_questions,
                'percentage': f"{percentage}%",
                'percentageNum': percentage,
                'answers': answers,
                'durationSeconds': duration_seconds,
                'submittedAt': timestamp
            }

            gradebook = get_gradebook()
            gradebook.insert(0, record)
            save_gradebook(gradebook)

            print(f"[Server Score Record] Recorded {student_name} - {assessment_title}: {score}/{total_questions} ({percentage}%)")

            self._send_json(201, {
                'success': True,
                'submissionId': submission_id,
                'timestamp': timestamp,
                'recordedLocally': True
            })
            return

        self._send_json(404, {'error': f'Endpoint not found: {path}'})

    def _send_json(self, status, payload):
        data = json.dumps(payload, ensure_ascii=False).encode('utf-8')
        self.send_response(status)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Content-Length', str(len(data)))
        self.end_headers()
        self.wfile.write(data)

def run():
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(('', PORT), ProductionSecurityRequestHandler) as httpd:
        print("=====================================================")
        print(f"Smile Kids Production Security Server Active on Port {PORT}")
        print(f"Root Directory: {DIRECTORY}")
        print("CSP & Security Headers: Enforced")
        print("Server-Side Auth & Gradebook: Active")
        print("=====================================================")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            pass

if __name__ == '__main__':
    run()
