@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

:root {
  --bg: #0b0b14;
  --panel: rgba(255,255,255,0.06);
  --panel2: rgba(255,255,255,0.12);
  --text: #eaeaff;
  --muted: #a9a9c6;
  --p1: #a855f7;
  --p2: #6d28d9;
  --a1: #c084fc;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: 'Inter', sans-serif;
}

body {
  background: radial-gradient(circle at top, #1a1033, var(--bg));
  color: var(--text);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 40px;
  background: rgba(10, 10, 20, 0.6);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(255,255,255,0.06);
}

nav b {
  font-size: 18px;
}

nav button {
  background: linear-gradient(135deg, var(--p1), var(--p2));
  border: none;
  padding: 10px 14px;
  border-radius: 12px;
  color: white;
  font-weight: 600;
  cursor: pointer;
  transition: 0.25s ease;
}

nav button:hover {
  transform: translateY(-3px) scale(1.03);
  box-shadow: 0 10px 30px rgba(168,85,247,0.25);
}

.container {
  max-width: 1100px;
  margin: auto;
  padding: 40px 20px;
  flex: 1;
}

h1 {
  font-size: 34px;
}

h2 {
  margin-top: 30px;
  color: var(--a1);
}

p {
  color: var(--muted);
}

.card {
  background: var(--panel);
  border: 1px solid rgba(255,255,255,0.08);
  padding: 18px;
  border-radius: 16px;
  margin-top: 14px;
  transition: all 0.25s ease;
  transform: translateY(0);
}

.card:hover {
  background: var(--panel2);
  border-color: var(--p1);
  transform: translateY(-6px);
  box-shadow: 0 15px 40px rgba(168,85,247,0.15);
}

input {
  width: 100%;
  padding: 12px;
  margin: 6px 0;
  border-radius: 12px;
  border: 1px solid rgba(255,255,255,0.08);
  background: rgba(255,255,255,0.04);
  color: white;
  transition: 0.2s ease;
}

input:focus {
  outline: none;
  border-color: var(--p1);
  box-shadow: 0 0 0 3px rgba(168,85,247,0.2);
}

button {
  background: linear-gradient(135deg, var(--p1), var(--p2));
  border: none;
  padding: 10px 14px;
  border-radius: 12px;
  color: white;
  font-weight: 600;
  cursor: pointer;
  transition: 0.25s ease;
}

button:hover {
  transform: translateY(-3px) scale(1.03);
  box-shadow: 0 10px 30px rgba(168,85,247,0.25);
}

.login-box {
  width: 360px;
  margin: 120px auto;
  padding: 30px;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 18px;
  text-align: center;
  backdrop-filter: blur(10px);
  box-shadow: 0 20px 60px rgba(0,0,0,0.4);
}

footer {
  text-align: center;
  padding: 20px;
  margin-top: auto;
  background: rgba(10,10,20,0.6);
  backdrop-filter: blur(12px);
  border-top: 1px solid rgba(255,255,255,0.06);
  color: var(--muted);
  font-size: 13px;
}

.card button {
  margin-top: 8px;
}

.card button:first-of-type {
  background: linear-gradient(135deg, #f59e0b, #f97316);
}

.card button:last-of-type {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.register-box {
  margin-top: 25px;
  padding-top: 15px;
  border-top: 1px solid rgba(255,255,255,0.2);
  text-align: center;
}

.register-box p {
  margin-bottom: 10px;
  opacity: 0.8;
}

.course-card {
  cursor: pointer;
  transition: 0.2s;
}

.course-card.selected {
  background: rgba(128, 0, 255, 0.25);
  border: 1px solid rgba(128, 0, 255, 0.6);
  transform: scale(1.03);
}

.course-card:hover {
  transform: scale(1.02);
}

#selectedList {
  margin-top: 15px;
}

#inscribirBtn {
  margin-top: 15px;
}

hr {
  margin: 25px 0;
  opacity: 0.3;
}

h3 {
  margin-top: 10px;
}

.bar {
  width: 100%;
  height: 6px;
  background: #222;
  border-radius: 4px;
  overflow: hidden;
  margin-top: 6px;
}

.fill {
  height: 100%;
  background: linear-gradient(90deg, #7a00ff, #c400ff);
}

.course-card.full {
  opacity: 0.5;
  cursor: not-allowed;
}