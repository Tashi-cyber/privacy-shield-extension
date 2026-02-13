function loadData() {

    chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {

        let url = tabs[0].url;
        let domain = new URL(url).hostname;

        document.getElementById("domain").textContent = domain;

        // Temporary fake risk logic
        let riskElement = document.getElementById("riskLevel");

        if (domain.includes("google")) {
            riskElement.textContent = "Safe";
            riskElement.className = "safe";
        } else {
            riskElement.textContent = "Moderate Risk";
            riskElement.className = "warning";
        }
    });
}

document.addEventListener("DOMContentLoaded", loadData);
document.getElementById("refreshBtn").addEventListener("click", loadData);

