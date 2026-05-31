const applyBtn = document.getElementById("applyBtn");
const adminBtn = document.getElementById("adminBtn");

const applyModal = document.getElementById("applyModal");
const adminModal = document.getElementById("adminModal");

const closeApply = document.getElementById("closeApply");
const closeAdmin = document.getElementById("closeAdmin");

const sendApplication = document.getElementById("sendApplication");
const loginBtn = document.getElementById("loginBtn");

/* ВІДКРИТТЯ ВІКОН */
applyBtn.onclick = () => {
    applyModal.style.display = "flex";
};

adminBtn.onclick = () => {
    adminModal.style.display = "flex";
};

closeApply.onclick = () => {
    applyModal.style.display = "none";
};

closeAdmin.onclick = () => {
    adminModal.style.display = "none";
};

/* ЗБЕРЕЖЕННЯ ЗАЯВКИ */
sendApplication.onclick = () => {

    const name = document.getElementById("appName").value;
    const age = document.getElementById("appAge").value;
    const job = document.getElementById("appJob").value;

    if(!name || !age || !job){
        alert("Заповніть всі поля!");
        return;
    }

    let applications = JSON.parse(localStorage.getItem("applications")) || [];

    applications.push({
        name: name,
        age: age,
        job: job,
        time: new Date().toLocaleString()
    });

    localStorage.setItem("applications", JSON.stringify(applications));

    alert("Заявка відправлена!");

    document.getElementById("appName").value = "";
    document.getElementById("appAge").value = "";
    document.getElementById("appJob").value = "";

    applyModal.style.display = "none";
};

/* ЛОГІН АДМІНКИ */
loginBtn.onclick = () => {

    const password = document.getElementById("adminPassword").value;

    if(password === "12345678"){

        document.getElementById("loginBox").style.display = "none";
        document.getElementById("adminContent").style.display = "block";

        loadApplications();

    } else {
        alert("Невірний пароль!");
    }
};

/* ЗАВАНТАЖЕННЯ ЗАЯВОК */
function loadApplications(){

    const data = JSON.parse(localStorage.getItem("applications")) || [];

    document.getElementById("applicationCount").innerText =
        "Заявок: " + data.length;

    let html = "";

    data.reverse().forEach(app => {

        html += `
        <div class="application-card">
            <p><b>Ім'я:</b> ${app.name}</p>
            <p><b>Вік:</b> ${app.age}</p>
            <p><b>Посада:</b> ${app.job}</p>
            <p><b>Час:</b> ${app.time}</p>
        </div>
        `;
    });

    document.getElementById("applicationList").innerHTML = html;
}