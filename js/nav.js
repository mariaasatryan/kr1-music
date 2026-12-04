const pages = [
  { href: "index.html",       title: "Главная" },
  { href: "index.html#mytop", title: "МойТоп" },
  { href: "popular.html",     title: "Классика" },
  { href: "trendy.html",      title: "Тренды" },
  { href: "niche.html",       title: "Нишевые" },
  { href: "friends.html",     title: "Друзья" },
  { href: "forms.html",       title: "Связь" },
  { href: "passport.html",    title: "Паспорт" },
  { href: "task.html",        title: "Задача" }
];

const current = location.pathname.split("/").pop() || "index.html";

const items = pages.map(p => {
  const isActive = p.href === current;
  return `<li class="nav-item">
    <a class="nav-link ${isActive ? "active" : ""}" href="${p.href}">${p.title}</a>
  </li>`;
}).join("");

document.getElementById("site-nav").innerHTML = `
<nav class="navbar navbar-expand-lg">
  <div class="container">
    <a class="navbar-brand" href="index.html"><img src="img/logo.png" alt="Лого" class="logo"></a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
            data-bs-target="#site-menu" aria-label="Открыть меню">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="site-menu">
      <ul class="navbar-nav">${items}</ul>
      <a class="btn-spotify ms-lg-auto" href="https://open.spotify.com" target="_blank">Spotify</a>
    </div>
  </div>
</nav>`;