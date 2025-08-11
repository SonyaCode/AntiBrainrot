let settingButton = document.getElementById("setting-button");
let setting = document.getElementById("setting");
let backButton = document.getElementById("back-button");

let facebook = document.getElementById("facebook");
let youtube = document.getElementById("youtube");
let instagram = document.getElementById("instagram");
let tiktok = document.getElementById("tiktok");
let snapchat = document.getElementById("snapchat");
let twitter = document.getElementById("twitter");
let reddit = document.getElementById("reddit");

let addWebsiteBtn = document.getElementById("add-website-btn");
let newWebsite = document.getElementById("new-website");
let checkboxes = document.querySelectorAll("input[type='checkbox']");
let attempts = document.getElementById("num-of-attempts");
let listOfSites = ["www.facebook.com", "www.youtube.com", "www.instagram.com", "www.tiktok.com", "www.snapchat.com", "x.com", "www.reddit.com"]

let listOfBlockedSites = [];

chrome.storage.local.get("blockedSites", (data) => {
    if (data.blockedSites) {
        let cleanedList = data.blockedSites.filter(site => site !== null);
        listOfBlockedSites = cleanedList;
        console.log("Chrome Storage: " + listOfBlockedSites);
    }

    console.log(listOfBlockedSites)
    for (let i = 0; i < listOfBlockedSites.length; i++) {
        let indexOfSite = listOfSites.indexOf(listOfBlockedSites[i])
        if (indexOfSite !== -1) {
            checkboxes[indexOfSite].checked = true;
        } else { 
            addHTMLElements(listOfBlockedSites[i]);
            checkboxes = document.querySelectorAll("input[type='checkbox']");
            checkboxes[checkboxes.length - 1].checked = true;
            listOfSites.push(listOfBlockedSites[i]);
        }
    }

    numOfCheckboxes()

});

let count = 0;

chrome.storage.local.get("numOfAttempts", (data) => {
    if (data.numOfAttempts) {
        count = data.numOfAttempts;
    }

    attempts.textContent = count;
});

chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "local" && changes.numOfAttempts) {
        attempts.textContent = changes.numOfAttempts.newValue;
    }
});

function displaySetting() {
    setting.setAttribute("class", "slide-out");
}



function closeSetting() {
    setting.setAttribute("class", "slide-in");
}


// add website by appending the HTML inside the setting div
addWebsiteBtn.addEventListener("click", () => {
    listOfSites.push(newWebsite.value);
    addHTMLElements(newWebsite.value);
    checkboxes = document.querySelectorAll("input[type='checkbox']");
    numOfCheckboxes();
    listOfBlockedSites.push(newWebsite.value);
    chrome.storage.local.set({blockedSites: listOfBlockedSites});
    console.log("Add new website. Current list: " + listOfBlockedSites);
});

function addHTMLElements(websiteLink) {
    // append setting document
    const addWebSiteHTML = `
        <div class="box">
            <h3>${websiteLink}</h3>
            <label class="switch">
                <input type="checkbox">
                <span class="slider"></span>
            </label>
        </div>
    `;

    setting.insertAdjacentHTML("beforeend", addWebSiteHTML);
}

// if the checkbox is checked and the website is not in the listOfBlockedSites, push the website to listOfBlockedSites
function blockSite(indexClicked) {
    console.log("button clicked!!")
    checkboxes = document.querySelectorAll("input[type='checkbox']");
    let boxes = document.querySelectorAll(".box");

    console.log("checkbox length: " + checkboxes.length)
    console.log("list of sites: " + listOfSites)
    console.log("list of blocked sites: " + listOfBlockedSites)

    for (let i = 0; i < checkboxes.length; i++) {
        let currentSite = listOfSites[i];

        let isChecked = checkboxes[i].checked;
        let indexInBlockedList = listOfBlockedSites.indexOf(currentSite);
        
        console.log("---" + currentSite + "---")
        console.log("isChecked: " + isChecked)
        console.log("indexInBlockedList === -1: " + (indexInBlockedList === -1))
        console.log("indexInBlockedList !== -1: " + (indexInBlockedList !== -1))
        console.log("current i: " + i)
        if (indexClicked === i && isChecked && indexInBlockedList === -1) {
            // Add site if checked and not already blocked
            listOfBlockedSites.push(currentSite);
            chrome.storage.local.set({ blockedSites: listOfBlockedSites })

            console.log("Blocked: " + currentSite);
        } else if (indexClicked === i && !isChecked && indexInBlockedList !== -1) {
            console.log("remove")
            let remove = listOfBlockedSites.splice(indexInBlockedList, 1);
            console.log("remove " + remove)
            chrome.storage.local.set({ blockedSites: listOfBlockedSites });

            if (i >= 7) {
                boxes[i].remove();
                listOfSites.splice(i, 1);
            }

            i--;
            checkboxes = document.querySelectorAll("input[type='checkbox']");
        }

        numOfCheckboxes()
    }
}

// loop through the checkboxes to check if the user clicks the checkbox
function numOfCheckboxes() {
    checkboxes = document.querySelectorAll("input[type='checkbox']");
    for (let i = 0; i < checkboxes.length; i++) {
        checkboxes[i].addEventListener("click", () => {
            indexClicked = i;
            console.log("indexclicked: " + indexClicked)
            blockSite(i)
        });
    }
}



settingButton.addEventListener("click", displaySetting);

backButton.addEventListener("click", closeSetting);