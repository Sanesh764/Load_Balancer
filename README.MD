
to clone the nginx :   Stop-Process -Name nginx -Force
to run the nginx : Start-Process "C:\Users\ASUS\nginx-1.31.11\nginx.exe" -ArgumentList "-p", "C:\Users\ASUS\nginx-1.31.11", "-c", "$PWD\nginx.conf" -WindowStyle Hidden

# 🚀 Full-Stack Load Balancer Architecture (Nginx + Node.js + PM2 + Vite)

Yeh project **Nginx Reverse Proxy & Load Balancer** ke zariye ek **Vite Frontend** aur **3 Node.js/Express Backend Servers (`3001`, `3002`, `3003`)** ko single gateway (`http://localhost:8080`) par manage karta hai.

---

## 📁 Project Folder Structure

```text
load_balancer/
├── frontend/               # React + Vite app (Port 5173)
├── backend/                # Express API server + PM2 config (Ports 3001, 3002, 3003)
│   ├── server.js
│   └── ecosystem.config.cjs
├── nginx.conf              # Main Nginx Load Balancer & Routing config
├── package.json            # Root shortcut scripts for Nginx
└── README.md               # Project documentation & commands
```

---

## ⚡ Quick Start Guide (Project Kaise Chalayein)

Poore system ko chalane ke liye **3 steps** follow karein:

### 1️⃣ Backend Servers Start Karein (PM2 ke zariye)
`backend` folder mein jakar teeno ports (`3001`, `3002`, `3003`) ko ek saath start karein:
```bash
cd backend
pm2 start ecosystem.config.cjs
```

### 2️⃣ Frontend Start Karein (Vite)
`frontend` folder mein jakar `--host` flag ke saath start karein (taaki Nginx `127.0.0.1:5173` se connect ho sake):
```bash
cd frontend
npm run dev -- --host
```

### 3️⃣ Nginx Load Balancer Start Karein
Root folder (`load_balancer`) mein jakar Nginx start karein:
```bash
npm run nginx:start
```

👉 **Ab browser mein open karein:** `http://localhost:8080`

---

## 🛠️ Important Commands Cheatsheet (Kab Kiska Use Karein)

### 🌐 Nginx Commands (Root Folder `load_balancer/` se chalayein)

| Command | Kab Use Karein |
| :--- | :--- |
| `npm run nginx:start` | Nginx ko background mein start karne ke liye |
| `npm run nginx:test` | `nginx.conf` mein koi syntax error toh nahi hai, yeh check karne ke liye |
| `npm run nginx:reload` | `nginx.conf` mein algorithm ya config badalne ke baad **bina site band kiye** apply karne ke liye |
| `npm run nginx:stop` | Nginx ko poori tarah band (stop) karne ke liye |
| `Get-Process nginx` | Check karne ke liye ki Nginx abhi chal raha hai ya nahi (PowerShell) |

---

### ⚙️ PM2 Backend Commands (`backend/` folder se chalayein)

| Command | Kab Use Karein |
| :--- | :--- |
| `pm2 start ecosystem.config.cjs` | Teeno backend servers (`3001`, `3002`, `3003`) ko ek saath start karne ke liye |
| `pm2 status` | Dekhne ke liye ki kaun sa server `online` hai aur kaun sa `stopped` |
| `pm2 logs` | Teeno backend servers ke live `console.log` ek saath dekhne ke liye |
| `pm2 restart all` | Backend code (`server.js`) mein koi change karne ke baad sabhi servers restart karne ke liye |
| `pm2 stop backend-3002` | Kisi ek server ko band karke **Failover Test** karne ke liye |
| `pm2 start backend-3002` | Band kiye gaye server ko wapas chalu karne ke liye |
| `pm2 delete all` | Kaam khatam hone par saare backend servers ko PM2 se band/remove karne ke liye |

---

## 🔄 Load Balancing Algorithms Kaise Switch Karein?

`nginx.conf` file ke `upstream my_node_servers` block ko edit karein, save karein, aur **`npm run nginx:reload`** chalayein:

1. **Round Robin (Default)** — Baari-baari sabhi servers ko request bhejta hai:
   ```nginx
   upstream my_node_servers {
       server 127.0.0.1:3001;
       server 127.0.0.1:3002;
       server 127.0.0.1:3003;
   }
   ```

2. **Weighted Round Robin** — Zyada capacity wale server ko zyada traffic deta hai:
   ```nginx
   upstream my_node_servers {
       server 127.0.0.1:3001 weight=3;
       server 127.0.0.1:3002 weight=1;
       server 127.0.0.1:3003 weight=1;
   }
   ```

3. **Least Connections** — Jis server par sabse kam active requests hain, usse chunta hai:
   ```nginx
   upstream my_node_servers {
       least_conn;
       server 127.0.0.1:3001;
       server 127.0.0.1:3002;
       server 127.0.0.1:3003;
   }
   ```

4. **IP Hash (Sticky Sessions)** — Ek hi user IP ko hamesha same server par bhejta hai:
   ```nginx
   upstream my_node_servers {
       ip_hash;
       server 127.0.0.1:3001;
       server 127.0.0.1:3002;
       server 127.0.0.1:3003;
   }
   ```

---

## 🧪 Testing Scenarios

* **Normal Routing Test**: Browser mein `http://localhost:8080` khol kar button dabayein aur dekhein ki har click par `Handled By Port` change ho raha hai.
* **Failover (Zero-Downtime) Test**:
  1. `pm2 stop backend-3002` chalayein.
  2. Browser mein requests bhejte rahein—site bina ruke `3001` aur `3003` se response degi.
  3. `pm2 start backend-3002` chalayein—`3002` wapas rotation mein jud jayega.

---

## 🛑 Kaam Khatam Hone Par Sab Band Kaise Karein?

1. **Nginx band karein** (root folder mein): `npm run nginx:stop`
2. **Backend band karein**: `pm2 delete all`
3. **Frontend band karein**: Vite terminal mein `Ctrl + C` dabayein
