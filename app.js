let incidents = [];

function addIncident() {

    let id =
        document.getElementById("incidentId").value;

    let title =
        document.getElementById("title").value;

    let severity =
        document.getElementById("severity").value;

    let status =
        document.getElementById("status").value;

    if(id === "" || title === ""){
        alert("Please fill all fields");
        return;
    }

    incidents.push({
        id,
        title,
        severity,
        status
    });

    displayIncidents();

    document.getElementById("incidentId").value="";
    document.getElementById("title").value="";
}

function displayIncidents(){

    let table =
        document.getElementById("incidentTable");

    table.innerHTML="";

    incidents.forEach((incident,index)=>{

        table.innerHTML += `
        <tr>
            <td>${incident.id}</td>
            <td>${incident.title}</td>
            <td>${incident.severity}</td>
            <td>${incident.status}</td>

            <td>

                <button class="update-btn"
                onclick="updateIncident(${index})">
                Update
                </button>

                <button class="delete-btn"
                onclick="deleteIncident(${index})">
                Delete
                </button>

            </td>
        </tr>
        `;
    });
}

function updateIncident(index){

    let newStatus =
        prompt("Enter New Status");

    if(newStatus){

        incidents[index].status =
            newStatus;

        displayIncidents();
    }
}

function deleteIncident(index){

    if(confirm("Delete this incident?")){

        incidents.splice(index,1);

        displayIncidents();
    }
}