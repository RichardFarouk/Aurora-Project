const classSelector = document.getElementById("class-select")
const armSelector = document.getElementById("arm-select")
const titleChange = document.getElementById("title-change")

const timetables = {
    "JSS1-A": document.getElementById("timetable-A"),
    "JSS1-B": document.getElementById("timetable-B"),
    "JSS2-A": document.getElementById("timetable-2A"),
    "JSS2-B": document.getElementById("timetable-2B"),
    "JSS3-A": document.getElementById("timetable-3A"),
    "JSS3-B": document.getElementById("timetable-3B")
}

function updateTimetable() {
    const selectedClass = classSelector.value
    const selectedArm = armSelector.value
    const armLetter = selectedArm.replace("Class ", "")

    Object.values(timetables).forEach(function(table) {
        table.style.display = "none"
    })

    const match =  timetables[`${selectedClass}-${armLetter}`]
    if(match) {
        match.style.display = "block"
    }

    titleChange.textContent = `${selectedClass} ${selectedArm} Weekly Timetable`
}

classSelector.addEventListener("change", updateTimetable)
armSelector.addEventListener("change", updateTimetable)

updateTimetable()

//const timeTableA = document.getElementById("timetable-A")
//const timeTableB = document.getElementById("timetable-B")
//const timeTable2A = document.getElementById("timetable-2A")
//const timeTable2B = document.getElementById("timetable-2B")
//const timeTable3A = document.getElementById("timetable-3A")
//const timeTable3B = document.getElementById("timetable-3B")


/*classSelector.addEventListener("change", function() {
    let selectedClass = classSelector.value
    timeTable2A.style.display = "none"
    timeTable2B.style.display = "none"
    timeTable3A.style.display = "none"
    timeTable3B.style.display = "none"

    console.log(selectedClass)

    if (selectedClass === "JSS1") {
        timeTableA.style.display = "block"
    } else if (selectedClass === "JSS2") {
        timeTable2A.style.display = "block"
    } else if (selectedClass === "JSS3") {
        timeTable3A.style.display = "block"
    }
});

armSelector.addEventListener("change", function() {
    let selectedArm = armSelector.value
    titleChange.textContent = `JSS ${selectedArm} Weekly Timetable`
    timeTableA.style.display = "none"
    timeTableB.style.display = "none"

    console.log(selectedArm)
    
    if (selectedArm === "Class A") {
        timeTableA.style.display = "block"
    } else if(selectedArm === "Class B") {
        timeTableB.style.display = "block"
    }
});
*/