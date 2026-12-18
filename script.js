
class User {
    constructor(level, imageURL, points, name, description, color, linkedInURL) {
        this.level = level;
        this.imageURL = imageURL;
        this.points = points;
        this.name = name;
        this.description = description;
        this.color = color;
        this.linkedInURL = linkedInURL;
    }
}

const eliza = new User(
    22,
    "https://cdn-icons-png.flaticon.com/512/6997/6997662.png",
    13232,
    "Eliza Pradhan",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a volutpat mauris, at molestie lacus. Nam vestibulum sodales odio ut pulvinar.",
    "#69bcc3",
    "https://www.linkedin.com/"
);

const shahnaz = new User(
    24,
    "https://cdn-icons-png.flaticon.com/512/11498/11498793.png",
    11232,
    "Shahnaz Hamid",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a volutpat mauris, at molestie lacus. Nam vestibulum sodales odio ut pulvinar.",
    "#F2C6B4",
    "https://www.linkedin.com/"
);

const annie = new User(
    23,
    "https://cdn-icons-png.flaticon.com/512/6997/6997668.png",
    13832,
    "Simin He",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a volutpat mauris, at molestie lacus. Nam vestibulum sodales odio ut pulvinar.",
    "#ebe887",
    "https://www.linkedin.com/"
);

const zakia = new User(
    26,
    "https://cdn-icons-png.flaticon.com/512/6997/6997551.png",
    18232,
    "Zakia Arif",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a volutpat mauris, at molestie lacus. Nam vestibulum sodales odio ut pulvinar.",
    "#90a27f",
    "https://www.linkedin.com/"
);

const allUsers = [];
allUsers.push(eliza);
allUsers.push(zakia);
allUsers.push(annie);
allUsers.push(shahnaz);

console.log(allUsers);

// Append one user card to the DOM
function addUserCardToDom(user) {

    // UPDATED 1: Select container using jQuery
    // const cardContainer = document.getElementById("card-container");
    const $cardContainer = $("#card-container");

    // UPDATED 2: Use append() instead of innerHTML
    // cardContainer.innerHTML +=
    $cardContainer.append(`
        <div class="card card-blue">
            <div class="left-info" style="background-color:${user.color};">
                <p class="user-level">Level ${user.level}</p>

                <img src="${user.imageURL}" alt="${user.name}">

                <!-- 🟢 NEW: Add data-name attribute -->
                <p class="user-point" data-name="${user.name}">
                    ${user.points} points
                </p>

                <div class="flex-wrap">
                    <button class="plus-minus-button" onclick="decrementPoints('${user.name}')">-</button>
                    <button class="plus-minus-button" onclick="incrementPoints('${user.name}')">+</button>
                </div>
            </div>

            <div class="right-info">
                <header>
                    <h1>${user.name}</h1>
                </header>

                <p id="user-description">
                    ${user.description}
                </p>

                <div class="linkedin-link">
                    <a href="${user.linkedInURL}" target="_blank">
                        <i class="fa fa-linkedin-square"></i>
                    </a>
                </div>
            </div>
        </div>
    `);
}

// Clear container and render all users
function renderUsersToDOM(userList) {

    // UPDATED 3: Clear container using jQuery
    // document.getElementById("card-container").innerHTML = "";
    $("#card-container").empty();

    for (const user of userList) {
        addUserCardToDom(user);
    }

    // Option 2
    // userList.forEach((user) => addUserCardToDom(user));
}

renderUsersToDOM(allUsers);

// Increment points
function incrementPoints(name) {
    const user = allUsers.find((user) => user.name === name);
    user.points += 1;

    // UPDATED 4: Update points using jQuery
    // document.getElementById(`user-point-${user.name}`).textContent = `${user.points} points`;

    $(`.user-point[data-name="${user.name}"]`).text(`${user.points} points`);
}

// Decrement points
function decrementPoints(name) {
    const user = allUsers.find((user) => user.name === name);
    user.points -= 1;

    // UPDATED 5: Update points using jQuery
    // document.getElementById(`user-point-${user.name}`).textContent = `${user.points} points`;

    $(`.user-point[data-name="${user.name}"]`).text(`${user.points} points`);
}

// Sort users
function sortUsers() {

    // UPDATED 6: Get selected value using jQuery
    // const property = document.getElementById("sortBy").value;
    const property = $("#sortBy").val();

    allUsers.sort((a, b) => {
        if (a[property] > b[property]) return 1;
        if (a[property] < b[property]) return -1;
        return 0;
    });

    renderUsersToDOM(allUsers);
}
