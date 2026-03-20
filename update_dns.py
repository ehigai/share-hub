import socket
import requests
from dotenv import load_dotenv
import os

load_dotenv()

# --- CONFIG ---
HOST="sharehub"
DOMAIN = "junklab.top"
PASSWORD = os.getenv("NAMECHEAP_PASSWORD")

def get_hotspot_ip():
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(('8.8.8.8', 80))
        return s.getsockname()[0]
    finally:
        s.close()

def update_namecheap(ip):
    # The sharehub host updates sharehub.junklab.top
    url = f"https://dynamicdns.park-your-domain.com/update"
    params = {"host": HOST, "domain": DOMAIN, "password": PASSWORD, "ip": ip}
    
    res = requests.get(url, params=params)
    if "<ErrCount>0</ErrCount>" in res.text:
        print(f"Success! {HOST}.{DOMAIN} is now pointing to {ip}")
    else:
        print("Error detected. Check the XML above.")

if __name__ == "__main__":
    update_namecheap(get_hotspot_ip())