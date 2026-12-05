fetch("data/program.json")
  .then(response => response.json())
  .then(data => {
    const program = data.program;
    const student = data.student;

    document.getElementById("program-title").textContent = program.title;
    document.getElementById("program-level").textContent = program.level;
    document.getElementById("program-description").textContent = program.description;
    document.getElementById("program-url").href = program.url;

    document.getElementById("student-photo").src = student.photo;
    document.getElementById("student-name").textContent = student.name;
    document.getElementById("student-role").textContent = student.role;

    const email = document.getElementById("student-email");
    email.textContent = student.email;
    email.href = "mailto:" + student.email;

    document.getElementById("kr1").href = student.kr1;
    document.getElementById("kr2").href = student.kr2;

    document.getElementById("people").innerHTML = data.people.map(p => `
      <div class="col-12 col-md-6">
        <div class="card h-100 text-center">
          <img src="${p.photo}" class="person-photo mx-auto mt-4" alt="${p.name}">
          <div class="card-body">
            <p class="text-secondary mb-1">${p.role}</p>
            <h5 class="card-title">${p.name}</h5>
            <p class="card-text"><a href="mailto:${p.email}">${p.email}</a></p>
            <a class="pill" href="${p.page}" target="_blank">Страница на сайте ВШЭ</a>
          </div>
        </div>
      </div>`).join("");
  })

  .catch(() => {
    document.getElementById("people").innerHTML =
      `<p class="warning">Данные не загрузились. Открой сайт через Live Server.</p>`;
  });