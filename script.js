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
// ============================================================
// الجزء (7): دالة حفظ العميل الجديدة (الذكية)
// ============================================================
// ============================================================
// الجزء (7): دالة حفظ العميل الجديدة (الذكية)
// ============================================================

function saveCustomerLocal() {
    const nameInput = document.getElementById('cust-name');
    const phoneInput = document.getElementById('cust-phone');
    const addrInput = document.getElementById('cust-address');
    const notesInput = document.getElementById('cust-notes');
    const saveBtn = document.getElementById('btn-save-cust');

    // 1. تأكيد البيانات
    if (!nameInput.value.trim()) {
        alert("⚠️ يرجى كتابة اسم العميل!");
        return;
    }

    // 2. منطق العنوان الذكي
    let finalAddr = addrInput.value.trim();
    if (finalAddr === "") {
        finalAddr = "استلام من المعرض";
    }

    // 3. تغيير نص الزرار
    const originalText = saveBtn.innerText;
    saveBtn.innerText = "جاري الحفظ...";
    saveBtn.disabled = true;

    // 4. تجهيز العميل (التعديل هنا 👇)
    const newClient = {
        name: nameInput.value.trim(),

        // 🔴 ضفنا ( ' ) قبل الرقم عشان الصفر مايتحذفش في جوجل شيت
        phone: "'" + phoneInput.value,

        address: finalAddr,
        notes: notesInput.value.trim() || '',
        date: new Date()
    };

    // 5. الإرسال لجوجل شيت
    if (typeof scriptURL !== 'undefined') {
        fetch(scriptURL, {
            method: 'POST',
            mode: 'no-cors',
            body: JSON.stringify(newClient)
        }).then(() => {
            alert("✅ تم إضافة العميل بنجاح!");

            // أ: تحديث الجدول محلياً
            customers.push({
                ...newClient,
                // بنشيل العلامة واحنا بنعرض عشان شكلك المحلي يبقى نضيف
                phone: newClient.phone.replace("'", ""),
                id: Date.now(),
                date: new Date().toLocaleDateString('en-GB')
            });
            updateDashboardUI();

            // ب: تنظيف الخانات
            nameInput.value = "";
            phoneInput.value = "";
            addrInput.value = "";
            notesInput.value = "";

            // ج: إعادة تعيين الحالة
            const feedback = document.getElementById('phone-feedback');
            if (feedback) feedback.innerText = "";
            phoneInput.classList.remove('valid', 'invalid', 'warning');

            saveBtn.innerText = originalText;
            saveBtn.disabled = true;

            // د: مزامنة احتياطية
            setTimeout(loadCustomersFromSheet, 1000);

        }).catch(error => {
            console.error("Error:", error);
            alert("❌ حدث خطأ في الاتصال");
            saveBtn.innerText = originalText;
            saveBtn.disabled = false;
        });
    } else {
        alert("رابط السيرفر غير موجود!");
        saveBtn.innerText = originalText;
        saveBtn.disabled = false;
    }
}

// ============================================================
// كود "المراقب الذكي" (يوضع في نهاية الملف)
// يتحكم في ألوان خانة الهاتف وقفل الزرار
// ============================================================

document.addEventListener('DOMContentLoaded', function () {
    const phoneInput = document.getElementById('cust-phone');
    const feedback = document.getElementById('phone-feedback');
    const saveBtn = document.getElementById('btn-save-cust');

    // التأكد من وجود العناصر قبل التشغيل
    if (phoneInput && saveBtn && feedback) {

        // 1. قفل الزرار في البداية
        saveBtn.disabled = true;

        // 2. مراقبة الكتابة
        phoneInput.addEventListener('input', function () {
            // مسح الحروف والإبقاء على الأرقام فقط
            this.value = this.value.replace(/[^0-9]/g, '');
            const val = this.value;

            // تحديد النوع (موبايل أم أرضي)
            let requiredLength = 0;
            let typeText = "";

            if (val.startsWith('05')) {
                requiredLength = 10;
                typeText = "موبايل";
            } else if (val.startsWith('04')) {
                requiredLength = 9;
                typeText = "أرضي";
            }

            // لو مسح الكلام كله -> ارجع للوضع الصامت
            if (val.length === 0) {
                resetValidationState();
                return;
            }

            // تطبيق القواعد
            if (requiredLength === 0) {
                // البداية غلط
                setValidationStatus("error", "❌ يجب أن يبدأ بـ 05 أو 04");
            } else if (val.length < requiredLength) {
                // الطول ناقص
                const remaining = requiredLength - val.length;
                setValidationStatus("warning", `⚠️ ${typeText}: باقي ${remaining} أرقام`);
            } else if (val.length > requiredLength) {
                // الطول زايد (للأرضي خصوصاً)
                setValidationStatus("error", `❌ رقم الـ${typeText} ${requiredLength} أرقام فقط`);
            } else {
                // الرقم سليم 100%
                setValidationStatus("success", `✅ رقم ${typeText} صحيح`);
            }
        });
    }

    // --- دوال مساعدة داخلية للتلوين ---

    function setValidationStatus(status, msg) {
        feedback.innerText = msg;
        phoneInput.classList.remove('valid', 'invalid', 'warning');

        if (status === "success") {
            feedback.style.color = '#2ecc71';      // أخضر
            phoneInput.classList.add('valid');
            saveBtn.disabled = false;              // ✅ افتح الزرار
        } else if (status === "warning") {
            feedback.style.color = '#f39c12';      // برتقالي
            phoneInput.classList.add('warning');
            saveBtn.disabled = true;               // 🔒 اقفل الزرار
        } else {
            feedback.style.color = '#e74c3c';      // أحمر
            phoneInput.classList.add('invalid');
            saveBtn.disabled = true;               // 🔒 اقفل الزرار
        }
    }

    function resetValidationState() {
        feedback.innerText = "";
        phoneInput.classList.remove('valid', 'invalid', 'warning');
        saveBtn.disabled = true;
    }
});