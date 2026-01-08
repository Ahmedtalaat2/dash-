// ============================================================
// الجزء (1): الإعدادات العامة والمتغيرات الرئيسية
// ============================================================
let customers = []; // مصفوفة تخزين البيانات محلياً
// 🔴 تأكد أن هذا الرابط هو الرابط الجديد اللي طلعلك من Apps Script
const scriptURL = 'https://script.google.com/macros/s/AKfycbwN-3dBnsWmbYLR8DorRJQeOpQCzg4IQDK82OIOE4T9fsMFDRkV46_TYH0PeQ6x-GdG/exec';

// تشغيل الوظائف الأساسية عند فتح الموقع
window.onload = function () {
    loadCustomersFromSheet(); // جلب البيانات من جوجل
    if (typeof initCharts === 'function') initCharts(); // تشغيل الرسوم البيانية
};

// ============================================================
// الجزء (2): الربط مع جوجل شيت (جلب البيانات)
// ============================================================

function loadCustomersFromSheet() {
    const mainBody = document.getElementById('customers-body');
    if (mainBody) mainBody.innerHTML = '<tr><td colspan="5" style="text-align:center;">جاري مزامنة البيانات...</td></tr>';

    fetch(scriptURL)
        .then(response => response.json())
        .then(data => {
            customers = []; // تفريغ المصفوفة

            if (Array.isArray(data)) {
                // تخطي الصف الأول (العناوين)
                customers = data.slice(1).map((row, index) => ({
                    id: index,
                    date: row[0], // التاريخ ناخده زي ما هو
                    name: row[1],
                    phone: row[2],
                    address: row[3] || 'لا يوجد عنوان',
                    notes: row[4] || ''
                }));
            }

            updateDashboardUI(); // تحديث الجدول
        })
        .catch(error => {
            console.error("خطأ المزامنة:", error);
            if (mainBody) mainBody.innerHTML = '<tr><td colspan="5" style="text-align:center; color:red;">تأكد من الاتصال بالإنترنت</td></tr>';
        });
}

// ============================================================
// الجزء (3): إدارة واجهة الجدول (الترتيب: الأحدث فوق - الترقيم: 1 من أسفل)
// ============================================================

// رسم وتحديث الجدول الرئيسي
function updateDashboardUI() {
    const mainBody = document.getElementById('customers-body');
    if (mainBody) {
        // بنقلب المصفوفة عشان الأحدث يظهر فوق
        mainBody.innerHTML = [...customers].reverse().map((c, i) => {

            // === [التعديل هنا] ===
            // الترقيم = العدد الكلي - الترتيب الحالي
            // ده هيخلي أول صف (الأحدث) ياخد أكبر رقم، وآخر صف تحت ياخد رقم 1
            let rowNumber = customers.length - i;

            let displayDate = c.date ? c.date : "بدون تاريخ";

            return `
                <tr>
                    <td>${rowNumber}</td> <td>${displayDate}</td>
                    <td>${c.name}</td>
                    <td dir="ltr" style="text-align:right">${c.phone}</td>
                    <td>${c.address}</td>
                </tr>`;
        }).join('');
    }
    const counter = document.getElementById('active-clients-dash');
    if (counter) counter.innerText = customers.length;
}


// ============================================================
// الجزء (4): ميزة البحث الفوري (الترتيب: الأحدث فوق - الترقيم: 1 من أسفل)
// ============================================================

function searchCustomers() {
    const searchField = document.getElementById('search-input');
    if (!searchField) return;

    const term = searchField.value.toLowerCase().trim();
    const mainBody = document.getElementById('customers-body');
    if (!mainBody) return;

    const filtered = customers.filter(c => {
        const nameMatch = c.name && c.name.toLowerCase().includes(term);
        const phoneMatch = c.phone && String(c.phone).includes(term);
        return nameMatch || phoneMatch;
    });

    if (filtered.length === 0) {
        mainBody.innerHTML = '<tr><td colspan="5" style="text-align:center;">لا توجد نتائج 🔍</td></tr>';
    } else {
        // بنعرض النتائج الجديدة الأول
        mainBody.innerHTML = [...filtered].reverse().map((c, i) => {

            // === [التعديل هنا] ===
            // الترقيم بناءً على عدد نتائج البحث
            let rowNumber = filtered.length - i;

            let displayDate = c.date ? c.date : "بدون تاريخ";

            return `
                <tr>
                    <td>${rowNumber}</td>
                    <td>${displayDate}</td>
                    <td>${c.name}</td>
                    <td dir="ltr" style="text-align:right">${c.phone}</td>
                    <td>${c.address}</td>
                </tr>`;
        }).join('');
    }
}

// ============================================================
// الجزء (5): الرسوم البيانية (Charts)
// ============================================================

function initCharts() {
    const chart1El = document.getElementById('ordersChart');
    if (chart1El) {
        new Chart(chart1El.getContext('2d'), {
            type: 'line',
            data: { labels: ['يناير', 'فبراير', 'مارس', 'أبريل'], datasets: [{ label: 'الطلبات', data: [15, 28, 22, 35], borderColor: '#d3bb60', tension: 0.3 }] },
            options: { plugins: { legend: { labels: { color: '#fff' } } } }
        });
    }

    const chart2El = document.getElementById('servicesChart');
    if (chart2El) {
        new Chart(chart2El.getContext('2d'), {
            type: 'doughnut',
            data: { labels: ['ستائر', 'سجاد', 'ورق جدران'], datasets: [{ data: [50, 30, 20], backgroundColor: ['#d3bb60', '#314e52', '#e7e6e1'] }] },
            options: { plugins: { legend: { labels: { color: '#fff' } } } }
        });
    }
}

// ============================================================
// الجزء (6): التنقل بين الصفحات
// ============================================================

function showSection(id, el) {
    document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    document.querySelectorAll('.side-nav a').forEach(a => a.classList.remove('active'));
    el.classList.add('active');
}

// ============================================================
// الجزء (7): دالة حفظ العميل من قسم "إدارة العملاء"
// ============================================================
function saveCustomerLocal() {
    // 1. تعريف الخانات (IDs الخاصة بقسم إدارة العملاء)
    const nameInput = document.getElementById('cust-name');
    const phoneInput = document.getElementById('cust-phone');
    const addrInput = document.getElementById('cust-address');
    const notesInput = document.getElementById('cust-notes');

    // 2. التأكد من وجود البيانات
    if (!nameInput || !phoneInput) return;

    if (!nameInput.value || !phoneInput.value) {
        alert("⚠️ يرجى إدخال اسم العميل ورقم الهاتف!");
        return;
    }

    // 3. تجهيز بيانات العميل
    const newClient = {
        name: nameInput.value,
        phone: phoneInput.value,
        address: addrInput.value || 'لا يوجد عنوان',
        notes: notesInput.value || '',
        date: new Date()
        // 🔴 ملحوظة: مبعتناش type: 'transaction' -> عشان يروح لورقة العملاء (الورقة الأولى)
    };

    // تغيير شكل الزرار عشان تعرف إنه شغال
    const btn = document.querySelector('button[onclick="saveCustomerLocal()"]');
    if (btn) {
        var originalText = btn.innerText;
        btn.innerText = "جاري الحفظ...";
        btn.disabled = true;
    }

    // 4. الإرسال لجوجل شيت
    if (typeof scriptURL !== 'undefined') {
        fetch(scriptURL, {
            method: 'POST',
            mode: 'no-cors',
            body: JSON.stringify(newClient)
        }).then(() => {
            alert("✅ تم إضافة العميل بنجاح للقائمة!");

            // إضافة العميل للشاشة فوراً (تحديث محلي)
            customers.push({
                ...newClient,
                id: Date.now(),
                date: new Date().toLocaleDateString('en-GB')
            });

            updateDashboardUI(); // تحديث الجدول (سيظهر العميل الجديد في الأعلى بسبب التعديل)

            // تنظيف الخانات
            nameInput.value = "";
            phoneInput.value = "";
            addrInput.value = "";
            notesInput.value = "";

            if (btn) {
                btn.innerText = originalText;
                btn.disabled = false;
            }

            // إعادة تحميل البيانات لضمان التزامن
            setTimeout(loadCustomersFromSheet, 1000);

        }).catch(error => {
            console.error("Error:", error);
            alert("❌ حدث خطأ في الاتصال");
            if (btn) {
                btn.innerText = originalText;
                btn.disabled = false;
            }
        });
    } else {
        alert("رابط السيرفر غير موجود!");
        if (btn) btn.disabled = false;
    }
}