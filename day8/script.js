
// 1. Create an array of 5 server objects
const servers = [
    { name: "chennai-web-01", city: "Chennai", status: "up", load: 45 },
    { name: "madurai-db-01", city: "Madurai", status: "down", load: 0 },
    { name: "coimbatore-mail-01", city: "Coimbatore", status: "up", load: 70 },
    { name: "salem-api-01", city: "Salem", status: "down", load: 0 },
    { name: "trichy-cloud-01", city: "Trichy", status: "up", load: 35 }
];

// 2. Loop through servers and display details
let downCount = 0;

const serverList = document.getElementById("serverList");

for (const server of servers) {

    console.log(
        `${server.name} | City: ${server.city} | Status: ${server.status} | Load: ${server.load}%`
    );

    if (server.status === "down") {
        downCount++;
    }

    const serverItem = document.createElement("div");
    serverItem.className = "server";

    const serverInfo = document.createElement("span");
    serverInfo.textContent =
        `${server.name} | ${server.city} | Load: ${server.load}%`;

    const serverStatus = document.createElement("span");
    serverStatus.textContent = server.status;
    serverStatus.className = `status ${server.status}`;

    serverItem.appendChild(serverInfo);
    serverItem.appendChild(serverStatus);

    serverList.appendChild(serverItem);
}

// 3. Display server count
console.log("Total servers:", servers.length);
console.log("Servers down:", downCount);

document.getElementById("serverSummary").textContent =
    `Total Servers: ${servers.length} | Servers Down: ${downCount}`;


// 4. Create client profile as JSON string
const clientJson = `{
    "name": "Priya Traders",
    "plan": "Business",
    "domains": ["priyatraders.in", "priyatraders.com"],
    "contact": {
        "phone": "9876543210"
    }
}`;

// 5. Parse JSON
const client = JSON.parse(clientJson);

// 6. Log client information
console.log("Client Name:", client.name);
console.log("First Domain:", client.domains?.[0] || "Not set");
console.log("Contact Phone:", client.contact?.phone || "Not set");

// 7. Display client information on webpage
document.getElementById("clientName").textContent = client.name;
document.getElementById("clientPlan").textContent = client.plan;
document.getElementById("clientDomain").textContent =
    client.domains?.[0] || "Not set";
document.getElementById("clientPhone").textContent =
    client.contact?.phone || "Not set";
