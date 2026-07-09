const user = JSON.parse(localStorage.getItem("user"));

if (!user) {
    window.location.href = "login.html";
}

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const bioInput = document.getElementById("bio");
const locationInput = document.getElementById("location");

const offeredList = document.getElementById("offeredList");
const wantedList = document.getElementById("wantedList");

nameInput.value = user.name;
emailInput.value = user.email;
bioInput.value = user.bio || "";
locationInput.value = user.location || "";

let skillsOffered = user.skillsOffered || [];
let skillsWanted = user.skillsWanted || [];

// Show Skills
function renderSkills() {

    offeredList.innerHTML = "";
    wantedList.innerHTML = "";

    skillsOffered.forEach(skill => {
        offeredList.innerHTML += `<li>${skill}</li>`;
    });

    skillsWanted.forEach(skill => {
        wantedList.innerHTML += `<li>${skill}</li>`;
    });

}

renderSkills();

// Add Offered Skill
document.getElementById("addOfferBtn").addEventListener("click", () => {

    const skill = document.getElementById("offerSkill").value.trim();

    if (skill !== "") {

        skillsOffered.push(skill);

        document.getElementById("offerSkill").value = "";

        renderSkills();

    }

});

// Add Wanted Skill
document.getElementById("addWantBtn").addEventListener("click", () => {

    const skill = document.getElementById("wantSkill").value.trim();

    if (skill !== "") {

        skillsWanted.push(skill);

        document.getElementById("wantSkill").value = "";

        renderSkills();

    }

});

// Save Profile
document.getElementById("saveBtn").addEventListener("click", async() => {

    try {

        const response = await fetch(`http://localhost:5000/api/profile/${user._id}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                name: nameInput.value,
                bio: bioInput.value,
                location: locationInput.value,
                skillsOffered: skillsOffered,
                skillsWanted: skillsWanted

            })

        });

        const data = await response.json();

        if (response.ok) {

            alert("Profile Updated Successfully!");

            localStorage.setItem("user", JSON.stringify(data.user));

        } else {

            alert(data.message);

        }

    } catch (error) {

        console.error(error);

        alert("Server Error");

    }

});