/* 11 laboratorinis darbas */

const form = document.getElementById("contactForm");
const submitBtn = document.getElementById("submitBtn");
const clearBtn = document.getElementById("clearBtn");
const results = document.getElementById("formResults");
const inputs = form.querySelectorAll("input");

/* Duomenų validacija */

function validateInput(input) {
    const value = input.value.trim();
    let error = "";

    if (value === "") {
        error = "Privalomas laukas";
    } else if (input.id === "firstName" || input.id === "lastName") {
        if (!/^\p{L}+$/u.test(value)) {
            error = "Galima įvesti tik raides";
        }
    } else if (input.id === "email") {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            error = "Neteisingas el. pašto formatas";
        }
    } else if (input.id === "phone") {
        if (!/^\+370 6\d{2} \d{5}$/.test(value)) {
            error = "Neteisingas telefono numeris";
        }
    } else if (input.type === "number") {
        if (Number(value) < 1 || Number(value) > 10 ||
            !Number.isInteger(Number(value))) {
            error = "Įveskite sveiką skaičių nuo 1 iki 10";
        }
    }

    return error;
}

/* Klaidos atvaizdavimas */

function showError(input) {
    const error = validateInput(input);

    let message = input.parentElement.querySelector(".error-message");

    if (!message) {
        message = document.createElement("div");
        message.className = "error-message";
        input.parentElement.appendChild(message);
    }

    message.textContent = error;
    input.classList.toggle("invalid", error !== "");
}

/* Mygtuko aktyvumo tikrinimas */

function checkForm() {
    submitBtn.disabled = !Array.from(inputs).every(
        input => validateInput(input) === ""
    );
}

/* Telefono numerio formatavimas */

function formatPhone(input) {
    let digits = input.value.replace(/\D/g, "");

    if (digits.startsWith("370")) {
        digits = digits.slice(3);
    } else if (digits.startsWith("8") || digits.startsWith("0")) {
        digits = digits.slice(1);
    }

    digits = digits.slice(0, 8);

    if (digits.length === 0) {
        input.value = "";
        return;
    }

    input.value = "+370 " + digits.slice(0, 3);

    if (digits.length > 3) {
        input.value += " " + digits.slice(3);
    }
}

/* Validacija realiu laiku */

inputs.forEach(input => {
    input.addEventListener("input", () => {
        if (input.id === "phone") {
            formatPhone(input);
        }

        showError(input);
        checkForm();
    });

    input.addEventListener("blur", () => {
        showError(input);
        checkForm();
    });
});

/* Formos pateikimas */

form.addEventListener("submit", event => {
    event.preventDefault();

    checkForm();

    if (submitBtn.disabled) {
        return;
    }

    const data = {
        vardas: document.getElementById("firstName").value.trim(),
        pavarde: document.getElementById("lastName").value.trim(),
        pastas: document.getElementById("email").value.trim(),
        telefonas: document.getElementById("phone").value,
        adresas: document.getElementById("address").value.trim(),
        dizainas: Number(document.getElementById("rating1").value),
        patogumas: Number(document.getElementById("rating2").value),
        turinys: Number(document.getElementById("rating3").value)
    };

    console.log(data);

    const average = (
        (data.dizainas + data.patogumas + data.turinys) / 3
    ).toFixed(2);

    results.replaceChildren();

    const lines = [
        "Vardas: " + data.vardas,
        "Pavardė: " + data.pavarde,
        "El. paštas: " + data.pastas,
        "Tel. numeris: " + data.telefonas,
        "Adresas: " + data.adresas,
        "Dizainas: " + data.dizainas,
        "Patogumas: " + data.patogumas,
        "Turinys: " + data.turinys,
        data.vardas + " " + data.pavarde + ": " + average
    ];

    lines.forEach(line => {
        const p = document.createElement("p");
        p.textContent = line;
        results.appendChild(p);
    });
});

/* Formos išvalymas */

clearBtn.addEventListener("click", () => {
    form.reset();
    results.replaceChildren();

    inputs.forEach(input => {
        input.classList.remove("invalid");
    });

    form.querySelectorAll(".error-message").forEach(message => {
        message.remove();
    });

    checkForm();
});

checkForm();

/* 12 laboratorinis darbas */

const skillStatuses = ["Planuojama", "Mokomasi", "Atlikta"];

/* Įgūdžių masyvas */

let skills = [
    { name: "Python", status: "Atlikta", xp: 60 },
    { name: "SQL", status: "Atlikta", xp: 40 },
    { name: "JavaScript", status: "Mokomasi", xp: 60 },
    { name: "C++", status: "Mokomasi", xp: 50 },
    { name: "MATLAB", status: "Mokomasi", xp: 40 },
    { name: "Machine Learning", status: "Planuojama", xp: 80 },
    { name: "Docker", status: "Planuojama", xp: 40 }
];

/* Išsaugotų būsenų atkūrimas */

const savedSkills = localStorage.getItem("cvSkills");

if (savedSkills) {
    skills = JSON.parse(savedSkills);
}

/* Įgūdžių kortelių generavimas */

function renderSkills() {
    const columns = {
        "Planuojama": document.getElementById("plannedSkills"),
        "Mokomasi": document.getElementById("learningSkills"),
        "Atlikta": document.getElementById("doneSkills")
    };

    Object.values(columns).forEach(column => {
        column.innerHTML = "";
    });

    skills.forEach((skill, index) => {
        const card = document.createElement("div");
        card.className = "skill-card";

        const title = document.createElement("h4");
        title.textContent = skill.name;

        const xp = document.createElement("p");
        xp.textContent = skill.xp + " XP";

        const select = document.createElement("select");

        skillStatuses.forEach(status => {
            const option = document.createElement("option");
            option.value = status;
            option.textContent = status;
            select.appendChild(option);
        });

        select.value = skill.status;

        select.addEventListener("change", () => {
            skills[index].status = select.value;

            localStorage.setItem(
                "cvSkills", JSON.stringify(skills)
            );

            renderSkills();
            updateSkillProgress();
        });

        card.append(title, xp, select);
        columns[skill.status].appendChild(card);
    });
}

/* XP, lygio, rango ir statistikos skaičiavimas */

function updateSkillProgress() {
    const completed = skills.filter(
        skill => skill.status === "Atlikta"
    );

    const xp = completed.reduce(
        (sum, skill) => sum + skill.xp, 0
    );

    let level;
    let rank;
    let progress;

    if (xp >= 300) {
        level = 4;
        rank = "Profesionalas";
        progress = 100;
    } else if (xp >= 150) {
        level = 3;
        rank = "Specialistas";
        progress = (xp - 150) / 150 * 100;
    } else if (xp >= 50) {
        level = 2;
        rank = "Praktikantas";
        progress = (xp - 50) / 100 * 100;
    } else {
        level = 1;
        rank = "Pradedantysis";
        progress = xp / 50 * 100;
    }

    document.getElementById("totalXP").textContent =
        xp + " XP";

    document.getElementById("skillLevel").textContent =
        level + " lygis";

    document.getElementById("skillRank").textContent =
        rank;

    document.getElementById("xpProgressBar").style.width =
        progress + "%";

    document.getElementById("xpProgressText").textContent =
        level === 4
            ? "Pasiektas maksimalus lygis!"
            : Math.round(progress) + " % iki kito lygio";

    document.getElementById("totalSkills").textContent =
        skills.length;

    document.getElementById("completedSkills").textContent =
        completed.length;

    document.getElementById("completedPercent").textContent =
        Math.round(completed.length / skills.length * 100) + " %";

    updateSkillAvatar(level);
    updateAchievements(completed.length, level);
}

/* Personažo ikonėlės keitimas */

function updateSkillAvatar(level) {
    const avatar = document.getElementById("skillAvatar");

    if (level === 1) {
        avatar.src = "assets/img/level1.svg";
    } else if (level === 2) {
        avatar.src = "assets/img/level2.svg";
    } else if (level === 3) {
        avatar.src = "assets/img/level3.svg";
    } else {
        avatar.src = "assets/img/level4.svg";
    }
}

/* Pasiekimų sistema */

function updateAchievements(completedCount, level) {
    const achievements = [
        {
            name: "Įgūdžių atradėjas",
            description: "Atlikti bent 1 įgūdį",
            unlocked: completedCount >= 1
        },
        {
            name: "Įgūdžių meistras",
            description: "Atlikti bent 4 įgūdžius",
            unlocked: completedCount >= 4
        },
        {
            name: "Įgūdžių ekspertas",
            description: "Pasiekti 4 lygį",
            unlocked: level === 4
        }
    ];

    const container = document.getElementById("skillAchievements");

    container.innerHTML = "";

    achievements.forEach(achievement => {
        const card = document.createElement("div");

        card.className = achievement.unlocked
            ? "achievement-card unlocked"
            : "achievement-card";

        card.innerHTML = `
            <div class="achievement-icon">
                ${achievement.unlocked ? "🏆" : "🔒"}
            </div>
            <h4>${achievement.name}</h4>
            <p>${achievement.description}</p>
            <strong>
                ${achievement.unlocked ? "Atrakinta" : "Neatrakinta"}
            </strong>
        `;

        container.appendChild(card);
    });
}

/* Modulio paleidimas */

renderSkills();
updateSkillProgress();
