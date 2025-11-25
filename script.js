// ----------------------
// ปุ่มสลับหน้า
// ----------------------
const container = document.getElementById('container');
const registerBtn = document.getElementById('register');
const loginBtn = document.getElementById('login');

registerBtn.addEventListener('click', () => {
    container.classList.add("active");
});

loginBtn.addEventListener('click', () => {
    container.classList.remove("active");
});


// ----------------------
// ตัวแปร element
// ----------------------
const signupUsername = document.getElementById("signup-username");
const signupPassword = document.getElementById("signup-password");
const loginUsernameSelect = document.getElementById("login-username");
const loginPassword = document.getElementById("login-password");
const userMenuToggle = document.getElementById("user-menu-toggle");
const userMenu = document.getElementById("user-menu");
const manageUsernameSelect = document.getElementById("manage-username");
const deleteUserBtn = document.getElementById("delete-user-btn");

window.onload = () => loadUsernames();


// ----------------------
// จัดการ users
// ----------------------
function getUsers() {
    const raw = JSON.parse(localStorage.getItem("users")) || [];
    return raw.map(u => {
        if (typeof u === "string") return { username: u, password: null };
        return u;
    });
}

function setUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
}

function saveUser(username, password) {
    let users = getUsers();

    if (users.some(u => u.username === username)) {
        Swal.fire({
            icon: 'error',
            title: 'มีผู้ใช้นี้อยู่แล้ว',
            text: 'กรุณาใช้ชื่อผู้ใช้อื่น',
            confirmButtonColor: '#e66108',
            position: 'center',
            heightAuto: false
        });
        return false;
    }

    users.push({ username, password });
    setUsers(users);
    return true;
}

// โหลด dropdown ทั้งหมด
function loadUsernames() {
    let users = getUsers();

    // login
    loginUsernameSelect.innerHTML = `<option value="">เลือกชื่อผู้ใช้</option>`;
    users.forEach(u => {
        const op = document.createElement("option");
        op.value = u.username;
        op.textContent = u.username;
        loginUsernameSelect.appendChild(op);
    });

    // เมนูจัดการผู้ใช้
    manageUsernameSelect.innerHTML = `<option value="">เลือกผู้ใช้</option>`;
    users.forEach(u => {
        const op = document.createElement("option");
        op.value = u.username;
        op.textContent = u.username;
        manageUsernameSelect.appendChild(op);
    });
}


// ----------------------
// สมัครสมาชิก
// ----------------------
document.getElementById("signup-form").addEventListener("submit", function (e) {
    e.preventDefault();

    let username = signupUsername.value.trim();
    let pass = signupPassword.value.trim();

    if (username === "" || !/^\d{13}$/.test(pass)) {
        Swal.fire({
            icon: 'warning',
            title: 'ข้อมูลไม่ครบ',
            text: 'กรุณากรอกรหัสผ่านเป็นตัวเลข 13 หลัก',
            confirmButtonColor: '#e66108',
            position: 'center',
            heightAuto: false
        });
        return;
    }

    if (!saveUser(username, pass)) return;

    loadUsernames();

    Swal.fire({
        icon: 'success',
        title: 'ลงทะเบียนสำเร็จ',
        text: `ยินดีต้อนรับคุณ ${username}`,
        confirmButtonColor: '#e66108',
        position: 'center',
        heightAuto: false
    });

    signupUsername.value = "";
    signupPassword.value = "";
    container.classList.remove("active");
});


// ----------------------
// เข้าสู่ระบบ
// ----------------------
document.getElementById("login-form").addEventListener("submit", function (e) {
    e.preventDefault();

    const username = loginUsernameSelect.value;
    const password = loginPassword.value.trim();

    if (!username) {
        Swal.fire({
            icon: 'warning',
            title: 'กรุณาเลือกผู้ใช้',
            confirmButtonColor: '#e66108',
            position: 'center',
            heightAuto: false
        });
        return;
    }

    if (!/^\d{13}$/.test(password)) {
        Swal.fire({
            icon: 'warning',
            title: 'รหัสผ่านไม่ถูกต้อง',
            text: 'ต้องเป็นตัวเลข 13 หลัก',
            confirmButtonColor: '#e66108',
            position: 'center',
            heightAuto: false
        });
        return;
    }

    const users = getUsers();
    const user = users.find(u => u.username === username);

    if (!user || user.password !== password) {
        Swal.fire({
            icon: 'error',
            title: 'เข้าสู่ระบบไม่สำเร็จ',
            text: 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง',
            confirmButtonColor: '#e66108',
            position: 'center',
            heightAuto: false
        });
        return;
    }

    Swal.fire({
        icon: 'success',
        title: 'เข้าสู่ระบบสำเร็จ',
        text: `ยินดีต้อนรับ ${username}`,
        confirmButtonColor: '#e66108',
        position: 'center',
        heightAuto: false
    });

    window.location.href = "restaurant.html";
});


// ----------------------
// ไอคอนเปิดเมนูจัดการผู้ใช้
// ----------------------
userMenuToggle.addEventListener("click", () => {
    userMenu.classList.toggle("show");
});

// ปิดเมนูเมื่อคลิกพื้นที่อื่น
document.addEventListener("click", (e) => {
    if (!userMenu.contains(e.target) &&
        e.target !== userMenuToggle &&
        !userMenuToggle.contains(e.target)) {
        userMenu.classList.remove("show");
    }
});


// ----------------------
// ลบผู้ใช้
// ----------------------
deleteUserBtn.addEventListener("click", function () {
    const selectedUser = manageUsernameSelect.value;

    if (!selectedUser) {
        Swal.fire({
            icon: 'warning',
            title: 'กรุณาเลือกผู้ใช้ที่จะลบ',
            confirmButtonColor: '#e66108',
            position: 'center',
            heightAuto: false
        });
        return;
    }

    Swal.fire({
        icon: 'warning',
        title: `ต้องการลบ "${selectedUser}" ?`,
        showCancelButton: true,
        confirmButtonText: 'ลบ',
        cancelButtonText: 'ยกเลิก',
        confirmButtonColor: '#c0392b',
        cancelButtonColor: '#888',
        position: 'center',
        heightAuto: false
    }).then(result => {

        if (!result.isConfirmed) return;

        let users = getUsers();
        users = users.filter(u => u.username !== selectedUser);
        setUsers(users);

        loadUsernames();
        userMenu.classList.remove("show");

        Swal.fire({
            icon: 'success',
            title: 'ลบผู้ใช้สำเร็จ',
            confirmButtonColor: '#e66108',
            position: 'center',
            heightAuto: false
        });
    });
});
