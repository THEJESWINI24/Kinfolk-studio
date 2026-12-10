
/* =================================
   KINFOLK STUDIO
   NAVIGATION & CLASS SCHEDULE
================================= */


/* =================================
   MOBILE NAVIGATION
================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

        menuToggle.textContent = isOpen ? "×" : "☰";

    });

    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");
            menuToggle.textContent = "☰";

        });

    });

}


/* =================================
   WEEKLY CLASS DATA
================================= */

const weeklyClasses = {

    Monday: [
        {
            id: "mon-01",
            time: "07:00 AM",
            name: "Reformer Foundations",
            instructor: "Maya",
            duration: 50,
            intensity: "Gentle",
            spots: 4
        },
        {
            id: "mon-02",
            time: "09:00 AM",
            name: "Mobility Flow",
            instructor: "Ananya",
            duration: 45,
            intensity: "Moderate",
            spots: 6
        },
        {
            id: "mon-03",
            time: "05:30 PM",
            name: "Athletic Core",
            instructor: "Rhea",
            duration: 50,
            intensity: "Dynamic",
            spots: 3
        }
    ],

    Tuesday: [
        {
            id: "tue-01",
            time: "07:30 AM",
            name: "Mobility Flow",
            instructor: "Ananya",
            duration: 45,
            intensity: "Moderate",
            spots: 5
        },
        {
            id: "tue-02",
            time: "10:00 AM",
            name: "Reformer Foundations",
            instructor: "Maya",
            duration: 50,
            intensity: "Gentle",
            spots: 4
        },
        {
            id: "tue-03",
            time: "06:00 PM",
            name: "Athletic Core",
            instructor: "Rhea",
            duration: 50,
            intensity: "Dynamic",
            spots: 2
        }
    ],

    Wednesday: [
        {
            id: "wed-01",
            time: "07:00 AM",
            name: "Reformer Foundations",
            instructor: "Maya",
            duration: 50,
            intensity: "Gentle",
            spots: 5
        },
        {
            id: "wed-02",
            time: "12:00 PM",
            name: "Post-Run Recovery",
            instructor: "Rhea",
            duration: 40,
            intensity: "Gentle",
            spots: 6
        },
        {
            id: "wed-03",
            time: "05:30 PM",
            name: "Mobility Flow",
            instructor: "Ananya",
            duration: 45,
            intensity: "Moderate",
            spots: 3
        }
    ],

    Thursday: [
        {
            id: "thu-01",
            time: "08:00 AM",
            name: "Athletic Core",
            instructor: "Rhea",
            duration: 50,
            intensity: "Dynamic",
            spots: 4
        },
        {
            id: "thu-02",
            time: "10:30 AM",
            name: "Mobility Flow",
            instructor: "Ananya",
            duration: 45,
            intensity: "Moderate",
            spots: 5
        },
        {
            id: "thu-03",
            time: "06:00 PM",
            name: "Reformer Foundations",
            instructor: "Maya",
            duration: 50,
            intensity: "Gentle",
            spots: 3
        }
    ],

    Friday: [
        {
            id: "fri-01",
            time: "07:00 AM",
            name: "Mobility Flow",
            instructor: "Ananya",
            duration: 45,
            intensity: "Moderate",
            spots: 4
        },
        {
            id: "fri-02",
            time: "09:30 AM",
            name: "Reformer Foundations",
            instructor: "Maya",
            duration: 50,
            intensity: "Gentle",
            spots: 5
        },
        {
            id: "fri-03",
            time: "05:00 PM",
            name: "Athletic Core",
            instructor: "Rhea",
            duration: 50,
            intensity: "Dynamic",
            spots: 2
        }
    ],

    Saturday: [
        {
            id: "sat-01",
            time: "08:00 AM",
            name: "Reformer Foundations",
            instructor: "Maya",
            duration: 50,
            intensity: "Gentle",
            spots: 6
        },
        {
            id: "sat-02",
            time: "10:00 AM",
            name: "Athletic Core",
            instructor: "Rhea",
            duration: 50,
            intensity: "Dynamic",
            spots: 4
        },
        {
            id: "sat-03",
            time: "04:00 PM",
            name: "Post-Run Recovery",
            instructor: "Ananya",
            duration: 40,
            intensity: "Gentle",
            spots: 5
        }
    ],

    Sunday: [
        {
            id: "sun-01",
            time: "08:30 AM",
            name: "Mobility Flow",
            instructor: "Ananya",
            duration: 45,
            intensity: "Moderate",
            spots: 5
        },
        {
            id: "sun-02",
            time: "10:30 AM",
            name: "Post-Run Recovery",
            instructor: "Rhea",
            duration: 40,
            intensity: "Gentle",
            spots: 4
        }
    ]

};


/* =================================
   SCHEDULE ELEMENTS
================================= */

const scheduleList = document.getElementById("scheduleList");

const dayTabs = document.querySelectorAll(".day-tab");

const filterButtons = document.querySelectorAll(".filter-btn");

const selectedDayHeading = document.getElementById("selectedDay");

const classCount = document.getElementById("classCount");


/* =================================
   CURRENT SELECTIONS
================================= */

let selectedDay = "Monday";

let selectedIntensity = "All";


/* =================================
   BOOKING STATE
================================= */

// Stores the classes reserved during this browser session.
const reservedClasses = new Set();


/* =================================
   DISPLAY SCHEDULE
================================= */

function displaySchedule() {

    if (!scheduleList) {
        return;
    }

    const dailyClasses = weeklyClasses[selectedDay] || [];

    const filteredClasses = dailyClasses.filter(function (classItem) {

        return selectedIntensity === "All" ||
            classItem.intensity === selectedIntensity;

    });


    selectedDayHeading.textContent = selectedDay + " Classes";

    classCount.textContent =
        filteredClasses.length +
        (filteredClasses.length === 1 ? " CLASS" : " CLASSES");


    if (filteredClasses.length === 0) {

        scheduleList.innerHTML = `
            <div class="no-classes">
                <p>No classes available for this intensity on ${selectedDay}.</p>
                <p>Please try another filter or choose a different day.</p>
            </div>
        `;

        return;

    }


    scheduleList.innerHTML = filteredClasses.map(function (classItem) {

        const isReserved = reservedClasses.has(classItem.id);

        const spotsLeft = classItem.spots;

        const isFull = spotsLeft === 0;

        let buttonText = "Reserve Spot";

        if (isReserved) {
            buttonText = "Cancel Reservation";
        } else if (isFull) {
            buttonText = "Class Full";
        }

        const spotText = isFull
            ? "Fully booked"
            : spotsLeft + (spotsLeft === 1 ? " spot left" : " spots left");

        return `

            <article class="schedule-card">

                <div class="class-time">
                    ${classItem.time}
                </div>


                <div class="schedule-class-info">

                    <h4 class="schedule-class-name">
                        ${classItem.name}
                    </h4>

                    <p class="schedule-instructor">
                        With ${classItem.instructor}
                    </p>

                </div>


                <div class="schedule-details">

                    <span class="schedule-intensity">
                        ${classItem.intensity.toUpperCase()}
                    </span>

                    <span class="schedule-duration">
                        ${classItem.duration} MIN
                    </span>

                </div>


                <div class="booking-area">

                    <span class="spots-count ${spotsLeft <= 2 ? "low-spots" : ""}">
                        ${spotText}
                    </span>

                    <button
                        class="reserve-btn ${isReserved ? "reserved" : ""}"
                        data-class-id="${classItem.id}"
                        ${isFull && !isReserved ? "disabled" : ""}
                    >
                        ${isReserved ? "Reserved ✓ · Cancel" : buttonText}
                    </button>

                </div>

            </article>

        `;

    }).join("");

}


/* =================================
   DAY TAB INTERACTION
================================= */

dayTabs.forEach(function (tab) {

    tab.addEventListener("click", function () {

        selectedDay = tab.dataset.day;

        dayTabs.forEach(function (item) {

            const isActive = item === tab;

            item.classList.toggle("active", isActive);

            item.setAttribute("aria-pressed", isActive);

        });

        displaySchedule();

    });

});


/* =================================
   INTENSITY FILTER INTERACTION
================================= */

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        selectedIntensity = button.dataset.filter;

        filterButtons.forEach(function (item) {

            const isActive = item === button;

            item.classList.toggle("active", isActive);

            item.setAttribute("aria-pressed", isActive);

        });

        displaySchedule();

    });

});


/* =================================
   RESERVATION INTERACTION
================================= */

if (scheduleList) {

    scheduleList.addEventListener("click", function (event) {

        const reserveButton = event.target.closest(".reserve-btn");

        if (!reserveButton) {
            return;
        }

        const classId = reserveButton.dataset.classId;

        const dailyClasses = weeklyClasses[selectedDay] || [];

        const selectedClass = dailyClasses.find(function (item) {

            return item.id === classId;

        });

        if (!selectedClass) {
            return;
        }


        // Cancel an existing reservation.
        if (reservedClasses.has(classId)) {

            reservedClasses.delete(classId);

            selectedClass.spots++;

            displaySchedule();

            return;

        }


        // Do not allow bookings when no seats remain.
        if (selectedClass.spots <= 0) {

            displaySchedule();

            return;

        }


        // Confirm a new reservation.
        reservedClasses.add(classId);

        selectedClass.spots--;

        displaySchedule();

    });

}


/* =================================
   INITIAL DISPLAY
================================= */

displaySchedule();
