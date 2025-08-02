let patients = [];
let idCounter = 1;
let selectedId = null;
let editMode = false;

// ✅ Add or Update Patient
function addOrUpdatePatient() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const contact = document.getElementById("contact").value;
    const weight = document.getElementById("weight").value;
    const disease = document.getElementById("disease").value;
    const medicine = document.getElementById("medicine").value;
    const discount = parseFloat(document.getElementById("discount").value) || 0;
    const received = parseFloat(document.getElementById("received").value) || 0;
    const gender = document.querySelector('input[name="gender"]:checked').value;

    if (!name) {
        alert("⚠ Please enter patient's name");
        return;
    }

    if (editMode && selectedId) {
        // ✅ Update mode
        const patient = patients.find(p => p.id === selectedId);
        if (patient) {
            patient.name = name;
            patient.email = email;
            patient.contact = contact;
            patient.weight = weight;
            patient.disease = disease;
            patient.medicine = medicine;
            patient.discount = discount;
            patient.received = received;
            patient.gender = gender;
        }

        alert("✅ Patient updated successfully!");
        editMode = false;
        selectedId = null;
    } else {
        // ✅ Add new patient
        const date = new Date().toISOString().split('T')[0];
        const patient = { 
            id: idCounter++, 
            name, email, contact, gender, weight, disease, medicine, discount, received, date 
        };
        patients.push(patient);
        alert("✅ Patient added successfully!");
    }

    updateTable();
    clearFields();
}

// ✅ Clear Fields
function clearFields() {
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("contact").value = "";
    document.getElementById("weight").value = "";
    document.getElementById("disease").value = "";
    document.getElementById("medicine").value = "";
    document.getElementById("discount").value = "";
    document.getElementById("received").value = "";
    document.querySelector('input[name="gender"][value="Male"]').checked = true;

    editMode = false;
    selectedId = null;
}

// ✅ Update Table
function updateTable() {
    const tableBody = document.querySelector("#patientTable tbody");
    tableBody.innerHTML = "";

    patients.forEach(patient => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${patient.id}</td>
            <td>${patient.name}</td>
            <td>${patient.email}</td>
            <td>${patient.contact}</td>
            <td>${patient.gender}</td>
            <td>${patient.weight}</td>
            <td>${patient.disease}</td>
            <td>${patient.medicine}</td>
            <td>Rs. ${patient.discount}</td>
            <td>Rs. ${patient.received}</td>
            <td>${patient.date}</td>
            <td>
                <button class="edit-btn" onclick="editPatient(${patient.id})">Edit</button>
                <button class="action-btn" onclick="deletePatient(${patient.id})">Delete</button>
            </td>
        `;

        // ✅ select row on click
        row.addEventListener("click", () => {
            document.querySelectorAll("#patientTable tr").forEach(r => r.classList.remove("selected"));
            row.classList.add("selected");
            selectedId = patient.id;
        });

        tableBody.appendChild(row);
    });
}

// ✅ Delete Patient
function deletePatient(id) {
    patients = patients.filter(p => p.id !== id);
    if (selectedId === id) selectedId = null;
    updateTable();
    alert("🗑 Patient deleted!");
}

// ✅ Edit Patient
function editPatient(id) {
    const patient = patients.find(p => p.id === id);
    if (!patient) return;

    document.getElementById("name").value = patient.name;
    document.getElementById("email").value = patient.email;
    document.getElementById("contact").value = patient.contact;
    document.getElementById("weight").value = patient.weight;
    document.getElementById("disease").value = patient.disease;
    document.getElementById("medicine").value = patient.medicine;
    document.getElementById("discount").value = patient.discount;
    document.getElementById("received").value = patient.received;
    document.querySelector(`input[name="gender"][value="${patient.gender}"]`).checked = true;

    editMode = true;
    selectedId = id;
}

// ✅ Show Total Fees in Popup Window
function showTotalFees() {
    const today = new Date().toISOString().split('T')[0];

    let totalReceived = 0;
    let totalDiscount = 0;

    patients
        .filter(p => p.date === today)
        .forEach(p => {
            totalReceived += p.received;
            totalDiscount += p.discount;
        });

    const grandTotal = totalReceived + totalDiscount;

    // ✅ Open new popup window
    const popup = window.open("", "", "width=400,height=350");
    popup.document.write(`
        <h2>Shaheen International Hospital</h2>
        <hr>
        <h3>📊 Today’s Summary</h3>
        <p><b>Date:</b> ${today}</p>
        <p><b>Total Discount:</b> Rs. ${totalDiscount}</p>
        <p><b>Total Received:</b> Rs. ${totalReceived}</p>
        <hr>
        <h3>💰 Grand Total: Rs. ${grandTotal}</h3>
    `);
    popup.document.close();
}

// ✅ Print Selected Patient
function printSelected() {
    if (!selectedId) {
        alert("⚠ Please select a patient to print");
        return;
    }
    const patient = patients.find(p => p.id === selectedId);
    if (!patient) return;

    const receipt = `
        <h2>Shaheen International Hospital</h2>
        <hr>
        <p><b>Patient Name:</b> ${patient.name}</p>
        <p><b>Email:</b> ${patient.email}</p>
        <p><b>Contact:</b> ${patient.contact}</p>
        <p><b>Gender:</b> ${patient.gender}</p>
        <p><b>Weight:</b> ${patient.weight} kg</p>
        <p><b>Disease:</b> ${patient.disease}</p>
        <p><b>Medicine:</b> ${patient.medicine}</p>
        <p><b>Discount:</b> Rs. ${patient.discount}</p>
        <p><b>Received:</b> Rs. ${patient.received}</p>
        <p><b>Date:</b> ${patient.date}</p>
        <hr>
        <p>Thank you for visiting Shaheen International Hospital.</p>
    `;

    const printWindow = window.open("", "", "width=500,height=600");
    printWindow.document.write(receipt);
    printWindow.document.close();
    printWindow.print();
}
