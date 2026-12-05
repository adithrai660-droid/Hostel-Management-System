
const API = "/api/v1/hostel-students";

let students = [];
let selectedStudentId = null;

const studentModal = new bootstrap.Modal(
    document.getElementById("studentModal")
);

const deleteModal = new bootstrap.Modal(
    document.getElementById("deleteConfirmModal")
);

const successModal = new bootstrap.Modal(
    document.getElementById("successModal")
);


// Escape HTML text
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}


// Format money
function formatMoney(amount) {
    return "₹" + Number(amount || 0).toLocaleString("en-IN");
}


// Show success message in the center
function showSuccess(message, title = "Success!") {
    document.getElementById("successTitle").textContent = title;
    document.getElementById("successMessage").textContent = message;
    successModal.show();
}


// Load students
async function loadStudents() {
    try {
        const response = await fetch(API);

        if (!response.ok) {
            throw new Error("Unable to load student records.");
        }

        students = await response.json();

        displayStudents(students);
        updateDashboard(students);
        displayPendingList(students);

    } catch (error) {
        document.getElementById("studentTableBody").innerHTML = `
            <tr>
                <td colspan="8" class="text-center text-danger">
                    ${escapeHTML(error.message)}
                </td>
            </tr>
        `;
    }
}


// Display student details
function displayStudents(data) {
    const table = document.getElementById("studentTableBody");

    if (!data || data.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="8" class="text-center">
                    No student records found.
                </td>
            </tr>
        `;
        return;
    }

    table.innerHTML = data.map(student => `
        <tr>
            <td>${escapeHTML(student.studentId)}</td>
            <td>${escapeHTML(student.studentName)}</td>
            <td>${escapeHTML(student.roomNumber)}</td>
            <td>${escapeHTML(student.admissionDate)}</td>
            <td>${formatMoney(student.totalFees)}</td>
            <td>${formatMoney(student.feesPaid)}</td>
            <td class="${Number(student.pendingFees) > 0
                ? "pending-amount" : "paid-amount"}">
                ${formatMoney(student.pendingFees)}
            </td>
            <td>
                <button class="btn btn-warning btn-sm action-btn"
                    onclick="editStudent(${Number(student.studentId)})">
                    Edit
                </button>

                <button class="btn btn-danger btn-sm action-btn"
                    onclick="showDeleteConfirmation(${Number(student.studentId)})">
                    Delete
                </button>
            </td>
        </tr>
    `).join("");
}


// Dashboard calculations
function updateDashboard(data) {
    document.getElementById("totalStudents").textContent = data.length;

    const uniqueRooms = new Set(
        data.map(student => student.roomNumber)
    );

    document.getElementById("totalRooms").textContent = uniqueRooms.size;

    const pendingTotal = data.reduce(
        (sum, student) => sum + Number(student.pendingFees || 0),
        0
    );

    document.getElementById("totalPendingFees").textContent =
        formatMoney(pendingTotal);
}


// Display pending fee students
function displayPendingList(data) {
    const table = document.getElementById("pendingTableBody");

    const pendingStudents = data.filter(
        student => Number(student.pendingFees) > 0
    );

    if (pendingStudents.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="3" class="text-center">
                    No pending fees.
                </td>
            </tr>
        `;
        return;
    }

    table.innerHTML = pendingStudents.map(student => `
        <tr>
            <td>${escapeHTML(student.studentName)}</td>
            <td>${escapeHTML(student.roomNumber)}</td>
            <td class="pending-amount">
                ${formatMoney(student.pendingFees)}
            </td>
        </tr>
    `).join("");
}


// Open Add Student modal
function openAddModal() {
    document.getElementById("studentForm").reset();
    document.getElementById("studentId").value = "";
    document.getElementById("studentModalTitle").textContent =
        "Add Student";
    document.getElementById("pendingFees").value = "";

    studentModal.show();
}


// Calculate pending fees automatically
function calculatePendingFees() {
    const total = Number(
        document.getElementById("totalFees").value
    );

    const paid = Number(
        document.getElementById("feesPaid").value
    );

    const pending = total - paid;

    document.getElementById("pendingFees").value =
        Number.isFinite(pending) ? Math.max(0, pending) : 0;
}

document.getElementById("totalFees").addEventListener(
    "input", calculatePendingFees
);

document.getElementById("feesPaid").addEventListener(
    "input", calculatePendingFees
);


// Add or update student
document.getElementById("studentForm").addEventListener(
    "submit", async function(event) {

        event.preventDefault();

        const id = document.getElementById("studentId").value;

        const totalFees = Number(
            document.getElementById("totalFees").value
        );

        const feesPaid = Number(
            document.getElementById("feesPaid").value
        );

        if (totalFees < 0 || feesPaid < 0) {
            alert("Fees cannot be negative.");
            return;
        }

        if (feesPaid > totalFees) {
            alert("Fees paid cannot be greater than total fees.");
            return;
        }

        const student = {
            studentName: document.getElementById("studentName").value.trim(),
            roomNumber: document.getElementById("studentRoom").value.trim(),
            admissionDate: document.getElementById("admissionDate").value,
            totalFees: totalFees,
            feesPaid: feesPaid
        };

        if (!student.studentName || !student.roomNumber ||
            !student.admissionDate) {
            alert("Please fill in all required fields.");
            return;
        }

        try {
            const response = await fetch(
                id ? `${API}/${id}` : API,
                {
                    method: id ? "PUT" : "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(student)
                }
            );

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(errorText || "Unable to save student.");
            }

            studentModal.hide();

            await loadStudents();

            showSuccess(
                id
                    ? "Student details updated successfully."
                    : "Student added successfully.",
                id ? "Updated Successfully!" : "Created Successfully!"
            );

        } catch (error) {
            alert(error.message);
        }
    }
);


// Edit student
function editStudent(id) {
    const student = students.find(
        item => Number(item.studentId) === Number(id)
    );

    if (!student) {
        alert("Student record not found.");
        return;
    }

    document.getElementById("studentId").value = student.studentId;
    document.getElementById("studentName").value = student.studentName;
    document.getElementById("studentRoom").value = student.roomNumber;
    document.getElementById("admissionDate").value =
        student.admissionDate;
    document.getElementById("totalFees").value = student.totalFees;
    document.getElementById("feesPaid").value = student.feesPaid;

    calculatePendingFees();

    document.getElementById("studentModalTitle").textContent =
        "Update Student";

    studentModal.show();
}


// Show delete confirmation
function showDeleteConfirmation(id) {
    selectedStudentId = id;
    deleteModal.show();
}


// Delete student
async function deleteStudent() {
    if (selectedStudentId === null) {
        return;
    }

    try {
        const response = await fetch(
            `${API}/${selectedStudentId}`,
            {
                method: "DELETE"
            }
        );

        if (!response.ok) {
            throw new Error("Unable to delete student.");
        }

        deleteModal.hide();
        selectedStudentId = null;

        await loadStudents();

        showSuccess(
            "Student record deleted successfully.",
            "Deleted Successfully!"
        );

    } catch (error) {
        alert(error.message);
    }
}


// Search students
function searchStudents() {
    const searchValue = document.getElementById("searchInput")
        .value.toLowerCase().trim();

    const filteredStudents = students.filter(student =>
        String(student.studentName || "")
            .toLowerCase().includes(searchValue) ||
        String(student.roomNumber || "")
            .toLowerCase().includes(searchValue)
    );

    displayStudents(filteredStudents);
}


// Display report results
function displayReport(data, title) {
    document.getElementById("reportTitle").textContent = title;

    const table = document.getElementById("reportTableBody");

    if (!Array.isArray(data) || data.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="7" class="text-center">
                    No records found.
                </td>
            </tr>
        `;
        return;
    }

    table.innerHTML = data.map(student => `
        <tr>
            <td>${escapeHTML(student.studentId)}</td>
            <td>${escapeHTML(student.studentName)}</td>
            <td>${escapeHTML(student.roomNumber)}</td>
            <td>${escapeHTML(student.admissionDate)}</td>
            <td>${formatMoney(student.totalFees)}</td>
            <td>${formatMoney(student.feesPaid)}</td>
            <td class="${Number(student.pendingFees) > 0
                ? "pending-amount" : "paid-amount"}">
                ${formatMoney(student.pendingFees)}
            </td>
        </tr>
    `).join("");
}


// Pending fees report
async function pendingReport() {
    try {
        const response = await fetch(`${API}/reports/pending-fees`);

        if (!response.ok) {
            throw new Error("Unable to load pending fees report.");
        }

        const data = await response.json();

        displayReport(data, "Pending Fees Report");

    } catch (error) {
        document.getElementById("reportTitle").textContent =
            "Pending Fees Report";

        document.getElementById("reportTableBody").innerHTML = `
            <tr>
                <td colspan="7" class="text-center text-danger">
                    ${escapeHTML(error.message)}
                </td>
            </tr>
        `;
    }
}


// Room occupants report
async function roomReport() {
    const roomNo = document.getElementById("roomNumber")
        .value.trim();

    const error = document.getElementById("roomError");

    error.textContent = "";

    if (!roomNo) {
        error.textContent = "Please enter room number";

        document.getElementById("roomNumber").focus();

        return;
    }

    try {
        const response = await fetch(
            `${API}/reports/room?roomNo=${encodeURIComponent(roomNo)}`
        );

        if (!response.ok) {
            throw new Error("Unable to load room report.");
        }

        const data = await response.json();

        displayReport(data, `Room Report - ${roomNo}`);

    } catch (err) {
        error.textContent = err.message;
    }
}


// Admission report
async function admissionReport() {
    const start = document.getElementById("startDate").value;
    const end = document.getElementById("endDate").value;

    const startError = document.getElementById("startDateError");
    const endError = document.getElementById("endDateError");
    const rangeError = document.getElementById("dateRangeError");

    // Clear old messages
    startError.textContent = "";
    endError.textContent = "";
    rangeError.textContent = "";

    let hasError = false;

    // Check start date
    if (!start) {
        startError.textContent = "Please select start date";
        hasError = true;
    }

    // Check end date
    if (!end) {
        endError.textContent = "Please select end date";
        hasError = true;
    }

    if (hasError) {
        return;
    }

    // Check date range
    if (start > end) {
        rangeError.textContent =
            "Start date cannot be after end date";
        return;
    }

    try {
        const response = await fetch(
            `${API}/reports/admissions?start=${encodeURIComponent(start)}&end=${encodeURIComponent(end)}`
        );

        if (!response.ok) {
            throw new Error("Unable to load admission report.");
        }

        const data = await response.json();

        displayReport(data, "Admission Report");

    } catch (error) {
        rangeError.textContent = error.message;
    }
}


// Clear room error when user starts typing
document.getElementById("roomNumber").addEventListener(
    "input", function() {
        document.getElementById("roomError").textContent = "";
    }
);


// Clear admission errors when dates change
document.getElementById("startDate").addEventListener(
    "change", function() {
        document.getElementById("startDateError").textContent = "";
        document.getElementById("dateRangeError").textContent = "";
    }
);

document.getElementById("endDate").addEventListener(
    "change", function() {
        document.getElementById("endDateError").textContent = "";
        document.getElementById("dateRangeError").textContent = "";
    }
);


// Load records when page opens
document.addEventListener("DOMContentLoaded", loadStudents);
