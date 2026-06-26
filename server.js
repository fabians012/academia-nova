<!DOCTYPE html>
<html>
<head>
  <title>Academia Nova</title>
  <link rel="stylesheet" href="/css/style.css">
  <link rel="icon" type="image/png" href="/img/logo.png">

  <style>
    .hero {
      height: 80vh;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;
      animation: fadeIn 0.8s ease;
    }

    .hero img {
      width: 140px;
      height: 140px;
      border-radius: 20px;
      animation: float 3s ease-in-out infinite;
    }

    .hero h1 {
      margin-top: 15px;
      font-size: 40px;
    }

    .hero p {
      color: #666;
    }

    .hero button {
      margin-top: 20px;
      padding: 10px 18px;
      cursor: pointer;
    }

    #userBadge {
      position: fixed;
      top: 70px;
      right: 20px;
      background: rgba(0,0,0,0.75);
      color: white;
      padding: 8px 12px;
      border-radius: 10px;
      font-size: 14px;
      z-index: 999;
      backdrop-filter: blur(6px);
    }

    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-8px); }
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }

    html {
      scroll-behavior: smooth;
    }

    #coursesSection {
      padding-top: 20px;
    }
  </style>
</head>

<body>

<nav style="display:flex; justify-content:space-between; align-items:center; padding:10px 20px; border-bottom:1px solid #ddd;">
  
  <b>Academia Nova</b>

  <div id="navButtons" style="display:flex; gap:10px; align-items:center;"></div>

</nav>

<div id="userBadge"></div>

<div class="container">

  <section class="hero">

    <img src="/img/logo.png">

    <h1>Academia Nova</h1>

    <p>Plataforma de cursos online</p>

    <button onclick="document.getElementById('coursesSection').scrollIntoView({behavior:'smooth'})">
      Ver cursos
    </button>

  </section>

  <section id="coursesSection">

    <h1>Cursos disponibles</h1>

    <p style="color:#666; margin-bottom:15px;">
      Selecciona hasta 3 cursos y luego inscríbete
    </p>

    <div id="courses"></div>

    <hr style="margin:30px 0;">

    <div style="display:flex; justify-content:space-between; align-items:center;">
      <h3>
        Cursos seleccionados: <span id="counter">0</span>/3
      </h3>

      <button onclick="inscribirSeleccion()" id="inscribirBtn" disabled>
        Inscribirse
      </button>
    </div>

    <div id="selectedList" style="margin-top:10px; color:#444;"></div>

  </section>

</div>

<script>
const user = JSON.parse(localStorage.getItem("user"));

if (!user) {
  window.location = "/login";
}

const nav = document.getElementById("navButtons");

let html = "";

if (user.role === "admin" || user.role === "director") {
  html += `<a href="/dashboard"><button>Panel Admin</button></a>`;
}

html += `<button onclick="logout()">Salir</button>`;

nav.innerHTML = html;

const badge = document.getElementById("userBadge");

if (user) {
  badge.innerText = `Bienvenido ${user.username} (${user.role})`;
}

function logout() {
  localStorage.removeItem("user");
  window.location = "/login";
}
</script>

<script src="/js/public.js"></script>

</body>
</html>