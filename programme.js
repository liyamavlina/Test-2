//fetch чтобы подтянуть данные из json
fetch("programme.json")
  .then(response => response.json())  //когда загрузится файл, прочитать в  json
  .then(({ programme, student, people }) => {   //разбить на 3 части
    // 1. Данные о программе
    document.title = programme.title;
    document.querySelector(".programmename").textContent = programme.title;
    document.querySelector(".programmedescription").textContent = programme.description;
    document.querySelector(".programmesite").href = programme.programUrl;


    document.querySelector(".student-photo").src = student.photo;
    document.querySelector(".student-photo").alt = student.alt;
    document.querySelector(".student-name").textContent = student.name;
    document.querySelector(".student-email").textContent = student.email;
    document.querySelector(".student-email").href = `mailto:${student.email}`;
    document.querySelector(".student-link1").href = student.test1;
    document.querySelector(".student-link2").href = student.test2;



    document.querySelector(".staff-container").innerHTML = people
      .map(person => `
      <div class="col-md-6 col-lg-4">
        <div class="card h-100 text-center p-4 shadow-sm">
          <img src="${person.photo}" class="rounded-circle mx-auto mb-3" alt="${person.alt}" style="width: 120px; height: 120px; object-fit: cover;">
          
          <h5 class="card-title">${person.name}</h5>
          
          <p class="text-muted small mb-3">${person.role}</p>
          
          <p class="card-text mb-3">

            <a href="mailto:${person.email}">${person.email}</a>
          </p>
          
          <a href="${person.siteUrl}" target="_blank" class="btn btn-primary w-100 mt-auto">View Profile</a>
        </div>
      </div>
      `)
      .join("");
  })
  .catch(error => console.error("Не удалось загрузить данные программы:", error));   //catch это если не удалось загрузить файл