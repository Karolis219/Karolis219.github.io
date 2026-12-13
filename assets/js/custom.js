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