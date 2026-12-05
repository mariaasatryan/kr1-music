let allTracks = [];

function showTracks(list) {
  const cards = list.map(t => `
    <div class="col-12 col-sm-6 col-lg-4 col-xl-3">
      <div class="card h-100" id="track-${t.id}">
        <img src="${t.cover}" class="card-img-top track-cover" alt="Обложка">
        <div class="card-body d-flex flex-column">
          <span class="badge rounded-pill tag align-self-start">${t.section}</span>
          <h5 class="card-title mt-2">${t.title}</h5>
          <p class="card-text">${t.author}</p>
          <a class="btn-spotify mt-auto align-self-start" href="${t.spotify}" target="_blank">▶ Слушать</a>
        </div>
      </div>
    </div>`).join("");

  document.getElementById("tracks").innerHTML = cards;
  document.getElementById("count").textContent = list.length;
}

fetch("data/tracks.json")
  .then(response => response.json())
  .then(tracks => {
    allTracks = tracks;
    showTracks(allTracks);

    if (location.hash) {
      location.replace(location.hash);
    }
  })
  .catch(() => {
    document.getElementById("tracks").innerHTML =
      `<p class="warning">Треки не загрузились. Открой сайт через Live Server.</p>`;
  });

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    button.classList.add("active");

    const section = button.dataset.section;
    if (section === "Все") {
      showTracks(allTracks);
    } else {
      showTracks(allTracks.filter(t => t.section === section));
    }
  });
});