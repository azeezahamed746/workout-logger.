let workouts = JSON.parse(localStorage.getItem("workouts")) || [];

function addWorkout() {
    let name = document.getElementById("exercise").value.trim();
    let sets = document.getElementById("sets").value;
    let reps = document.getElementById("reps").value;
    let duration = document.getElementById("duration").value;

    if (!name || !sets || !reps || !duration ||
        Number(sets) <= 0 || Number(reps) <= 0 ||
        Number(duration) < 0) {
        alert("Please enter valid workout details!");
        return;
    }

    workouts.push({name, sets, reps, duration});

    localStorage.setItem("workouts", JSON.stringify(workouts));

    document.querySelectorAll("input").forEach(input => input.value = "");

    displayWorkouts();
}

function displayWorkouts() {
    let list = document.getElementById("workoutList");

    list.innerHTML = "";

    workouts.forEach((w, i) => {
        list.innerHTML += `
            <div class="workout-item">
                <h3>${w.name}</h3>
                <p>Sets: ${w.sets}</p>
                <p>Reps: ${w.reps}</p>
                <p>Duration: ${w.duration} minutes</p>
                <button class="delete-btn" onclick="deleteWorkout(${i})">
                    Delete
                </button>
            </div>
        `;
    });

    document.getElementById("total").innerText = workouts.length;
    document.getElementById("exercises").innerText = workouts.length;
}

function deleteWorkout(i) {
    workouts.splice(i, 1);
    localStorage.setItem("workouts", JSON.stringify(workouts));
    displayWorkouts();
}

displayWorkouts();