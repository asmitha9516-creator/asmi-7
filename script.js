console.log("js connected");
// Logout
function logout(){
    localStorage.removeItem("user");
    window.location.href = "index.html";
}

// AI Campaign Generator (Demo AI)

async function generateCampaign() {
  const product = document.getElementById("product").value;

  const response = await fetch("http://127.0.0.1:8000/generate-campaign", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      product: product,
      budget: 1000,
      audience: "Students"
    })
  });

  const data = await response.json();

  document.getElementById("output").innerHTML =
    "<h3>Generated Campaign:</h3><p>" + data.campaign + "</p>";
}

// Save Campaign
function saveCampaign(){
    let campaign = document.getElementById("campaignOutput").innerText;
    if(!campaign) return alert("Generate first!");

    let campaigns = JSON.parse(localStorage.getItem("campaigns")) || [];
    campaigns.push(campaign);
    localStorage.setItem("campaigns", JSON.stringify(campaigns));
    loadCampaigns();
}

// Load Saved
function loadCampaigns(){
    let campaigns = JSON.parse(localStorage.getItem("campaigns")) || [];
    let list = document.getElementById("savedList");
    list.innerHTML = "";
    campaigns.forEach(c => {
        let li = document.createElement("li");
        li.innerText = c.substring(0,40) + "...";
        list.appendChild(li);
    });
}
loadCampaigns();

// AI Lead Prediction Logic (Simple ML Simulation)
async function predictLead(){
    let budget = document.getElementById("budget").value;
    let engagement = document.getElementById("engagement").value;

    let response = await fetch("http://127.0.0.1:8000/predict-lead", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            budget: parseFloat(budget),
            engagement: parseFloat(engagement)
        })
    });

    let data = await response.json();
    document.getElementById("leadResult").innerText =
        "Score: " + data.score + " → " + data.status;
}

// Chart.js Dashboard
const ctx = document.getElementById('salesChart');

if(ctx){
new Chart(ctx, {
    type: 'bar',
    data: {
        labels: ['Jan','Feb','Mar','Apr','May'],
        datasets: [{
            label: 'Sales Growth',
            data: [12, 19, 8, 15, 22]
        }]
    }
});
}
// Animated Counter
function animateValue(id, start, end, duration) {
    let obj = document.getElementById(id);
    let range = end - start;
    let current = start;
    let increment = range / (duration / 20);

    let timer = setInterval(function () {
        current += increment;
        obj.innerText = Math.floor(current);

        if (current >= end) {
            obj.innerText = end;
            clearInterval(timer);
        }
    }, 20);
}

// Run counters on load
window.onload = function(){
    animateValue("leadCount", 0, 128, 1500);
    animateValue("conversionRate", 0, 74, 1500);
    animateValue("revenue", 0, 56000, 1500);
};
function toggleTheme(){
    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")){
        localStorage.setItem("theme", "light");
    } else {
        localStorage.setItem("theme", "dark");
    }
}

// Load saved theme
window.addEventListener("load", function(){
    if(localStorage.getItem("theme") === "light"){
        document.body.classList.add("light-mode");
    }
});
function typeWriter(text, elementId) {
    let i = 0;
    let speed = 25;
    let element = document.getElementById(elementId);
    element.innerHTML = "";

    function typing() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(typing, speed);
        }
    }

    typing();
}