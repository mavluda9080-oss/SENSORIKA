document.addEventListener("DOMContentLoaded", () => {
    Students.forEach(student => {
        let col3 = document.createElement("div");
        col3.classList.add("col-3", "mt-3");

        col3.innerHTML = `
            <div class="card" style="width: 18rem p-2;">
                <img src="${student.rasm}" class="card-img-top" alt="rasm">
                <div class="card-body">
                    <h5 class="card-title">${student.fio}</h5>
                    <p class="card-text">${student.kurs}</p>
                </div>
            </div>
        `;

        document.querySelector(".row").append(col3);
    });
});