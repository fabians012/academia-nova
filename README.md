<!DOCTYPE html>
<html>
<head>
  <title>Dashboard</title>
  <link rel="stylesheet" href="/css/style.css">
  <link rel="icon" type="image/png" href="/img/logo.png">
</head>
<body>

<nav>
  <div style="display:flex; align-items:center; gap:10px;">
    <img src="/img/logo.png" style="width:38px; height:38px; border-radius:10px;">
    <b>Academia Nova</b>
  </div>

  <button onclick="goHome()">Volver</button>
</nav>

<div class="container">

  <h1>Panel Administrativo</h1>

  <div class="card">
    <h3>Cursos</h3>
    <p>Administración de cursos</p>
    <a href="/courses"><button>Ir</button></a>
  </div>

</div>

<footer>
  Academia Nova © 2026 - Panel de administración
</footer>

<script>
function goHome() {
  window.location.href = "/";
}
</script>

</body>
</html>