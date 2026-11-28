
fetch("programme.json")
  .then(response => response.json())
  .then(({ programme, student, people }) => {
    // 1. Данные о программе
    document.title = programme.title;
    document.querySelector(".programmename").textContent = programme.title;
    document.querySelector(".programmedescription").textContent = programme.description;
    document.querySelector(".programmesite").href = programme.programUrl;


    document.querySelector(".student").innerHTML = student
      .map(person => `
      <div class="col-md-6 col-lg-4">
        <div class="card h-100 text-center p-4 shadow-sm">
          <img src="${person.photo}" class="rounded-circle mx-auto mb-3" alt="${person.alt}" style="width: 150px; height: 150px; object-fit: cover;">
          
          <h4 class="card-title">${person.name}</h4>
          
          <p class="card-text mb-3">
        
            <a href="mailto:${person.email}">${person.email}</a>
          </p>
          
          <div class="d-flex justify-content-center gap-2 mt-auto">
        
            <a href="${person.test1}" target="_blank" class="btn btn-primary w-50">Test 1</a>
            <a href="${person.test2}" target="_blank" class="btn btn-primary w-50">Test 2</a>
          </div>
        </div>
      </div>
      `)
      .join("");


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
  .catch(error => console.error("Не удалось загрузить данные программы:", error));