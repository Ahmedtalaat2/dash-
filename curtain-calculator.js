// ==========================================
// حاسبة الستائر الاحترافية - الفارس للديكور
// كود الجافا سكريبت الكامل
// ==========================================

let curtainCounter = 1;

// 1. وظيفة إضافة ستارة جديدة
function addCurtain() {
    curtainCounter++;
    const wrapper = document.getElementById('curtains-wrapper');
    const newCurtain = `
        <div class="curtain-card" data-curtain-id="${curtainCounter}">
            <div style="display:flex; justify-content:space-between; align-items:center;">
                <h3>ستارة رقم ${curtainCounter}</h3>
                <button class="danger-btn" onclick="this.closest('.curtain-card').remove()">حذف الستارة ×</button>
            </div>
            <div class="inputs-grid">
                <input type="number" class="c-width" required placeholder="عرض الستارة (سم) *">
                <input type="number" class="c-height" required placeholder="ارتفاع الستارة (سم) *">
                <input type="number" class="c-sewing-price" required placeholder="سعر متر الخياطة *">
            </div>
            <div class="inputs-grid">
                <input type="number" class="c-tassel-price" placeholder="سعر متر الطربوش">
                <input type="number" class="c-side-hold" placeholder="سعر المسكة الجانبية">
                <input type="number" class="c-hook" placeholder="سعر المربط">
            </div>
            <hr>
            <div class="layers-wrapper">
                <div class="layer-card" data-layer-id="1">
                    <h4>طبقة 1</h4>
                    <div class="inputs-grid">
                        <input type="text" class="l-name" required placeholder="اسم الطبقة *">
                        <input type="number" class="l-fab-width" required placeholder="عرض القماش (سم) *">
                        <input type="number" class="l-fab-price" required placeholder="سعر متر القماش *">
                        <input type="number" class="l-gather" required placeholder="الكرمشة *">
                    </div>
                    <div class="inputs-grid">
                        <select class="l-rail-type" required>
                            <option value="">نوع الريل *</option>
                            <option>ريل عادي</option><option>ريل ويفي</option><option>ريل امريكي</option>
                            <option>ريل روماني</option><option>ريل استيل</option><option>ريل خشب</option>
                        </select>
                        <input type="number" class="l-rail-price" required placeholder="سعر متر الريل *">
                    </div>
                    <div class="layer-actions">
                        <button class="secondary-btn" onclick="addLayer('${curtainCounter}')">إضافة طبقة</button>
                        <button class="danger-btn" onclick="removeLayer(this)">حذف الطبقة</button>
                    </div>
                </div>
            </div>
        </div>`;
    wrapper.insertAdjacentHTML('beforeend', newCurtain);
}

// 2. وظيفة إضافة طبقة داخل ستارة محددة
function addLayer(curtainId) {
    const curtainCard = document.querySelector(`.curtain-card[data-curtain-id="${curtainId}"]`);
    const layersWrapper = curtainCard.querySelector('.layers-wrapper');
    const layerId = layersWrapper.children.length + 1;

    const layerHtml = `
        <div class="layer-card" data-layer-id="${layerId}">
            <h4>طبقة ${layerId}</h4>
            <div class="inputs-grid">
                <input type="text" class="l-name" required placeholder="اسم الطبقة *">
                <input type="number" class="l-fab-width" required placeholder="عرض القماش (سم) *">
                <input type="number" class="l-fab-price" required placeholder="سعر متر القماش *">
                <input type="number" class="l-gather" required placeholder="الكرمشة *">
            </div>
            <div class="inputs-grid">
                <select class="l-rail-type" required><option value="">نوع الريل *</option><option>ريل عادي</option><option>ريل ويفي</option><option>ريل امريكي</option><option>ريل روماني</option><option>ريل استيل</option><option>ريل خشب</option></select>
                <input type="number" class="l-rail-price" required placeholder="سعر متر الريل *">
            </div>
            <div class="layer-actions">
                <button class="danger-btn" onclick="removeLayer(this)">حذف الطبقة</button>
            </div>
        </div>`;
    layersWrapper.insertAdjacentHTML('beforeend', layerHtml);
}

// 3. وظيفة حذف طبقة
function removeLayer(btn) {
    const layers = btn.closest('.layers-wrapper');
    if (layers.children.length > 1) {
        btn.closest('.layer-card').remove();
    } else {
        alert("يجب وجود طبقة واحدة على الأقل!");
    }
}

// 4. دالة الحساب الرئيسية - الفارس للديكور
function calculateCurtains() {
    let orderGrandTotal = 0;
    const allCurtains = document.querySelectorAll('.curtain-card');

    // تصفير جدول المعاينة القديم قبل عرض الجديد
    const previewBody = document.getElementById('preview-body');
    const previewArea = document.getElementById('quick-preview-area');
    if (previewBody) previewBody.innerHTML = "";

    allCurtains.forEach((curtain) => {
        // سحب المدخلات الأساسية
        const width = parseFloat(curtain.querySelector('input[placeholder*="عرض الستارة"]').value) || 0;
        const height = parseFloat(curtain.querySelector('input[placeholder*="ارتفاع الستارة"]').value) || 0;
        const sewingPrice = parseFloat(curtain.querySelector('input[placeholder*="سعر متر الخياطة"]').value) || 0;
        const tasselPrice = parseFloat(curtain.querySelector('input[placeholder*="سعر متر الطربوش"]').value) || 0;
        const sideHold = parseFloat(curtain.querySelector('input[placeholder*="سعر المسكة الجانبية"]').value) || 0;
        const hook = parseFloat(curtain.querySelector('input[placeholder*="سعر المربط"]').value) || 0;

        let curtainSubTotal = 0;
        let layersDetailsHtml = ""; // لتخزين تفاصيل أمتار كل طبقة لعرضها في الجدول

        // حساب الطبقات داخل كل ستارة
        const layers = curtain.querySelectorAll('.layer-card');
        layers.forEach((layer) => {
            const lName = layer.querySelector('input[placeholder*="اسم الطبقة"]').value || "طبقة";
            const fabWidth = parseFloat(layer.querySelector('input[placeholder*="عرض القماش"]').value) || 1;
            const fabPrice = parseFloat(layer.querySelector('input[placeholder*="سعر متر القماش"]').value) || 0;
            const gather = parseFloat(layer.querySelector('input[placeholder*="الكرمشة"]').value) || 1;
            const railPrice = parseFloat(layer.querySelector('input[placeholder*="سعر متر الريل"]').value) || 0;

            // تطبيق المعادلات التجارية
            const actualWidth = width + 20;
            const gatheredWidth = actualWidth * gather;
            const pieces = Math.ceil(gatheredWidth / fabWidth);
            const actualHeight = (height + 20) / 100; // تحويل لمتر
            const fabricMeters = pieces * actualHeight;
            const fabricCost = fabricMeters * fabPrice;
            const railCost = (width / 100) * railPrice;

            curtainSubTotal += (fabricCost + railCost);

            // إضافة تفاصيل الطبقة للنص البرمجي
            layersDetailsHtml += `<div style="font-size: 0.9em; margin-bottom: 2px;">${lName}: <strong>${fabricMeters.toFixed(2)} م</strong></div>`;
        });

        // خياطة وطربوش وإضافات
        const sewingCost = (width / 100) * sewingPrice;
        let tasselLen = Math.ceil(((height * 2) / 100) * 2) / 2; // تقريب لـ 0.5 متر
        const tasselCost = tasselLen * tasselPrice;

        // الإجمالي النهائي للستارة بالضريبة 5%
        const totalBeforeTax = curtainSubTotal + sewingCost + tasselCost + sideHold + hook;
        const finalCurtainTotal = totalBeforeTax * 1.05;

        orderGrandTotal += finalCurtainTotal;

        // إضافة الصف لجدول المعاينة
        if (previewBody) {
            const row = `
                <tr>
                    <td>ستارة رقم ${curtain.dataset.curtainId || '1'}</td>
                    <td>${layers.length} طبقات</td>
                    <td style="text-align: right;">${layersDetailsHtml}</td>
                    <td style="font-weight:bold; color:#d3bb60;">${finalCurtainTotal.toFixed(2)} د.إ</td>
                </tr>`;
            previewBody.insertAdjacentHTML('beforeend', row);
        }
    });

    // إظهار قسم النتائج وتحديث الإجمالي الكلي
    if (previewArea) {
        previewArea.style.display = "block";
        document.getElementById('preview-grand-total').innerText = orderGrandTotal.toFixed(2);
        previewArea.scrollIntoView({ behavior: 'smooth' });
    }

    // تحديث إحصائيات المبيعات في الداشبورد
    const salesEl = document.getElementById('total-sales-dash');
    if (salesEl) salesEl.innerText = orderGrandTotal.toFixed(2) + " د.إ";

    // ============================================================
    // إظهار قسم ربط العميل
    // ============================================================
    const linkingArea = document.getElementById('customer-linking-area');
    if (linkingArea) {
        linkingArea.style.display = "block";
        // تخزين المبلغ الحالي في الذاكرة لنستطيع حفظه لاحقاً
        if (typeof currentTransactionState !== 'undefined') {
            currentTransactionState.totalAmount = orderGrandTotal;
        }
        linkingArea.scrollIntoView({ behavior: 'smooth' });
    }
}

// ==================================================================
//  [استبدال كامل للجزء السفلي] 
//  نظام إدارة وربط العملاء (السيناريو: بحث -> إضافة -> اختيار تلقائي)
// ==================================================================

// حالة العملية الحالية (تخزين مؤقت)
let currentTransactionState = {
    selectedClient: null,
    totalAmount: 0,
    details: "تفصيل ستائر"
};

// -----------------------------------------------------------
// 1. منطق البحث برقم الهاتف
// -----------------------------------------------------------
function handlePhoneSearch(query) {
    const dropdown = document.getElementById('search-results-dropdown');
    dropdown.innerHTML = '';

    const cleanNumber = query.replace(/[^0-9]/g, '');

    if (cleanNumber.length < 3) {
        dropdown.style.display = 'none';
        return;
    }

    // customers: المصفوفة الموجودة في script.js
    const matches = customers.filter(c => String(c.phone).includes(cleanNumber));

    dropdown.style.display = 'block';

    if (matches.length > 0) {
        // الحالة الأولى: الرقم موجود
        matches.forEach(c => {
            const item = document.createElement('div');
            item.className = 'dropdown-item';
            item.innerHTML = `
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <strong style="color:#d3bb60;">${c.phone}</strong>
                    <span>${c.name}</span>
                </div>`;
            // عند الضغط: اختر العميل فوراً
            item.onclick = () => selectClient(c);
            dropdown.appendChild(item);
        });
    } else {
        // الحالة الثانية: الرقم غير موجود -> زر الإضافة السريعة
        // عند الضغط يفتح المودال ويملأ الرقم أوتوماتيك
        dropdown.innerHTML = `
            <div class="dropdown-item add-new" onclick="openQuickAddWithPhone('${cleanNumber}')" style="cursor:pointer; color:#2ecc71; font-weight:bold;">
                <i class="fas fa-plus-circle"></i> رقم جديد؟ إضافة <span dir="ltr">${cleanNumber}</span>
            </div>`;
    }
}

// -----------------------------------------------------------
// 2. دوال النافذة المنبثقة (Modal)
// -----------------------------------------------------------

// فتح النافذة (ووضع الرقم أوتوماتيكياً)
function openQuickAddWithPhone(phoneVal) {
    const modal = document.getElementById('quick-add-modal');
    if (modal) {
        modal.style.display = 'block';

        // تعبئة رقم الهاتف أوتوماتيكياً
        const phoneField = document.getElementById('quick-phone');
        if (phoneField) phoneField.value = phoneVal;

        // التركيز على خانة الاسم
        const nameField = document.getElementById('quick-name');
        if (nameField) nameField.focus();

        // إخفاء قائمة البحث
        document.getElementById('search-results-dropdown').style.display = 'none';
    }
}

// إغلاق النافذة
function closeQuickAdd() {
    const modal = document.getElementById('quick-add-modal');
    if (modal) modal.style.display = 'none';
}

// إغلاق النافذة عند الضغط خارجها
window.onclick = function (event) {
    const modal = document.getElementById('quick-add-modal');
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

// -----------------------------------------------------------
// 3. حفظ العميل واختياره تلقائياً (السيناريو المطلوب)
// -----------------------------------------------------------
function saveQuickClient() {
    const nameInput = document.getElementById('quick-name');
    const phoneInput = document.getElementById('quick-phone');
    const addrInput = document.getElementById('quick-address');
    const notesInput = document.getElementById('quick-notes');

    if (!nameInput.value || !phoneInput.value) {
        alert("⚠️ يرجى كتابة الاسم ورقم الهاتف!");
        return;
    }

    // تجهيز العميل
    const newClient = {
        name: nameInput.value,
        phone: phoneInput.value,
        address: addrInput.value || 'لا يوجد عنوان',
        notes: notesInput.value || '',
        date: new Date()
        // 🔴 هام: بدون type: transaction -> يذهب لورقة العملاء
    };

    // أ: الإضافة المحلية (عشان السيستم يشوفه)
    if (typeof customers !== 'undefined') {
        customers.push(newClient);
    }

    // ب: الإرسال للسيرفر (شيت العملاء)
    if (typeof scriptURL !== 'undefined') {
        fetch(scriptURL, {
            method: 'POST',
            mode: 'no-cors',
            body: JSON.stringify(newClient)
        }).catch(err => console.error("Error saving client:", err));
    }

    // ج: الخطوة السحرية -> اختيار العميل للفاتورة الحالية فوراً
    selectClient(newClient);

    closeQuickAdd();

    // تنظيف الخانات
    nameInput.value = "";
    phoneInput.value = "";
    addrInput.value = "";
    notesInput.value = "";

    alert("✅ تم تسجيل العميل واختياره للفاتورة");
}

// -----------------------------------------------------------
// 4. دالة اختيار العميل (لتعبئة بيانات الفاتورة)
// -----------------------------------------------------------
function selectClient(client) {
    // تخزين العميل
    currentTransactionState.selectedClient = client;

    // إخفاء البحث وإظهار كارت العميل
    document.getElementById('search-box-container').style.display = 'none';
    document.getElementById('search-results-dropdown').style.display = 'none';

    const card = document.getElementById('selected-client-card');
    document.getElementById('selected-client-name').innerText = client.name;
    document.getElementById('selected-client-phone').innerText = client.phone;
    card.style.display = 'flex';

    // تفعيل زر حفظ الفاتورة
    const saveBtn = document.getElementById('btn-save-transaction');
    if (saveBtn) {
        saveBtn.disabled = false;
        saveBtn.classList.add('pulse-anim');
    }
}

// إلغاء الاختيار (لو عايز تغير العميل)
function resetClientSelection() {
    currentTransactionState.selectedClient = null;

    document.getElementById('selected-client-card').style.display = 'none';
    document.getElementById('search-box-container').style.display = 'block';

    const searchInput = document.getElementById('client-search-input');
    searchInput.value = '';
    searchInput.focus();

    document.getElementById('btn-save-transaction').disabled = true;
}

// -----------------------------------------------------------
// 5. حفظ الفاتورة النهائية (يذهب للورقة الثانية - Transactions)
// -----------------------------------------------------------
function saveTransactionToSheet() {
    const client = currentTransactionState.selectedClient;
    const amount = currentTransactionState.totalAmount;

    if (!client || amount <= 0) {
        alert("⚠️ تأكد من اختيار عميل وحساب الستائر أولاً!");
        return;
    }

    // تجهيز بيانات الفاتورة
    const transactionData = {
        type: 'transaction',                 // 🔴 المفتاح: يوجه البيانات لورقة Transactions
        clientName: client.name,
        clientPhone: client.phone,
        clientAddress: client.address || "استلام من المعرض",
        serviceType: "تفصيل ستائر",
        total: amount
    };

    const btn = document.getElementById('btn-save-transaction');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الحفظ...';
    btn.disabled = true;

    // إرسال البيانات
    if (typeof scriptURL !== 'undefined') {
        fetch(scriptURL, {
            method: 'POST',
            mode: 'no-cors',
            body: JSON.stringify(transactionData)
        }).then(() => {
            alert(`✅ تم حفظ الفاتورة بنجاح في (سجل المبيعات) للعميل: ${client.name}`);
            btn.innerHTML = '<i class="fas fa-check"></i> تم الحفظ';

            // إعادة الزر لطبيعته بعد 3 ثواني
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.disabled = false;
            }, 3000);

        }).catch(err => {
            alert("❌ حدث خطأ أثناء الحفظ");
            btn.innerHTML = originalText;
            btn.disabled = false;
        });
    } else {
        alert("⚠️ خطأ: رابط قاعدة البيانات غير معرف");
        btn.disabled = false;
    }
}