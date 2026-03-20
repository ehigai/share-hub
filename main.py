import os
from flask import Flask, render_template, request, send_from_directory, redirect, send_file
from flask_httpauth import HTTPBasicAuth
from werkzeug.security import generate_password_hash, check_password_hash
import qrcode
import io

app = Flask(__name__)
auth = HTTPBasicAuth()

# Change this!
users = {
    os.getenv("HOST"): generate_password_hash(os.getenv("PASSWORD"))
}

UPLOAD_FOLDER = 'uploads'
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

@auth.verify_password
def verify_password(username, password):
    if username in users and check_password_hash(users.get(username), password):
        return username

@app.route('/')
@auth.login_required
def index():
    files = os.listdir(UPLOAD_FOLDER)
    return render_template('index.html', files=files)

@app.route('/upload', methods=['POST'])
@auth.login_required
def upload_file():
    file = request.files.get('file')
    if file:
        file.save(os.path.join(UPLOAD_FOLDER, file.filename))
    return redirect('/')

@app.route('/download/<path:filename>')
@auth.login_required
def download_file(filename):
    return send_from_directory(UPLOAD_FOLDER, filename)


@app.route('/qr')
def generate_qr():
    url = os.getenv("DOMAIN")
    
    qr = qrcode.QRCode(version=1, box_size=10, border=5)
    qr.add_data(url)
    qr.make(fit=True)
    
    img = qr.make_image(fill_color="black", back_color="white")
    buf = io.BytesIO()
    img.save(buf)
    buf.seek(0)
    
    return send_file(buf, mimetype='image/png')

if __name__ == '__main__':
    # Running on port 5000
    app.run(host='0.0.0.0', port=5000)