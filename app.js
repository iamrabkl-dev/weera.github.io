// 1. IMPORT: นำเข้า Library เวอร์ชัน 12.6.0
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-analytics.js";
import { getFirestore, collection, getDocs, addDoc, deleteDoc, doc } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

// 2. CONFIG: การตั้งค่า Firebase ของคุณ
const firebaseConfig = {
    apiKey: "AIzaSyARXJT3ViY3Xk7Z9MmDZQZeFSzEoQBTewM",
    authDomain: "basic-firebase-web-18bec.firebaseapp.com",
    projectId: "basic-firebase-web-18bec",
    storageBucket: "basic-firebase-web-18bec.firebasestorage.app",
    messagingSenderId: "398962804936",
    appId: "1:398962804936:web:7a01bfc75fb38e43f87dfd",
    measurementId: "G-CGTLG9HQQ4"
};

// 3. INITIALIZE: เริ่มต้นระบบ
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

// อ้างอิง Element ใน HTML
const table = document.getElementById("table");
const form = document.getElementById("addForm");

// --- ส่วนที่ 1: ดึงข้อมูลและแสดงผล (Read) ---

async function getEmployees(db) {
    const empCol = collection(db, 'employees');
    const empSnapshot = await getDocs(empCol);
    return empSnapshot;
}

function showData(employee) {
    // สร้างแถวใหม่ในตาราง
    const row = table.insertRow(-1);
    const nameCol = row.insertCell(0);
    const ageCol = row.insertCell(1);
    const actionCol = row.insertCell(2);

    // ใส่ข้อมูล ชื่อ และ อายุ
    nameCol.innerHTML = employee.data().name;
    ageCol.innerHTML = employee.data().age;

    // สร้างปุ่มลบ
    let btn = document.createElement('button');
    btn.textContent = "ลบข้อมูล";
    btn.className = 'btn btn-danger btn-sm'; // เพิ่ม class btn-sm ให้ปุ่มดูสวยขึ้น
    btn.setAttribute('data-id', employee.id); // ฝัง ID ของเอกสารไว้ในปุ่ม
    
    actionCol.appendChild(btn);

    // --- ส่วนที่ 2: ฟังก์ชันลบข้อมูล (Delete) ---
    btn.addEventListener('click', (e) => {
        if(confirm("คุณต้องการลบข้อมูลนี้ใช่หรือไม่?")) {
            let id = e.target.getAttribute('data-id');
            
            // สั่งลบข้อมูลใน Firestore
            deleteDoc(doc(db, 'employees', id))
                .then(() => {
                    alert("ลบข้อมูลเรียบร้อย");
                    window.location.reload(); // <--- รีเฟรชหน้าจออัตโนมัติ
                })
                .catch((error) => {
                    console.error("Error removing document: ", error);
                    alert("เกิดข้อผิดพลาดในการลบ");
                });
        }
    });
}

// เรียกใช้ฟังก์ชันดึงข้อมูลทันทีเมื่อโหลดไฟล์
(async () => {
    const data = await getEmployees(db);
    data.forEach(employee => {
        showData(employee);
    });
})();

// --- ส่วนที่ 3: ฟังก์ชันบันทึกข้อมูล (Create) ---
form.addEventListener('submit', (e) => {
    e.preventDefault(); // ป้องกันการ Submit แบบปกติ (ไม่ให้หน้าเว็บโหลดใหม่ทันทีจนกว่าจะบันทึกเสร็จ)

    addDoc(collection(db, 'employees'), {
        name: form.name.value,
        age: form.age.value
    })
    .then(() => {
        // เมื่อบันทึกสำเร็จ
        form.reset(); // ล้างค่าในฟอร์ม
        alert("บันทึกข้อมูลเรียบร้อย");
        window.location.reload(); // <--- รีเฟรชหน้าจออัตโนมัติ
    })
    .catch((error) => {
        console.error("Error adding document: ", error);
        alert("เกิดข้อผิดพลาดในการบันทึก");
    });
});