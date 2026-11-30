
/* ==========================================
   HOSTEL MANAGEMENT SYSTEM
   STUDENT CRUD, FEES AND REPORTS
========================================== */

const API = "/api/v1/hostel-students";

let students = [];
let studentIdToDelete = null;

/* CURRENCY FORMAT */
function money(value) {
    return "₹" + Number(value || 0).toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

/* ESCAPE HTML */
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}

/* SUCCESS POPUP IN CENTRE */
function showSuccess(message, title = "Success!") {

    document.getElementById("successTitle").textContent = title;

    document.getElementById("successMessage").textContent = message;

    const modalElement = document.getElementById("successModal");

    bootstrap.Modal.getOrCreateInstance(modalElement).show();
}

/* LOAD STUDENTS */
async function loadStudents() {

    const table = document.getElementById("studentTable");

    try {

        const response = await fetch(API);

        if (!response.ok) {
            throw new Error("Unable to load student records.");
        }

        students = await response.json();

        displayStudents(students);

        updateDashboard();

        displayPendingList();

    } catch (error) {

        table.innerHTML = `
            <tr>
                <td colspan="8" class="text-center text-danger">
                    ${escapeHTML(error.message)}
                </td>
            </tr>
        `;
    }
}

/* DISPLAY STUDENTS */
function displayStudents(data) {

    const table = document.getElementById("studentTable");

    if (!data.length) {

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

            <td>${student.studentId}</td>

            <td>${escapeHTML(student.studentName)}</td>

            <td>${escapeHTML(student.roomNumber)}</td>

            <td>${escapeHTML(student.admissionDate)}</td>

            <td>${money(student.totalFees)}</td>

            <td>${money(student.feesPaid)}</td>

            <td class="pending-amount">
                ${money(student.pendingFees)}
            </td>

            <td>

                <button class="btn btn-sm btn-primary"
                    onclick="editStudent(${student.studentId})">
                    Edit
                </button>

                <button class="btn btn-sm btn-danger"
                    onclick="showDeleteConfirmation(${student.studentId})">
                    Delete
                </button>

            </td>

        </tr>
    `).join("");
}

/* UPDATE DASHBOARD */
function updateDashboard() {

    const totalStudents = students.length;

    const totalCollected = students.reduce(
        (sum, student) =>
            sum + Number(student.feesPaid || 0), 0
    );

    const totalPending = students.reduce(
        (sum, student) =>
            sum + Number(student.pendingFees || 0), 0
    );

    document.getElementById("totalStudents").textContent =
        totalStudents;

    document.getElementById("totalCollected").textContent =
        money(totalCollected);

    document.getElementById("totalPending").textContent =
        money(totalPending);
}

/* PENDING FEES LIST */
function displayPendingList() {

    const pendingStudents = students.filter(
        student => Number(student.pendingFees) > 0
    );

    const container = document.getElementById("pendingList");

    if (!pendingStudents.length) {

        container.innerHTML = `
            <div class="alert alert-success">
                No pending fee students found!
            </div>
        `;

        return;
    }

    container.innerHTML = pendingStudents.map(student => `
        <div class="pending-item d-flex justify-content-between
                    align-items-center flex-wrap">

            <div>
                <strong>
                    ${escapeHTML(student.studentName)}
                </strong>

                <div>
                    Room: ${escapeHTML(student.roomNumber)}
                </div>
            </div>

            <div class="pending-amount">
                Pending: ${money(student.pendingFees)}
            </div>

        </div>
    `).join("");
}

/* OPEN ADD STUDENT MODAL */
function openAddModal() {

    document.getElementById("studentForm").reset();

    document.getElementById("studentId").value = "";

    document.getElementById("studentModalTitle").textContent =
        "Add Student";

    document.getElementById("pendingFees").value = "";

    bootstrap.Modal.getOrCreateInstance(
        document.getElementById("studentModal")
    ).show();
}

/* CALCULATE PENDING FEES */
function calculatePendingFees() {

    const total = Number(
        document.getElementById("totalFees").value || 0
    );

    const paid = Number(
        document.getElementById("feesPaid").value || 0
    );

    document.getElementById("pendingFees").value =
        (total - paid).toFixed(2);
}

document.getElementById("totalFees").addEventListener(
    "input", calculatePendingFees
);

document.getElementById("feesPaid").addEventListener(
    "input", calculatePendingFees
);

/* ADD OR UPDATE STUDENT */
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

        if (
            !Number.isFinite(totalFees) ||
            !Number.isFinite(feesPaid) ||
            totalFees < 0 ||
            feesPaid < 0 ||
            feesPaid > totalFees
        ) {

            alert("Enter valid fees. Paid fees cannot exceed total fees.");

            return;
        }

        const student = {

            studentName:
                document.getElementById("studentName").value.trim(),

            roomNumber:
                document.getElementById("roomNumber").value.trim(),

            admissionDate:
                document.getElementById("admissionDate").value,

            totalFees: totalFees,

            feesPaid: feesPaid
        };

        if (
            !student.studentName ||
            !student.roomNumber ||
            !student.admissionDate
        ) {

            alert("Please fill all required fields.");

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

                const message = await response.text();

                throw new Error(message || "Unable to save student.");
            }

            bootstrap.Modal.getInstance(
                document.getElementById("studentModal")
            ).hide();

            await loadStudents();

            if (id) {

                showSuccess(
                    "Student updated successfully!",
                    "Updated!"
                );

            } else {

                showSuccess(
                    "Student added successfully!",
                    "Created!"
                );
            }

        } catch (error) {

            alert(error.message);
        }
    }
);

/* EDIT STUDENT */
function editStudent(id) {

    const student = students.find(
        item => Number(item.studentId) === Number(id)
    );

    if (!student) {

        alert("Student not found.");

        return;
    }

    document.getElementById("studentId").value =
        student.studentId;

    document.getElementById("studentName").value =
        student.studentName;

    document.getElementById("roomNumber").value =
        student.roomNumber;

    document.getElementById("admissionDate").value =
        student.admissionDate;

    document.getElementById("totalFees").value =
        student.totalFees;

    document.getElementById("feesPaid").value =
        student.feesPaid;

    calculatePendingFees();

    document.getElementById("studentModalTitle").textContent =
        "Update Student";

    bootstrap.Modal.getOrCreateInstance(
        document.getElementById("studentModal")
    ).show();
}

/* SHOW DELETE CONFIRMATION */
function showDeleteConfirmation(id) {

    studentIdToDelete = id;

    bootstrap.Modal.getOrCreateInstance(
        document.getElementById("deleteConfirmModal")
    ).show();
}

/* CONFIRM DELETE */
document.getElementById("confirmDeleteBtn").addEventListener(
    "click", async function() {

        if (studentIdToDelete === null) {
            return;
        }

        const button = this;

        button.disabled = true;

        try {

            const response = await fetch(
                `${API}/${studentIdToDelete}`,
                {
                    method: "DELETE"
                }
            );

            if (!response.ok) {
                throw new Error("Unable to delete student.");
            }

            bootstrap.Modal.getInstance(
                document.getElementById("deleteConfirmModal")
            ).hide();

            studentIdToDelete = null;

            await loadStudents();

            showSuccess(
                "Student deleted successfully!",
                "Deleted!"
            );

        } catch (error) {

            alert(error.message);

        } finally {

            button.disabled = false;
        }
    }
);

/* SEARCH STUDENTS */
function searchStudents() {

    const query = document.getElementById("searchInput")
        .value.toLowerCase().trim();

    const filtered = students.filter(student =>

        String(student.studentName || "")
            .toLowerCase().includes(query) ||

        String(student.roomNumber || "")
            .toLowerCase().includes(query)
    );

    displayStudents(filtered);
}

/* DISPLAY REPORT TABLE */
function displayReport(data) {

    const container = document.getElementById("reportResult");

    if (!Array.isArray(data) || data.length === 0) {

        container.innerHTML = `
            <div class="alert alert-info">
                No records found.
            </div>
        `;

        return;
    }

    container.innerHTML = `
        <h5 class="mb-3">Report Results</h5>

        <div class="table-responsive">

            <table class="table table-bordered">

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Student Name</th>
                        <th>Room</th>
                        <th>Admission Date</th>
                        <th>Total Fees</th>
                        <th>Fees Paid</th>
                        <th>Pending Fees</th>
                    </tr>
                </thead>

                <tbody>

                    ${data.map(student => `
                        <tr>

                            <td>${student.studentId}</td>

                            <td>${escapeHTML(student.studentName)}</td>

                            <td>${escapeHTML(student.roomNumber)}</td>

                            <td>${escapeHTML(student.admissionDate)}</td>

                            <td>${money(student.totalFees)}</td>

                            <td>${money(student.feesPaid)}</td>

                            <td class="pending-amount">
                                ${money(student.pendingFees)}
                            </td>

                        </tr>
                    `).join("")}

                </tbody>

            </table>

        </div>
    `;
}

/* PENDING FEE REPORT */
async function pendingReport() {

    try {

        const response = await fetch(
            `${API}/reports/pending-fees`
        );

        if (!response.ok) {
            throw new Error("Could not load pending fee report.");
        }

        const data = await response.json();

        displayReport(data);

        if (data.length > 0) {
            showSuccess(
                "Pending fee report generated successfully!",
                "Report Ready!"
            );
        }

    } catch (error) {

        alert(error.message);
    }
}

/* ROOM REPORT */
async function roomReport() {

    const room = document.getElementById("reportRoom")
        .value.trim();

    if (!room) {

        alert("Enter a room number.");

        return;
    }

    try {

        const response = await fetch(
            `${API}/reports/room?roomNo=${encodeURIComponent(room)}`
        );

        if (!response.ok) {
            throw new Error("Could not load room report.");
        }

        const data = await response.json();

        displayReport(data);

        showSuccess(
            "Room report generated successfully!",
            "Report Ready!"
        );

    } catch (error) {

        alert(error.message);
    }
}

/* ADMISSION REPORT */
async function admissionReport() {

    const start = document.getElementById("startDate").value;

    const end = document.getElementById("endDate").value;

    if (!start || !end || start > end) {

        alert("Enter a valid start date and end date.");

        return;
    }

    try {

        const response = await fetch(
            `${API}/reports/admissions?start=${encodeURIComponent(start)}&end=${encodeURIComponent(end)}`
        );

        if (!response.ok) {
            throw new Error("Could not load admission report.");
        }

        const data = await response.json();

        displayReport(data);

        showSuccess(
            "Admission report generated successfully!",
            "Report Ready!"
        );

    } catch (error) {

        alert(error.message);
    }
}

/* START APPLICATION */
document.addEventListener("DOMContentLoaded", function() {
    loadStudents();
});
