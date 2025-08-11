let listOfBlockedSites = [];
let count = 0;

chrome.storage.local.get("numOfAttempts", (data) => {
    if (data.numOfAttempts) {
      count = data.numOfAttempts;
    }
});

chrome.storage.local.get("blockedSites", (data) => {
  if (data.blockedSites) {
    listOfBlockedSites = data.blockedSites;
  }
  
  for (let i = 0; i < listOfBlockedSites.length; i++) {
    if (window.location.hostname.includes(listOfBlockedSites[i])) {
      window.stop(); // Stop loading the page
      window.location.replace("https://jobs.mchire.com/");
      count++;
      chrome.storage.local.set({numOfAttempts: count});
    }
  }
});

