
/* GET ELEMENTS FROM HTML */

function el(id) {
    return document.getElementById(id);
}

let courses = [];
let materials = [];
let signupMode = false;
let currentQuiz = null;


/* SEND REQUESTS TO SERVER */

async function api(url, method = "GET", data) {

    const options = {
        method: method,
        headers: {
            "Content-Type": "application/json"
        }
    };

    if (data) {
        options.body = JSON.stringify(data);
    }

    const response = await fetch("/api" + url, options);
    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.error || "Something went wrong.");
    }

    return result;
}


/* SHOW MESSAGES */

function message(text) {
    el("ai-message").textContent = text;
}


/* CREATE BUTTONS */

function makeButton(text, action) {

    const newButton = document.createElement("button");
    newButton.type = "button";
    newButton.textContent = text;
    newButton.className = "secondary";

    newButton.addEventListener("click", action);

    return newButton;
}


/* CREATE LIST ITEMS */

function makeListItem(title, deleteAction) {

    const item = document.createElement("li");
    item.className = "list-row";

    const name = document.createElement("span");
    name.textContent = title;

    item.appendChild(name);

    if (deleteAction) {

        const deleteButton = makeButton("Delete", deleteAction);
        item.appendChild(deleteButton);
    }

    return item;
}


/* SWITCH BETWEEN LOGIN AND SIGNUP */

function setSignupMode(value) {

    signupMode = value;

    el("email-label").hidden = !value;

    el("username-label").firstChild.textContent =
        value ? "Choose username" : "Username or email";

    el("auth-submit").textContent =
        value ? "Create account" : "Sign in";

    el("password").autocomplete =
        value ? "new-password" : "current-password";

    el("auth-message").textContent = "";
}

el("login-tab").addEventListener("click", function() {
    setSignupMode(false);
});

el("signup-tab").addEventListener("click", function() {
    setSignupMode(true);
});


/* SUBMIT LOGIN OR SIGNUP FORM */

el("auth-form").addEventListener("submit", async function(event) {

    event.preventDefault();

    const information = {
        username: el("username").value,
        password: el("password").value
    };

    if (signupMode) {
        information.email = el("email").value;
    }

    try {

        const result = await api(
            signupMode ? "/signup" : "/login",
            "POST",
            information
        );

        await showDashboard(result.user);

    } catch (error) {

        el("auth-message").textContent = error.message;
    }
});


/* LOG OUT */

el("logout").addEventListener("click", async function() {

    try {

        await api("/logout", "POST");

        el("dashboard").hidden = true;
        el("auth").hidden = false;
        el("logout").hidden = true;

        el("password").value = "";

    } catch (error) {

        alert(error.message);
    }
});


/* SHOW DASHBOARD */

async function showDashboard(user) {

    el("welcome").textContent = "Hi, " + user.username;

    el("auth").hidden = true;
    el("dashboard").hidden = false;
    el("logout").hidden = false;

    await refreshEverything();
}


/* LOAD COURSES */

async function loadCourses() {

    courses = await api("/courses");

    el("course-list").replaceChildren();
    el("material-course").replaceChildren();

    courses.forEach(function(course) {

        const item = makeListItem(course.name, async function() {

            if (!confirm("Delete this course and its notes?")) {
                return;
            }

            try {
                await api("/courses/" + course.id, "DELETE");
                await refreshEverything();
            } catch (error) {
                alert(error.message);
            }
        });

        el("course-list").appendChild(item);

        const option = document.createElement("option");

        option.value = course.id;
        option.textContent = course.name;

        el("material-course").appendChild(option);
    });
}


/* ADD COURSE */

el("course-form").addEventListener("submit", async function(event) {

    event.preventDefault();

    try {

        await api("/courses", "POST", {
            name: el("course-name").value
        });

        el("course-name").value = "";

        await loadCourses();

    } catch (error) {

        alert(error.message);
    }
});


/* LOAD STUDY MATERIALS */

async function loadMaterials() {

    materials = await api("/materials");

    el("material-list").replaceChildren();
    el("ai-material").replaceChildren();

    materials.forEach(function(material) {

        const item = makeListItem(
            material.course_name + ": " + material.title,
            async function() {

                if (!confirm("Delete this study material?")) {
                    return;
                }

                try {
                    await api(
                        "/materials/" + material.id,
                        "DELETE"
                    );

                    await refreshEverything();

                } catch (error) {
                    alert(error.message);
                }
            }
        );

        el("material-list").appendChild(item);

        const option = document.createElement("option");

        option.value = material.id;
        option.textContent =
            material.course_name + " - " + material.title;

        el("ai-material").appendChild(option);
    });

    el("summary-btn").disabled = materials.length === 0;
    el("quiz-btn").disabled = materials.length === 0;
}


/* SAVE STUDY MATERIAL */

el("material-form").addEventListener("submit", async function(event) {

    event.preventDefault();

    try {

        await api("/materials", "POST", {
            courseId: Number(el("material-course").value),
            title: el("material-title").value,
            notes: el("material-notes").value
        });

        el("material-title").value = "";
        el("material-notes").value = "";

        await loadMaterials();

    } catch (error) {

        alert(error.message);
    }
});


/* GENERATE STUDY GUIDE OR QUIZ */

async function generate(kind) {

    const materialId = Number(el("ai-material").value);

    if (!materialId) {
        message("Save a study material first.");
        return;
    }

    el("summary-btn").disabled = true;
    el("quiz-btn").disabled = true;

    el("ai-output").replaceChildren();

    message("Generating your study material...");

    try {

        const result = await api("/ai", "POST", {
            materialId: materialId,
            kind: kind
        });

        message("Generated successfully!");

        if (kind === "summary") {

            currentQuiz = null;

            showStudyGuide(result.content);

        } else {

            currentQuiz = {
                materialId: materialId,
                questions: JSON.parse(result.content).questions
            };

            showQuiz();
        }

        await loadHistory();

    } catch (error) {

        message(error.message);
    }

    el("summary-btn").disabled = materials.length === 0;
    el("quiz-btn").disabled = materials.length === 0;
}


/* STUDY GUIDE AND QUIZ BUTTONS */

el("summary-btn").addEventListener("click", function() {
    generate("summary");
});

el("quiz-btn").addEventListener("click", function() {
    generate("quiz");
});


/* DISPLAY FORMATTED STUDY GUIDE */

function showStudyGuide(content) {

    const resultBox = document.createElement("div");

    resultBox.className = "study-guide";

    if (
        typeof marked === "undefined" ||
        typeof DOMPurify === "undefined"
    ) {

        /* Show plain text if libraries do not load */
        resultBox.textContent = content;

    } else {

        /* Convert Markdown into safe HTML */
        resultBox.innerHTML = DOMPurify.sanitize(
            marked.parse(content)
        );
    }

    el("ai-output").appendChild(resultBox);
}


/* DISPLAY SAVED QUIZ */

function showSavedQuiz(content) {

    const resultBox = document.createElement("div");

    resultBox.className = "study-guide";

    try {

        const quiz = JSON.parse(content);

        if (!Array.isArray(quiz.questions)) {
            throw new Error("Invalid quiz");
        }

        quiz.questions.forEach(function(question, index) {

            const heading = document.createElement("h3");

            heading.textContent =
                (index + 1) + ". " + question.question;

            resultBox.appendChild(heading);

            const options = document.createElement("ol");

            question.options.forEach(function(option) {

                const item = document.createElement("li");

                item.textContent = option;

                options.appendChild(item);
            });

            resultBox.appendChild(options);

            const answer = document.createElement("p");

            answer.textContent =
                "Correct answer: " +
                question.options[question.answer];

            resultBox.appendChild(answer);

            const explanation = document.createElement("p");

            explanation.textContent = question.explanation;

            resultBox.appendChild(explanation);
        });

    } catch (error) {

        resultBox.textContent =
            "Could not display this saved quiz.";
    }

    el("ai-output").appendChild(resultBox);
}


/* SHOW INTERACTIVE QUIZ */

function showQuiz() {

    el("ai-output").replaceChildren();

    const form = document.createElement("form");

    currentQuiz.questions.forEach(function(question, number) {

        const box = document.createElement("div");

        box.className = "question";

        const heading = document.createElement("strong");

        heading.textContent =
            (number + 1) + ". " + question.question;

        box.appendChild(heading);

        question.options.forEach(function(option, index) {

            const label = document.createElement("label");

            label.className = "choice";

            const radio = document.createElement("input");

            radio.type = "radio";
            radio.name = "question" + number;
            radio.value = index;
            radio.required = true;

            label.appendChild(radio);

            label.appendChild(
                document.createTextNode(option)
            );

            box.appendChild(label);
        });

        form.appendChild(box);
    });


    /* CREATE CHECK ANSWERS BUTTON */

    const checkButton = document.createElement("button");

    checkButton.type = "submit";
    checkButton.textContent = "Check my answers";

    form.appendChild(checkButton);


    /* GRADE QUIZ */

    form.addEventListener("submit", async function(event) {

        event.preventDefault();

        let correct = 0;

        const feedback = [];
        const answers = new FormData(form);

        currentQuiz.questions.forEach(function(question, number) {

            const selected = Number(
                answers.get("question" + number)
            );

            if (selected === question.answer) {
                correct = correct + 1;
            }

            feedback.push(
                "Question " + (number + 1) +
                ": Correct answer: " +
                question.options[question.answer] +
                ". " + question.explanation
            );
        });

        checkButton.disabled = true;

        try {

            await api("/scores", "POST", {
                materialId: currentQuiz.materialId,
                correct: correct,
                total: currentQuiz.questions.length
            });

            const results = document.createElement("div");

            results.className = "result";

            results.textContent =
                "Your score: " +
                correct + "/" +
                currentQuiz.questions.length +
                "\n\n" + feedback.join("\n\n");

            form.appendChild(results);

            await loadScores();

        } catch (error) {

            message(error.message);
            checkButton.disabled = false;
        }
    });

    el("ai-output").appendChild(form);
}


/* LOAD SAVED AI HISTORY */

async function loadHistory() {

    const history = await api("/history");

    el("history-list").replaceChildren();

    history.forEach(function(item) {

        const row = document.createElement("li");

        const openButton = makeButton(
            item.kind + " - " + item.material_title,
            function() {

                el("ai-output").replaceChildren();

                if (item.kind === "summary") {

                    showStudyGuide(item.content);

                } else {

                    showSavedQuiz(item.content);
                }
            }
        );

        row.appendChild(openButton);

        el("history-list").appendChild(row);
    });
}


/* LOAD QUIZ SCORES */

async function loadScores() {

    const scores = await api("/scores");

    el("scores-list").replaceChildren();

    scores.forEach(function(score) {

        const item = makeListItem(
            score.title + ": " +
            score.correct + "/" + score.total
        );

        el("scores-list").appendChild(item);
    });
}


/* REFRESH DASHBOARD INFORMATION */

async function refreshEverything() {

    try {

        await loadCourses();
        await loadMaterials();
        await loadHistory();
        await loadScores();

    } catch (error) {

        message(error.message);
    }
}


/* CHECK IF ALREADY LOGGED IN */

api("/me")
    .then(function(result) {
        showDashboard(result.user);
    })
    .catch(function() {
        el("auth").hidden = false;
        el("dashboard").hidden = true;
    });
