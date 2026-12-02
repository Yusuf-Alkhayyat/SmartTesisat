
// ==========================================
// SMART TESİSAT - ADMIN STUDIO
// YÖNETİCİ PANELİ JAVASCRIPT
// ==========================================


// ==========================================
// 1. ÖRNEK USTA VERİLERİ
// ==========================================

const adminTechnicians = [

    {
        id: "US001",
        name: "Ahmet Yılmaz",
        email: "ahmet@example.com",
        specialty: "Su Tesisatı",
        experience: 8,
        location: "Karabük / Merkez",
        rating: 4.6,
        status: "approved",
        date: "2026-11-10"
    },

    {
        id: "US002",
        name: "Hasan Kaya",
        email: "hasan@example.com",
        specialty: "Banyo Tesisatı",
        experience: 12,
        location: "Karabük / Safranbolu",
        rating: 4.8,
        status: "approved",
        date: "2026-11-12"
    },

    {
        id: "US003",
        name: "Murat Şahin",
        email: "murat@example.com",
        specialty: "Isıtma Sistemleri",
        experience: 10,
        location: "Karabük / Merkez",
        rating: 4.5,
        status: "approved",
        date: "2026-11-15"
    },

    {
        id: "US004",
        name: "Emre Aydın",
        email: "emre@example.com",
        specialty: "Mutfak Tesisatı",
        experience: 6,
        location: "Karabük / Merkez",
        rating: 4.7,
        status: "approved",
        date: "2026-11-18"
    },

    {
        id: "US005",
        name: "İbrahim Koç",
        email: "ibrahim@example.com",
        specialty: "Tıkanıklık Açma",
        experience: 9,
        location: "Karabük / Safranbolu",
        rating: 4.9,
        status: "approved",
        date: "2026-11-20"
    },

    {
        id: "US006",
        name: "Mehmet Demir",
        email: "mehmet@example.com",
        specialty: "Su Tesisatı",
        experience: 7,
        location: "Karabük / Merkez",
        rating: 0,
        status: "pending",
        date: "2026-11-30"
    },

    {
        id: "US007",
        name: "Ali Kaya",
        email: "ali@example.com",
        specialty: "Banyo Tesisatı",
        experience: 5,
        location: "Karabük / Safranbolu",
        rating: 0,
        status: "pending",
        date: "2026-11-29"
    },

    {
        id: "US008",
        name: "Mustafa Çelik",
        email: "mustafa@example.com",
        specialty: "Isıtma Sistemleri",
        experience: 11,
        location: "Karabük / Merkez",
        rating: 0,
        status: "pending",
        date: "2026-11-28"
    },

    {
        id: "US009",
        name: "Örnek Usta",
        email: "usta9@example.com",
        specialty: "Su Tesisatı",
        experience: 2,
        location: "Karabük / Merkez",
        rating: 0,
        status: "rejected",
        date: "2026-11-22"
    }

];


// ==========================================
// 2. ÖRNEK MÜŞTERİ VERİLERİ
// ==========================================

const adminCustomerNames = [

    "Mehmet Kaya",
    "Ayşe Demir",
    "Mustafa Yıldız",
    "Fatma Çelik",
    "Ali Şahin",
    "Zeynep Aydın",
    "Hasan Koç",
    "Elif Yılmaz",
    "Murat Arslan",
    "Emine Öztürk",
    "Emre Kurt",
    "Merve Doğan"

];


const adminCustomers = adminCustomerNames.map(
    function (name, index) {

        return {

            id: "MS" + String(index + 1).padStart(3, "0"),

            name: name,

            email: "musteri" + (index + 1) + "@example.com",

            location: index % 2 === 0
                ? "Karabük / Merkez"
                : "Karabük / Safranbolu",

            status: "active",

            date: "2026-07-01"

        };

    }
);


// ==========================================
// 3. ÖRNEK HİZMET TALEPLERİ
// ==========================================

const adminServiceTypes = [

    "Su Kaçağı Tamiri",

    "Banyo Tesisatı",

    "Tıkanıklık Açma",

    "Mutfak Tesisatı",

    "Isıtma Sistemleri",

    "Acil Tesisat Hizmetleri"

];


const adminRequestStatuses = [

    ...Array(8).fill("completed"),

    ...Array(5).fill("in-progress"),

    ...Array(4).fill("pending"),

    "cancelled"

];


// Son 6 Aylık Örnek Talep Sayıları
// Toplam: 18 Talep

const adminMonthlyDemoCounts = [

    1, 2, 2, 4, 5, 4

];


const adminRequests = [];


adminMonthlyDemoCounts.forEach(
    function (count, monthIndex) {

        const today = new Date();

        const requestDate = new Date(

            today.getFullYear(),

            today.getMonth() - 5 + monthIndex,

            1,

            0, 0, 0

        );


        const dateString =

            requestDate.getFullYear() + "-" +

            String(
                requestDate.getMonth() + 1
            ).padStart(2, "0") + "-" +

            String(
                requestDate.getDate()
            ).padStart(2, "0");


        for (let i = 0; i < count; i++) {

            const index = adminRequests.length;

            const customer =
                adminCustomers[index % adminCustomers.length];

            const status = adminRequestStatuses[index];

            const technician =

                status === "completed" ||
                    status === "in-progress"

                    ? adminTechnicians[index % 5]

                    : null;


            adminRequests.push({

                id: "TL" +
                    String(index + 1).padStart(3, "0"),

                service:
                    adminServiceTypes[
                    index % adminServiceTypes.length
                    ],

                customerId: customer.id,

                customerName: customer.name,

                technicianId: technician
                    ? technician.id
                    : null,

                technicianName: technician
                    ? technician.name
                    : null,

                location: customer.location,

                description:
                    "Örnek tesisat hizmet talebi açıklaması.",

                status: status,

                date: dateString

            });

        }

    }
);


// ==========================================
// 4. ORTAK YARDIMCI FONKSİYONLAR
// ==========================================


// Türkçe Tarih Biçimi

function formatAdminDate(date) {

    if (!date) {

        return "-";

    }


    const dateObject = new Date(

        /^\d{4}-\d{2}-\d{2}$/.test(date)

            ? date + "T00:00:00"

            : date

    );


    if (Number.isNaN(dateObject.getTime())) {

        return "-";

    }


    return dateObject.toLocaleDateString("tr-TR");

}


// Avatar Baş Harfleri

function getAdminInitials(name) {

    const words = name.trim().split(/\s+/);


    if (words.length === 1) {

        return words[0]
            .slice(0, 2)
            .toLocaleUpperCase("tr-TR");

    }


    return (

        words[0].charAt(0) +

        words[words.length - 1].charAt(0)

    ).toLocaleUpperCase("tr-TR");

}


// Durum Açıklamaları

const adminStatusLabels = {

    pending: "Bekliyor",

    approved: "Onaylandı",

    rejected: "Reddedildi",

    active: "Aktif",

    inactive: "Pasif",

    completed: "Tamamlandı",

    "in-progress": "Devam Ediyor",

    cancelled: "İptal Edildi"

};


// HTML Metni Güncelleme

function setAdminText(id, value) {

    const element = document.getElementById(id);

    if (element) {

        element.textContent = value;

    }

}


// ==========================================
// 5. SIDEBAR VE MOBİL MENÜ
// ==========================================

const adminSidebar = document.querySelector(
    "#adminSidebar"
);

const adminSidebarToggle = document.querySelector(
    "#adminSidebarToggle"
);

const adminSidebarOverlay = document.querySelector(
    "#adminSidebarOverlay"
);

const adminMain = document.querySelector(
    ".admin-main"
);


const adminMobileScreen = window.matchMedia(
    "(max-width: 992px)"
);


function openAdminSidebar() {

    if (!adminMobileScreen.matches) {

        return;

    }


    closeAdminNotifications();

    adminSidebar.inert = false;

    adminSidebar.classList.add("active");

    adminSidebarOverlay.hidden = false;


    adminSidebarToggle.setAttribute(
        "aria-expanded",
        "true"
    );

    adminSidebarToggle.setAttribute(
        "aria-label",
        "Menüyü kapat"
    );


    const activeMenu = adminSidebar.querySelector(
        ".admin-nav-item.active"
    );

    if (activeMenu) {

        activeMenu.focus();

    }


    adminMain.inert = true;

}


function closeAdminSidebar(restoreFocus = false) {

    const wasOpen =
        adminSidebar.classList.contains("active");


    adminMain.inert = false;

    adminSidebar.classList.remove("active");

    adminSidebarOverlay.hidden = true;


    adminSidebarToggle.setAttribute(
        "aria-expanded",
        "false"
    );

    adminSidebarToggle.setAttribute(
        "aria-label",
        "Menüyü aç"
    );


    if (
        restoreFocus &&
        wasOpen &&
        adminMobileScreen.matches
    ) {

        adminSidebarToggle.focus();

    }


    adminSidebar.inert = adminMobileScreen.matches;

}


adminSidebarToggle.addEventListener(
    "click",
    function () {

        if (adminSidebar.classList.contains("active")) {

            closeAdminSidebar(true);

        } else {

            openAdminSidebar();

        }

    }
);


adminSidebarOverlay.addEventListener(
    "click",
    function () {

        closeAdminSidebar(true);

    }
);


adminMobileScreen.addEventListener(
    "change",
    function () {

        closeAdminSidebar();

    }
);


// ==========================================
// 6. SAYFA GEÇİŞLERİ
// ==========================================

const adminNavItems = document.querySelectorAll(
    ".admin-nav-item[data-section]"
);

const adminSections = document.querySelectorAll(
    ".admin-section"
);

const adminPageTitle = document.querySelector(
    "#adminPageTitle"
);


const adminSectionTitles = {

    overview: "Genel Bakış",

    approvals: "Usta Onayları",

    technicians: "Usta Yönetimi",

    customers: "Müşteri Yönetimi",

    requests: "Hizmet Talepleri",

    reviews: "Değerlendirmeler",

    profile: "Profilim"

};


function showAdminSection(sectionId) {

    if (!Object.hasOwn(adminSectionTitles, sectionId)) {

        return;

    }


    const targetSection = document.getElementById(
        sectionId
    );


    if (!targetSection) {

        return;

    }


    // Bütün Bölümleri Gizle

    adminSections.forEach(function (section) {

        section.classList.remove("active");

        section.hidden = true;

    });


    // Seçili Bölümü Göster

    targetSection.hidden = false;

    targetSection.classList.add("active");


    // Sidebar Aktif Menü

    adminNavItems.forEach(function (item) {

        const isActive =
            item.dataset.section === sectionId;


        item.classList.toggle(
            "active",
            isActive
        );


        if (isActive) {

            item.setAttribute(
                "aria-current",
                "page"
            );

        } else {

            item.removeAttribute("aria-current");

        }

    });


    // Breadcrumb Başlığı

    adminPageTitle.textContent =
        adminSectionTitles[sectionId];


    closeAdminSidebar();

    closeAdminNotifications();


    // Sayfanın En Üstüne Git

    window.scrollTo({

        top: 0,

        behavior: "instant"

    });


    // Klavye Erişilebilirliği

    const heading = targetSection.querySelector(
        "h1, h2"
    );

    if (heading) {

        heading.setAttribute("tabindex", "-1");

        heading.focus({

            preventScroll: true

        });

    }


    // Genel Bakış Verilerini Yenile

    if (sectionId === "overview") {

        updateAdminDashboard();

    }

    if (sectionId === "approvals") {
        resetAdminApprovalFilters("pending");
    }

    if (sectionId === "technicians") {
        renderAdminTechnicians();
    }

    if (sectionId === "customers") {
        renderAdminCustomers();
    }

    // Usta Onayları Verilerini Yenile

    if (sectionId === "approvals") {

        resetAdminApprovalFilters("pending");

    }

}


// Dinamik Butonlar Dahil Sayfa Geçişleri

document.addEventListener(
    "click",
    function (event) {

        const sectionButton =
            event.target.closest("[data-section]");


        if (!sectionButton) {

            return;

        }


        const sectionId =
            sectionButton.dataset.section;


        if (!Object.hasOwn(
            adminSectionTitles,
            sectionId
        )) {

            return;

        }


        event.preventDefault();

        showAdminSection(sectionId);

    }
);


// ==========================================
// 7. OTOMATİK TARİH GÖSTERİMİ
// ==========================================

function updateAdminCurrentDate() {

    const today = new Date();


    const formattedDate = today.toLocaleDateString(

        "tr-TR",

        {

            day: "numeric",

            month: "long",

            year: "numeric"

        }

    );


    setAdminText(
        "adminCurrentDate",
        formattedDate
    );

}


// ==========================================
// 8. BİLDİRİM SİSTEMİ
// ==========================================

const adminNotificationBtn = document.querySelector(
    "#adminNotificationBtn"
);

const adminNotificationPanel = document.querySelector(
    "#adminNotificationPanel"
);

const adminNotificationCount = document.querySelector(
    "#adminNotificationCount"
);

const adminMarkReadBtn = document.querySelector(
    "#adminMarkReadBtn"
);


function updateAdminNotificationCount() {

    const unreadCount =

        adminNotificationPanel.querySelectorAll(
            ".admin-notification-item.unread"
        ).length;


    adminNotificationCount.textContent = unreadCount;

    adminNotificationCount.hidden = unreadCount === 0;


    adminNotificationBtn.setAttribute(

        "aria-label",

        "Bildirimler, " +
        unreadCount +
        " okunmamış bildirim"

    );


    adminMarkReadBtn.disabled = unreadCount === 0;

}


function openAdminNotifications() {

    adminNotificationPanel.hidden = false;


    adminNotificationBtn.setAttribute(
        "aria-expanded",
        "true"
    );

}


function closeAdminNotifications() {

    adminNotificationPanel.hidden = true;


    adminNotificationBtn.setAttribute(
        "aria-expanded",
        "false"
    );

}


adminNotificationBtn.addEventListener(
    "click",
    function () {

        if (adminNotificationPanel.hidden) {

            openAdminNotifications();

        } else {

            closeAdminNotifications();

        }

    }
);


// Tüm Bildirimleri Okundu İşaretle

adminMarkReadBtn.addEventListener(
    "click",
    function () {

        adminNotificationPanel.querySelectorAll(
            ".admin-notification-item.unread"
        ).forEach(function (item) {

            item.classList.remove("unread");

        });


        adminNotificationBtn.focus();

        updateAdminNotificationCount();

    }
);


// Bildirim Panelinin Dışına Tıklama

document.addEventListener(
    "click",
    function (event) {

        if (

            !adminNotificationPanel.hidden &&

            !adminNotificationPanel.contains(
                event.target
            ) &&

            !adminNotificationBtn.contains(
                event.target
            )

        ) {

            const focusWasInside =
                adminNotificationPanel.contains(
                    document.activeElement
                );

            closeAdminNotifications();

            if (focusWasInside) {

                adminNotificationBtn.focus();

            }

        }

    }
);


// ==========================================
// 9. ÇIKIŞ YAP ONAY PENCERESİ
// ==========================================

const adminLayout = document.querySelector(
    ".admin-layout"
);

const adminLogoutBtn = document.querySelector(
    "#adminLogoutBtn"
);

const adminLogoutModal = document.querySelector(
    "#adminLogoutModal"
);

const adminCancelLogoutBtn = document.querySelector(
    "#adminCancelLogoutBtn"
);

const adminConfirmLogoutBtn = document.querySelector(
    "#adminConfirmLogoutBtn"
);


let adminPreviousOverflow = "";


function openAdminLogout() {

    closeAdminSidebar();

    closeAdminNotifications();


    adminPreviousOverflow =
        document.body.style.overflow;


    adminLogoutModal.hidden = false;

    document.body.style.overflow = "hidden";


    adminCancelLogoutBtn.focus();

    adminLayout.inert = true;

}


function closeAdminLogout() {

    adminLayout.inert = false;

    adminLogoutModal.hidden = true;


    document.body.style.overflow =
        adminPreviousOverflow;


    if (adminMobileScreen.matches) {

        adminSidebarToggle.focus();

    } else {

        adminLogoutBtn.focus();

    }

}


adminLogoutBtn.addEventListener(
    "click",
    openAdminLogout
);


adminCancelLogoutBtn.addEventListener(
    "click",
    closeAdminLogout
);


adminConfirmLogoutBtn.addEventListener(
    "click",
    function () {

        // DEMO:
        // Gerçek oturum kapatma backend
        // entegrasyonunda yapılacaktır.

        window.location.replace("login.html");

    }
);


adminLogoutModal.addEventListener(
    "click",
    function (event) {

        if (event.target === adminLogoutModal) {

            closeAdminLogout();

        }

    }
);


// ==========================================
// 10. KLAVYE ERİŞİLEBİLİRLİĞİ
// ==========================================

function trapAdminFocus(event, container) {

    if (event.key !== "Tab") {

        return;

    }


    const focusableElements = Array.from(

        container.querySelectorAll(
            'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex="0"]'
        )

    ).filter(function (element) {

        return element.getClientRects().length > 0;

    });


    if (focusableElements.length === 0) {

        return;

    }


    const firstElement = focusableElements[0];

    const lastElement =
        focusableElements[focusableElements.length - 1];


    if (!container.contains(document.activeElement)) {

        event.preventDefault();

        firstElement.focus();

        return;

    }


    if (

        event.shiftKey &&

        document.activeElement === firstElement

    ) {

        event.preventDefault();

        lastElement.focus();

    } else if (

        !event.shiftKey &&

        document.activeElement === lastElement

    ) {

        event.preventDefault();

        firstElement.focus();

    }

}


document.addEventListener(
    "keydown",
    function (event) {

        // Çıkış Penceresi

        if (!adminLogoutModal.hidden) {

            if (event.key === "Escape") {

                closeAdminLogout();

            }

            trapAdminFocus(
                event,
                adminLogoutModal
            );

            return;

        }


        // Mobil Sidebar

        if (
            adminSidebar.classList.contains("active")
        ) {

            if (event.key === "Escape") {

                closeAdminSidebar(true);

            }

            trapAdminFocus(
                event,
                adminSidebar
            );

            return;

        }


        // Bildirim Paneli

        if (
            event.key === "Escape" &&
            !adminNotificationPanel.hidden
        ) {

            closeAdminNotifications();

            adminNotificationBtn.focus();

        }

    }
);


// ==========================================
// 11. DİNAMİK DASHBOARD İSTATİSTİKLERİ
// ==========================================

function updateAdminStats() {

    const totalCustomers =
        adminCustomers.length;


    const approvedTechnicians =
        adminTechnicians.filter(function (technician) {

            return technician.status === "approved";

        }).length;


    const pendingTechnicians =
        adminTechnicians.filter(function (technician) {

            return technician.status === "pending";

        }).length;


    const totalRequests =
        adminRequests.length;


    // İstatistik Kartları

    setAdminText(
        "adminTotalCustomers",
        totalCustomers
    );

    setAdminText(
        "adminApprovedTechnicians",
        approvedTechnicians
    );

    setAdminText(
        "adminPendingTechnicians",
        pendingTechnicians
    );

    setAdminText(
        "adminTotalRequests",
        totalRequests
    );


    // Bekleyen İşlemler Kartı

    setAdminText(
        "adminAttentionCount",
        pendingTechnicians
    );


    // Sidebar Başvuru Sayısı

    const pendingBadge = document.querySelector(
        "#adminPendingApprovalBadge"
    );


    pendingBadge.textContent =
        pendingTechnicians;

    pendingBadge.hidden =
        pendingTechnicians === 0;


    // Bekleyen Başvuru Açıklaması

    const attentionDescription =
        document.querySelector(
            ".admin-attention-card > p"
        );


    attentionDescription.textContent =

        pendingTechnicians > 0

            ? "İncelenmesi gereken yeni usta başvuruları bulunuyor."

            : "İncelenmeyi bekleyen usta başvurusu bulunmuyor.";

}


// ==========================================
// 12. AYLIK TALEP VERİLERİNİ HESAPLAMA
// ==========================================

function getAdminMonthlyRequestData(monthCount) {

    const today = new Date();

    const monthlyData = [];


    for (
        let i = monthCount - 1;
        i >= 0;
        i--
    ) {

        const monthDate = new Date(

            today.getFullYear(),

            today.getMonth() - i,

            1

        );


        const year = monthDate.getFullYear();

        const month = monthDate.getMonth();


        const label = monthDate.toLocaleDateString(

            "tr-TR",

            {

                month: "short"

            }

        );


        const count = adminRequests.filter(
            function (request) {

                const requestDate = new Date(
                    request.date + "T00:00:00"
                );


                return (

                    requestDate.getFullYear() === year &&

                    requestDate.getMonth() === month

                );

            }
        ).length;


        monthlyData.push({

            label: label,

            count: count

        });

    }


    return monthlyData;

}


// ==========================================
// 13. SVG ELEMANI OLUŞTURMA
// ==========================================

function createAdminSvgElement(tag, attributes = {}) {

    const element = document.createElementNS(

        "http://www.w3.org/2000/svg",

        tag

    );


    Object.entries(attributes).forEach(
        function ([key, value]) {

            element.setAttribute(key, value);

        }
    );


    return element;

}


// ==========================================
// 14. DİNAMİK ÇİZGİ GRAFİĞİ
// ==========================================

const adminChartPeriod = document.querySelector(
    "#adminChartPeriod"
);

const adminLineChart = document.querySelector(
    "#adminLineChart"
);


function renderAdminLineChart() {

    const monthCount =

        adminChartPeriod.value === "3"

            ? 3

            : 6;


    const data = getAdminMonthlyRequestData(
        monthCount
    );


    // Dönemdeki Toplam Talep Sayısı

    const total = data.reduce(
        function (sum, item) {

            return sum + item.count;

        },
        0
    );


    setAdminText(
        "adminChartTotal",
        total
    );


    // Grafik Boyutları

    const width = 600;

    const height = 260;

    const padding = {

        top: 25,

        right: 25,

        bottom: 40,

        left: 42

    };


    const chartWidth =

        width -
        padding.left -
        padding.right;


    const chartHeight =

        height -
        padding.top -
        padding.bottom;


    const baseline =
        padding.top + chartHeight;


    // Y Ekseni Üst Sınırı

    const maximumCount = Math.max(

        1,

        ...data.map(item => item.count)

    );


    const axisStep = Math.max(

        1,

        Math.ceil(maximumCount / 4)

    );


    const maxValue = axisStep * 4;


    // SVG Grafik Alanı

    const svg = createAdminSvgElement("svg", {

        viewBox: `0 0 ${width} ${height}`,

        "aria-hidden": "true"

    });


    // Mor Geçişli Grafik Arka Planı

    const defs = createAdminSvgElement("defs");


    const gradient = createAdminSvgElement(
        "linearGradient",
        {

            id: "adminLineGradient",

            x1: "0%",

            y1: "0%",

            x2: "0%",

            y2: "100%"

        }
    );


    const firstStop = createAdminSvgElement(
        "stop",
        {

            offset: "0%",

            "stop-color": "#818cf8",

            "stop-opacity": "0.35"

        }
    );


    const lastStop = createAdminSvgElement(
        "stop",
        {

            offset: "100%",

            "stop-color": "#818cf8",

            "stop-opacity": "0.02"

        }
    );


    gradient.append(firstStop, lastStop);

    defs.appendChild(gradient);

    svg.appendChild(defs);


    // Yatay Grafik Çizgileri

    for (let i = 0; i <= 4; i++) {

        const value =
            maxValue - i * axisStep;


        const y =

            padding.top +

            chartHeight / 4 * i;


        const gridLine = createAdminSvgElement(
            "line",
            {

                x1: padding.left,

                y1: y,

                x2: width - padding.right,

                y2: y,

                class: "admin-chart-grid-line"

            }
        );


        const axisLabel = createAdminSvgElement(
            "text",
            {

                x: padding.left - 12,

                y: y + 4,

                "text-anchor": "end",

                class: "admin-chart-axis-label"

            }
        );


        axisLabel.textContent = value;


        svg.append(
            gridLine,
            axisLabel
        );

    }


    // Grafik Noktalarının Hesaplanması

    const points = data.map(
        function (item, index) {

            return {

                x:

                    padding.left +

                    (chartWidth / (data.length - 1)) *
                    index,

                y:

                    baseline -

                    (item.count / maxValue) *
                    chartHeight,

                label: item.label,

                count: item.count

            };

        }
    );


    // Çizgi Grafiğinin Yolu

    const linePath = points.map(
        function (point, index) {

            return (

                index === 0 ? "M" : "L"

            ) + ` ${point.x} ${point.y}`;

        }
    ).join(" ");


    // Grafik Altındaki Renkli Alan

    const areaPath =

        `M ${points[0].x} ${baseline} ` +

        points.map(function (point) {

            return `L ${point.x} ${point.y}`;

        }).join(" ") +

        ` L ${points[points.length - 1].x} ${baseline} Z`;


    const chartArea = createAdminSvgElement(
        "path",
        {

            d: areaPath,

            fill: "url(#adminLineGradient)"

        }
    );


    svg.appendChild(chartArea);


    // Ana Grafik Çizgisi

    const chartLine = createAdminSvgElement(
        "path",
        {

            d: linePath,

            class: "admin-chart-line"

        }
    );


    svg.appendChild(chartLine);


    // Grafik Noktaları ve Ay İsimleri

    points.forEach(function (point) {

        const circle = createAdminSvgElement(
            "circle",
            {

                cx: point.x,

                cy: point.y,

                r: 5,

                class: "admin-chart-point"

            }
        );


        // Fare Üzerine Gelince Değer Göster

        const tooltip = createAdminSvgElement(
            "title"
        );


        tooltip.textContent =

            point.label +

            ": " +

            point.count +

            " hizmet talebi";


        circle.appendChild(tooltip);


        const monthLabel = createAdminSvgElement(
            "text",
            {

                x: point.x,

                y: height - 12,

                "text-anchor": "middle",

                class: "admin-chart-axis-label"

            }
        );


        monthLabel.textContent = point.label;


        // Nokta Üzerindeki Sayı

        const pointLabel = createAdminSvgElement(
            "text",
            {

                x: point.x,

                y: point.y - 13,

                "text-anchor": "middle",

                fill: "#4f46e5",

                "font-size": "12",

                "font-weight": "600"

            }
        );


        pointLabel.textContent = point.count;


        svg.append(

            circle,

            monthLabel,

            pointLabel

        );

    });


    // Grafiği Ekrana Yerleştir

    adminLineChart.replaceChildren(svg);


    // Ekran Okuyucu Açıklaması

    adminLineChart.setAttribute(

        "aria-label",

        "Aylık hizmet talepleri. " +

        data.map(function (item) {

            return item.label + ": " + item.count;

        }).join(", ")

    );

}


// Grafik Dönemi Değiştiğinde

adminChartPeriod.addEventListener(
    "change",
    renderAdminLineChart
);


// ==========================================
// 15. DİNAMİK HALKA GRAFİĞİ
// ==========================================

function renderAdminDonutChart() {

    const completedCount = adminRequests.filter(
        request => request.status === "completed"
    ).length;


    const inProgressCount = adminRequests.filter(
        request => request.status === "in-progress"
    ).length;


    const pendingCount = adminRequests.filter(
        request => request.status === "pending"
    ).length;


    const cancelledCount = adminRequests.filter(
        request => request.status === "cancelled"
    ).length;


    const total = adminRequests.length;


    // Grafik Merkezi

    setAdminText(
        "adminDonutTotal",
        total
    );


    // Grafik Açıklamaları

    setAdminText(
        "adminCompletedRequests",
        completedCount
    );

    setAdminText(
        "adminInProgressRequests",
        inProgressCount
    );

    setAdminText(
        "adminWaitingRequests",
        pendingCount
    );

    setAdminText(
        "adminCancelledRequests",
        cancelledCount
    );


    const donutChart = document.querySelector(
        "#adminDonutChart"
    );


    // Veri Bulunmuyorsa

    if (total === 0) {

        donutChart.style.background = "#e2e8f0";


        donutChart.setAttribute(

            "aria-label",

            "Henüz hizmet talebi bulunmuyor."

        );

        return;

    }


    // Grafik Renkleri

    const segments = [

        {
            count: completedCount,
            color: "#10b981"
        },

        {
            count: inProgressCount,
            color: "#8b5cf6"
        },

        {
            count: pendingCount,
            color: "#f59e0b"
        },

        {
            count: cancelledCount,
            color: "#ef4444"
        }

    ];


    let currentPercentage = 0;

    const gradientParts = [];


    segments.forEach(function (segment) {

        if (segment.count === 0) {

            return;

        }


        const start = currentPercentage;


        currentPercentage +=

            segment.count / total * 100;


        const end = Math.min(
            currentPercentage,
            100
        );


        gradientParts.push(

            `${segment.color} ${start}% ${end}%`

        );

    });


    // CSS Conic Gradient Oluşturma

    donutChart.style.background =

        `conic-gradient(${gradientParts.join(", ")})`;


    // Erişilebilir Grafik Açıklaması

    donutChart.setAttribute(

        "aria-label",

        `Toplam ${total} talep. ` +

        `${completedCount} tamamlanan, ` +

        `${inProgressCount} devam eden, ` +

        `${pendingCount} bekleyen, ` +

        `${cancelledCount} iptal edilen.`

    );

}


// ==========================================
// 16. BEKLEYEN USTA BAŞVURULARI TABLOSU
// ==========================================

const adminRecentApprovalsBody = document.querySelector(
    "#adminRecentApprovalsBody"
);

const adminEmptyRecentApprovals = document.querySelector(
    "#adminEmptyRecentApprovals"
);


function createAdminRecentApprovalRow(technician) {

    const row = document.createElement("tr");

    row.dataset.technicianId = technician.id;


    row.innerHTML = `

        <td>

            <div class="admin-table-user">

                <div class="admin-table-avatar"></div>

                <div class="admin-table-user-info">

                    <strong></strong>

                    <small></small>

                </div>

            </div>

        </td>

        <td class="admin-row-specialty"></td>

        <td class="admin-row-date"></td>

        <td>

            <span class="admin-status-badge pending">

                <i class="fa-regular fa-clock"></i>

                Bekliyor

            </span>

        </td>

        <td>

            <button type="button"
                    class="admin-table-action-btn"
                    data-section="approvals">

                <i class="fa-regular fa-eye"></i>

                İncele

            </button>

        </td>

    `;


    // Usta Avatarı

    row.querySelector(
        ".admin-table-avatar"
    ).textContent = getAdminInitials(
        technician.name
    );


    // Usta Adı

    row.querySelector(
        ".admin-table-user-info strong"
    ).textContent = technician.name;


    // Usta Numarası

    row.querySelector(
        ".admin-table-user-info small"
    ).textContent = "#" + technician.id;


    // Uzmanlık Alanı

    row.querySelector(
        ".admin-row-specialty"
    ).textContent = technician.specialty;


    // Başvuru Tarihi

    row.querySelector(
        ".admin-row-date"
    ).textContent = formatAdminDate(
        technician.date
    );


    // İncele Butonuna Usta ID Ekle

    row.querySelector(
        ".admin-table-action-btn"
    ).dataset.technicianId = technician.id;


    return row;

}


// ==========================================
// 17. BEKLEYEN BAŞVURULARI LİSTELE
// ==========================================

function renderAdminRecentApprovals() {

    const pendingTechnicians = adminTechnicians

        .filter(function (technician) {

            return technician.status === "pending";

        })

        .sort(function (a, b) {

            return new Date(b.date) - new Date(a.date);

        })

        .slice(0, 5);


    adminRecentApprovalsBody.replaceChildren();


    pendingTechnicians.forEach(function (technician) {

        adminRecentApprovalsBody.appendChild(

            createAdminRecentApprovalRow(
                technician
            )

        );

    });


    adminEmptyRecentApprovals.hidden =
        pendingTechnicians.length !== 0;

}


// ==========================================
// 18. SİSTEM AKTİVİTESİ EKLEME
// ==========================================

function addAdminActivity(title, description, type) {

    const activityList = document.querySelector(
        "#adminActivityList"
    );


    const activityTypes = {

        purple: "fa-user-plus",

        blue: "fa-clipboard-list",

        green: "fa-circle-check",

        orange: "fa-star",

        red: "fa-circle-xmark"

    };


    const safeType =

        Object.hasOwn(activityTypes, type)

            ? type

            : "blue";


    const activity = document.createElement("div");

    activity.className = "admin-activity-item";


    activity.innerHTML = `

        <div class="admin-activity-icon">

            <i class="fa-solid"></i>

        </div>

        <div class="admin-activity-info">

            <h4></h4>

            <p></p>

            <small></small>

        </div>

    `;


    const iconContainer = activity.querySelector(
        ".admin-activity-icon"
    );


    iconContainer.classList.add(safeType);


    iconContainer.querySelector("i").classList.add(

        activityTypes[safeType]

    );


    activity.querySelector("h4").textContent =
        title;


    activity.querySelector("p").textContent =
        description;


    activity.querySelector("small").textContent =

        new Date().toLocaleString("tr-TR");


    // En Yeni Aktivite En Üstte

    activityList.prepend(activity);


    // Son 5 Aktiviteyi Göster

    while (activityList.children.length > 5) {

        activityList.lastElementChild.remove();

    }

}


// ==========================================
// 19. DASHBOARD GENEL GÜNCELLEME
// ==========================================

function updateAdminDashboard() {

    updateAdminStats();

    renderAdminLineChart();

    renderAdminDonutChart();

    renderAdminRecentApprovals();

}


// ==========================================
// 20. BAŞLANGIÇ İŞLEMLERİ
// ==========================================

closeAdminSidebar();

closeAdminNotifications();

updateAdminNotificationCount();

updateAdminCurrentDate();

showAdminSection("overview");


// ==========================================
// SMART TESİSAT - ADMIN STUDIO
// USTA ONAYLARI
// ==========================================


// ==========================================
// 1. HTML ELEMANLARI
// ==========================================

const adminApprovalSearch = document.querySelector(
    "#adminApprovalSearch"
);

const adminApprovalSort = document.querySelector(
    "#adminApprovalSort"
);

const adminApprovalFilterButtons = document.querySelectorAll(
    ".admin-approval-filter-btn"
);

const adminApprovalsTableBody = document.querySelector(
    "#adminApprovalsTableBody"
);

const adminEmptyApprovals = document.querySelector(
    "#adminEmptyApprovals"
);

const adminEmptyApprovalsText = document.querySelector(
    "#adminEmptyApprovalsText"
);

const adminApprovalMessage = document.querySelector(
    "#adminApprovalMessage"
);

const adminResetApprovalBtn = document.querySelector(
    "#adminResetApprovalBtn"
);

const adminShowPendingBtn = document.querySelector(
    "#adminShowPendingBtn"
);

const adminApprovalNotice = document.querySelector(
    "#adminApprovalNotice"
);


// ==========================================
// 2. BAŞLANGIÇ DEĞİŞKENLERİ
// ==========================================

let currentAdminApprovalFilter = "pending";

let selectedAdminApprovalId = null;

let activeAdminApprovalModal = null;

let previousAdminApprovalFocus = null;

let previousAdminApprovalOverflow = "";


// ==========================================
// 3. RET NEDENLERİ
// ==========================================

const adminRejectionReasonLabels = {

    "incomplete-information":
        "Eksik başvuru bilgileri",

    "invalid-information":
        "Hatalı veya doğrulanamayan bilgiler",

    "duplicate-application":
        "Tekrarlanan başvuru",

    "requirements-not-met":
        "Başvuru koşullarının karşılanmaması",

    "other":
        "Diğer"

};


// ==========================================
// 4. BAŞVURU DURUMU İKONLARI
// ==========================================

const adminApprovalStatusIcons = {

    pending: "fa-clock",

    approved: "fa-circle-check",

    rejected: "fa-circle-xmark"

};


// ==========================================
// 5. USTA BULMA FONKSİYONU
// ==========================================

function findAdminTechnician(technicianId) {

    return adminTechnicians.find(function (technician) {

        return technician.id === technicianId;

    });

}


// ==========================================
// 6. İŞLEM MESAJLARI
// ==========================================

function showAdminApprovalMessage(element, message, type) {

    element.classList.remove("success", "error");

    element.classList.add(type);

    element.textContent = message;

}


function clearAdminApprovalMessage(element) {

    element.classList.remove("success", "error");

    element.textContent = "";

}


// ==========================================
// 7. BAŞVURU İSTATİSTİKLERİ
// ==========================================

function updateAdminApprovalStats() {

    const total = adminTechnicians.length;


    const pending = adminTechnicians.filter(
        technician => technician.status === "pending"
    ).length;


    const approved = adminTechnicians.filter(
        technician => technician.status === "approved"
    ).length;


    const rejected = adminTechnicians.filter(
        technician => technician.status === "rejected"
    ).length;


    // İstatistik Kartları

    setAdminText("adminApprovalTotalCount", total);

    setAdminText("adminApprovalPendingCount", pending);

    setAdminText("adminApprovalApprovedCount", approved);

    setAdminText("adminApprovalRejectedCount", rejected);


    // Filtre Sayıları

    setAdminText("adminApprovalAllFilterCount", total);

    setAdminText("adminApprovalPendingFilterCount", pending);

    setAdminText("adminApprovalApprovedFilterCount", approved);

    setAdminText("adminApprovalRejectedFilterCount", rejected);


    // Toplam Kayıt Sayısı

    setAdminText(

        "adminApprovalRecordCount",

        total + " kayıt"

    );


    // Bekleyen Başvuru Bilgilendirmesi

    adminApprovalNotice.classList.toggle(

        "all-clear",

        pending === 0

    );


    const noticeIcon = adminApprovalNotice.querySelector(
        ".admin-approval-notice-icon i"
    );


    if (pending > 0) {

        setAdminText(

            "adminApprovalNoticeTitle",

            pending + " başvuru değerlendirilmeyi bekliyor"

        );


        setAdminText(

            "adminApprovalNoticeText",

            "Yeni usta başvurularını inceleyebilirsiniz."

        );


        noticeIcon.className = "fa-regular fa-clock";

        adminShowPendingBtn.hidden = false;

    } else {

        setAdminText(

            "adminApprovalNoticeTitle",

            "Bütün başvurular değerlendirildi"

        );


        setAdminText(

            "adminApprovalNoticeText",

            "Şu anda bekleyen usta başvurusu bulunmuyor."

        );


        noticeIcon.className = "fa-solid fa-circle-check";

        adminShowPendingBtn.hidden = true;

    }

}


// ==========================================
// 8. DURUM ETİKETİ OLUŞTURMA
// ==========================================

function setAdminApprovalStatusBadge(element, status) {

    const safeStatus = Object.hasOwn(
        adminApprovalStatusIcons,
        status
    ) ? status : null;


    element.className = "admin-status-badge";


    if (safeStatus) {

        element.classList.add(safeStatus);

    }


    const icon = document.createElement("i");


    icon.className =

        "fa-solid " +

        (
            safeStatus
                ? adminApprovalStatusIcons[safeStatus]
                : "fa-circle-info"
        );


    icon.setAttribute("aria-hidden", "true");


    element.replaceChildren(

        icon,

        document.createTextNode(

            " " + (
                safeStatus
                    ? adminStatusLabels[safeStatus]
                    : "Bilinmiyor"
            )

        )

    );

}


// ==========================================
// 9. DİNAMİK BAŞVURU SATIRI OLUŞTURMA
// ==========================================

function createAdminApprovalRow(technician) {

    const row = document.createElement("tr");


    row.dataset.technicianId = technician.id;

    row.dataset.status = technician.status;


    row.innerHTML = `

        <td>

            <div class="admin-table-user">

                <div class="admin-table-avatar"></div>

                <div class="admin-table-user-info">

                    <strong></strong>

                    <small></small>

                </div>

            </div>

        </td>

        <td class="admin-approval-specialty"></td>

        <td class="admin-approval-experience"></td>

        <td class="admin-approval-location"></td>

        <td class="admin-approval-date"></td>

        <td>

            <span class="admin-status-badge"></span>

        </td>

        <td>

            <button type="button"
                    class="admin-approval-detail-btn">

                <i class="fa-regular fa-eye"></i>

                İncele

            </button>

        </td>

    `;


    // Avatar

    const avatar = row.querySelector(
        ".admin-table-avatar"
    );


    avatar.textContent = getAdminInitials(
        technician.name
    );


    if (technician.status === "approved") {

        avatar.classList.add("green");

    } else if (technician.status === "pending") {

        avatar.classList.add("orange");

    } else {

        avatar.classList.add("indigo");

    }


    // Usta Adı

    row.querySelector(
        ".admin-table-user-info strong"
    ).textContent = technician.name;


    // Usta Numarası

    row.querySelector(
        ".admin-table-user-info small"
    ).textContent = "#" + technician.id;


    // Uzmanlık

    row.querySelector(
        ".admin-approval-specialty"
    ).textContent = technician.specialty;


    // Deneyim

    row.querySelector(
        ".admin-approval-experience"
    ).textContent = technician.experience + " yıl";


    // Hizmet Bölgesi

    row.querySelector(
        ".admin-approval-location"
    ).textContent = technician.location;


    // Başvuru Tarihi

    row.querySelector(
        ".admin-approval-date"
    ).textContent = formatAdminDate(
        technician.date
    );


    // Durum Etiketi

    setAdminApprovalStatusBadge(

        row.querySelector(".admin-status-badge"),

        technician.status

    );


    // İncele Butonu

    row.querySelector(
        ".admin-approval-detail-btn"
    ).dataset.technicianId = technician.id;


    return row;

}


// ==========================================
// 10. BAŞVURULARI LİSTELEME
// ==========================================

function renderAdminApprovals() {

    const searchValue = adminApprovalSearch.value

        .trim()

        .toLocaleLowerCase("tr-TR");


    const sortValue = adminApprovalSort.value;


    // Arama ve Durum Filtreleme

    const filteredTechnicians = adminTechnicians.filter(
        function (technician) {

            const matchesStatus =

                currentAdminApprovalFilter === "all" ||

                technician.status === currentAdminApprovalFilter;


            const searchText = [

                technician.id,

                "#" + technician.id,

                technician.name,

                technician.email,

                technician.specialty,

                technician.location

            ].join(" ").toLocaleLowerCase("tr-TR");


            const matchesSearch =
                searchText.includes(searchValue);


            return matchesStatus && matchesSearch;

        }
    );


    // Sıralama

    filteredTechnicians.sort(function (a, b) {

        switch (sortValue) {

            case "oldest":

                return new Date(a.date) - new Date(b.date);


            case "name-asc":

                return a.name.localeCompare(
                    b.name,
                    "tr-TR"
                );


            case "experience-high":

                return b.experience - a.experience;


            case "newest":

            default:

                return new Date(b.date) - new Date(a.date);

        }

    });


    // Eski Satırları Temizle

    adminApprovalsTableBody.replaceChildren();


    // Yeni Satırları Oluştur

    filteredTechnicians.forEach(function (technician) {

        adminApprovalsTableBody.appendChild(

            createAdminApprovalRow(technician)

        );

    });


    // Sonuç Sayısı

    setAdminText(

        "adminApprovalResultCount",

        filteredTechnicians.length +
        " başvuru gösteriliyor."

    );


    // Boş Sonuç Kontrolü

    const isEmpty = filteredTechnicians.length === 0;


    adminEmptyApprovals.hidden = !isEmpty;


    adminApprovalsTableBody.closest(
        ".admin-table-wrapper"
    ).hidden = isEmpty;


    if (isEmpty) {

        if (adminTechnicians.length === 0) {

            adminEmptyApprovalsText.textContent =

                "Henüz sisteme kayıtlı usta başvurusu bulunmuyor.";

        } else if (searchValue) {

            adminEmptyApprovalsText.textContent =

                "Arama kriterlerinize uygun usta başvurusu bulunamadı.";

        } else {

            adminEmptyApprovalsText.textContent =

                "Seçtiğiniz duruma uygun usta başvurusu bulunamadı.";

        }

    }


    updateAdminApprovalStats();

}


// ==========================================
// 11. DURUM FİLTRELERİ
// ==========================================

function setAdminApprovalFilter(filter) {

    const validFilters = [

        "all",

        "pending",

        "approved",

        "rejected"

    ];


    if (!validFilters.includes(filter)) {

        return;

    }


    currentAdminApprovalFilter = filter;


    adminApprovalFilterButtons.forEach(function (button) {

        const isActive =

            button.dataset.approvalFilter === filter;


        button.classList.toggle("active", isActive);


        button.setAttribute(

            "aria-pressed",

            String(isActive)

        );

    });

}


// Filtre Butonları

adminApprovalFilterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        clearAdminApprovalMessage(adminApprovalMessage);

        setAdminApprovalFilter(
            button.dataset.approvalFilter
        );

        renderAdminApprovals();

    });

});


// ==========================================
// 12. ARAMA VE SIRALAMA OLAYLARI
// ==========================================

adminApprovalSearch.addEventListener(
    "input",
    function () {

        clearAdminApprovalMessage(adminApprovalMessage);

        renderAdminApprovals();

    }
);


adminApprovalSort.addEventListener(
    "change",
    renderAdminApprovals
);


// ==========================================
// 13. FİLTRELERİ SIFIRLAMA
// ==========================================

function resetAdminApprovalFilters(filter = "all") {

    adminApprovalSearch.value = "";

    adminApprovalSort.value = "newest";

    setAdminApprovalFilter(filter);

    renderAdminApprovals();

}


adminResetApprovalBtn.addEventListener(
    "click",
    function () {

        clearAdminApprovalMessage(adminApprovalMessage);

        resetAdminApprovalFilters();

        adminApprovalSearch.focus();

    }
);


// Bekleyenleri Gör

adminShowPendingBtn.addEventListener(
    "click",
    function () {

        clearAdminApprovalMessage(adminApprovalMessage);

        resetAdminApprovalFilters("pending");

        adminApprovalSearch.focus();

    }
);


// ==========================================
// 14. MODAL ELEMANLARI
// ==========================================

const adminApprovalDetailModal = document.querySelector(
    "#adminApprovalDetailModal"
);

const adminApproveModal = document.querySelector(
    "#adminApproveModal"
);

const adminRejectModal = document.querySelector(
    "#adminRejectModal"
);


const adminCloseApprovalDetailBtn = document.querySelector(
    "#adminCloseApprovalDetailBtn"
);

const adminApprovalDetailCloseBtn = document.querySelector(
    "#adminApprovalDetailCloseBtn"
);

const adminApprovalDetailApproveBtn = document.querySelector(
    "#adminApprovalDetailApproveBtn"
);

const adminApprovalDetailRejectBtn = document.querySelector(
    "#adminApprovalDetailRejectBtn"
);

const adminCancelApproveBtn = document.querySelector(
    "#adminCancelApproveBtn"
);

const adminConfirmApproveBtn = document.querySelector(
    "#adminConfirmApproveBtn"
);

const adminCloseRejectModalBtn = document.querySelector(
    "#adminCloseRejectModalBtn"
);

const adminCancelRejectBtn = document.querySelector(
    "#adminCancelRejectBtn"
);


// ==========================================
// 15. REDDETME FORMU ELEMANLARI
// ==========================================

const adminRejectApprovalForm = document.querySelector(
    "#adminRejectApprovalForm"
);

const adminRejectionReasonType = document.querySelector(
    "#adminRejectionReasonType"
);

const adminRejectionDescription = document.querySelector(
    "#adminRejectionDescription"
);

const adminRejectionCharacterCount = document.querySelector(
    "#adminRejectionCharacterCount"
);

const adminRejectFormMessage = document.querySelector(
    "#adminRejectFormMessage"
);


// ==========================================
// 16. ORTAK MODAL AÇMA FONKSİYONU
// ==========================================

function openAdminApprovalModal(modal, focusElement) {

    // İlk Pencere Açılırken

    if (!activeAdminApprovalModal) {

        previousAdminApprovalFocus =
            document.activeElement;


        previousAdminApprovalOverflow =
            document.body.style.overflow;

    } else {

        // Önceki Pencereyi Gizle

        activeAdminApprovalModal.hidden = true;

    }


    closeAdminNotifications();


    activeAdminApprovalModal = modal;


    modal.hidden = false;


    document.body.style.overflow = "hidden";


    if (focusElement) {

        focusElement.focus();

    }


    // Arka Plan Etkileşimini Engelle

    adminLayout.inert = true;

}


// ==========================================
// 17. ORTAK MODAL KAPATMA FONKSİYONU
// ==========================================

function closeAdminApprovalModal(restoreFocus = true) {

    if (!activeAdminApprovalModal) {

        return;

    }


    activeAdminApprovalModal.hidden = true;

    activeAdminApprovalModal = null;

    selectedAdminApprovalId = null;


    document.body.style.overflow =
        previousAdminApprovalOverflow;


    adminLayout.inert = false;


    // Ret Formunu Temizle

    adminRejectApprovalForm.reset();

    updateAdminRejectionCounter();

    clearAdminApprovalMessage(adminRejectFormMessage);


    // Önceki Butona Odağı Geri Ver

    if (restoreFocus) {

        if (

            previousAdminApprovalFocus &&

            previousAdminApprovalFocus.isConnected &&

            previousAdminApprovalFocus.getClientRects().length > 0

        ) {

            previousAdminApprovalFocus.focus();

        } else {

            adminApprovalSearch.focus();

        }

    }


    previousAdminApprovalFocus = null;

}


// ==========================================
// 18. BAŞVURU DETAY PENCERESİ
// ==========================================

function openAdminApprovalDetail(technicianId) {

    const technician = findAdminTechnician(
        technicianId
    );


    if (!technician) {

        return;

    }


    selectedAdminApprovalId = technicianId;


    // Başvuru Numarası

    setAdminText(

        "adminApprovalDetailId",

        "BAŞVURU #" + technician.id

    );


    // Profil Bilgileri

    setAdminText(

        "adminApprovalDetailAvatar",

        getAdminInitials(technician.name)

    );


    setAdminText(

        "adminApprovalDetailName",

        technician.name

    );


    setAdminText(

        "adminApprovalDetailSpecialty",

        technician.specialty

    );


    // Detay Bilgileri

    setAdminText(

        "adminApprovalDetailTechnicianId",

        technician.id

    );


    setAdminText(

        "adminApprovalDetailEmail",

        technician.email

    );


    setAdminText(

        "adminApprovalDetailService",

        technician.specialty

    );


    setAdminText(

        "adminApprovalDetailExperience",

        technician.experience + " yıl"

    );


    setAdminText(

        "adminApprovalDetailLocation",

        technician.location

    );


    setAdminText(

        "adminApprovalDetailDate",

        formatAdminDate(technician.date)

    );


    // Durum Etiketi

    const statusBadge = document.querySelector(
        "#adminApprovalDetailStatus"
    );


    setAdminApprovalStatusBadge(

        statusBadge,

        technician.status

    );


    // Onaylama ve Reddetme Butonları

    const isPending =
        technician.status === "pending";


    adminApprovalDetailApproveBtn.hidden = !isPending;

    adminApprovalDetailRejectBtn.hidden = !isPending;


    // Duruma Göre Bilgilendirme

    const notices = {

        pending:

            "Başvuruyu onayladığınızda usta, sistem üzerinden hizmet taleplerine teklif verebilecek.",


        approved:

            "Bu ustanın başvurusu onaylanmıştır. Hizmet verme yetkisi backend tarafından kontrol edilecektir.",


        rejected:

            "Bu ustanın başvurusu reddedilmiştir. Hizmet verme yetkisi bulunmamaktadır."

    };


    setAdminText(

        "adminApprovalDetailNotice",

        notices[technician.status] ||
        "Başvuru durumu hakkında bilgi bulunmuyor."

    );


    // Ret Nedeni Alanı

    const rejectionInfo = document.querySelector(
        "#adminApprovalRejectionInfo"
    );


    rejectionInfo.hidden =
        technician.status !== "rejected";


    if (technician.status === "rejected") {

        const reasonLabel =

            adminRejectionReasonLabels[
            technician.rejectionReason
            ] || "Ret nedeni belirtilmemiş.";


        const description =

            technician.rejectionDescription ||

            "Bu örnek başvuru için ret açıklaması bulunmuyor.";


        setAdminText(

            "adminApprovalDetailRejectionReason",

            reasonLabel + "\n\n" + description

        );

    } else {

        setAdminText(
            "adminApprovalDetailRejectionReason",
            ""
        );

    }


    // Pencereyi Aç

    openAdminApprovalModal(

        adminApprovalDetailModal,

        adminCloseApprovalDetailBtn

    );


    adminApprovalDetailModal.querySelector(
        ".admin-approval-detail-body"
    ).scrollTop = 0;

}


// ==========================================
// 19. DETAY BUTONLARI
// ==========================================

adminApprovalsTableBody.addEventListener(
    "click",
    function (event) {

        const button = event.target.closest(
            ".admin-approval-detail-btn"
        );


        if (!button) {

            return;

        }


        openAdminApprovalDetail(
            button.dataset.technicianId
        );

    }
);


adminCloseApprovalDetailBtn.addEventListener(
    "click",
    function () {

        closeAdminApprovalModal();

    }
);


adminApprovalDetailCloseBtn.addEventListener(
    "click",
    function () {

        closeAdminApprovalModal();

    }
);


// ==========================================
// 20. ONAYLAMA PENCERESİNİ AÇMA
// ==========================================

function openAdminApproveModal() {

    const technician = findAdminTechnician(
        selectedAdminApprovalId
    );


    if (!technician || technician.status !== "pending") {

        return;

    }


    setAdminText(

        "adminApproveTechnicianId",

        technician.id

    );


    setAdminText(

        "adminApproveTechnicianName",

        technician.name

    );


    setAdminText(

        "adminApproveTechnicianSpecialty",

        technician.specialty

    );


    openAdminApprovalModal(

        adminApproveModal,

        adminCancelApproveBtn

    );

}


adminApprovalDetailApproveBtn.addEventListener(

    "click",

    openAdminApproveModal

);


// ==========================================
// 21. ONAYLAMA İŞLEMİ
// ==========================================

function approveAdminTechnician(technicianId) {

    const technician = findAdminTechnician(
        technicianId
    );


    // Yalnızca Bekleyen Başvurular Onaylanabilir

    if (!technician || technician.status !== "pending") {

        return false;

    }


    // Usta Durumunu Güncelle

    technician.status = "approved";
    technician.accountStatus = "active";

    technician.accountUpdatedAt =
        new Date().toISOString();

    technician.inactiveReason = null;

    technician.inactiveAt = null;


    technician.reviewedAt =
        new Date().toISOString();


    technician.rejectionReason = null;

    technician.rejectionDescription = null;


    // Son Aktiviteler Kaydı

    addAdminActivity(

        "Usta başvurusu onaylandı",

        technician.name +
        " adlı ustanın başvurusu onaylandı.",

        "green"

    );


    return true;

}


// ==========================================
// 22. BÜTÜN İLGİLİ BÖLÜMLERİ GÜNCELLE
// ==========================================

function refreshAdminApprovalViews() {

    // Usta Onayları

    renderAdminApprovals();


    // Usta Yönetimi

    renderAdminTechnicians();


    // Genel Bakış ve Sidebar

    updateAdminDashboard();

}


// ==========================================
// 23. ONAYLAMA BUTONU
// ==========================================

adminConfirmApproveBtn.addEventListener(
    "click",
    function () {

        const technician = findAdminTechnician(
            selectedAdminApprovalId
        );


        if (!technician || !approveAdminTechnician(technician.id)) {

            closeAdminApprovalModal(false);

            refreshAdminApprovalViews();


            showAdminApprovalMessage(

                adminApprovalMessage,

                "Başvuru onaylanamadı. Başvurunun durumunu kontrol ediniz.",

                "error"

            );


            adminApprovalSearch.focus();

            return;

        }


        const technicianName = technician.name;


        closeAdminApprovalModal(false);


        refreshAdminApprovalViews();


        showAdminApprovalMessage(

            adminApprovalMessage,

            technicianName +
            " adlı ustanın başvurusu başarıyla onaylandı (demo).",

            "success"

        );


        adminApprovalSearch.focus();

    }
);


// Vazgeç - Detay Penceresine Dön

adminCancelApproveBtn.addEventListener(
    "click",
    function () {

        openAdminApprovalDetail(
            selectedAdminApprovalId
        );

    }
);


// ==========================================
// 24. REDDETME PENCERESİNİ AÇMA
// ==========================================

function openAdminRejectModal() {

    const technician = findAdminTechnician(
        selectedAdminApprovalId
    );


    if (!technician || technician.status !== "pending") {

        return;

    }


    // Önceki Form Bilgilerini Temizle

    adminRejectApprovalForm.reset();

    updateAdminRejectionCounter();

    clearAdminApprovalMessage(adminRejectFormMessage);


    // Usta Bilgileri

    setAdminText(

        "adminRejectTechnicianId",

        "#" + technician.id

    );


    setAdminText(

        "adminRejectTechnicianName",

        technician.name

    );


    setAdminText(

        "adminRejectTechnicianSpecialty",

        technician.specialty

    );


    openAdminApprovalModal(

        adminRejectModal,

        adminRejectionReasonType

    );


    adminRejectModal.querySelector(
        ".admin-reject-modal-body"
    ).scrollTop = 0;

}


adminApprovalDetailRejectBtn.addEventListener(

    "click",

    openAdminRejectModal

);


// ==========================================
// 25. RET AÇIKLAMASI KARAKTER SAYACI
// ==========================================

function updateAdminRejectionCounter() {

    const characterCount =
        adminRejectionDescription.value.length;


    adminRejectionCharacterCount.textContent =

        characterCount + " / 500";


    adminRejectionCharacterCount.classList.toggle(

        "limit-reached",

        characterCount >= 500

    );

}


adminRejectionDescription.addEventListener(

    "input",

    updateAdminRejectionCounter

);


adminRejectApprovalForm.addEventListener(
    "input",
    function () {

        clearAdminApprovalMessage(adminRejectFormMessage);

    }
);


// ==========================================
// 26. REDDETME İŞLEMİ
// ==========================================

function rejectAdminTechnician(
    technicianId,
    reason,
    description
) {

    const technician = findAdminTechnician(
        technicianId
    );


    if (!technician || technician.status !== "pending") {

        return false;

    }


    // Ret Nedeni Kontrolü

    if (!Object.hasOwn(
        adminRejectionReasonLabels,
        reason
    )) {

        return false;

    }


    // Açıklama Kontrolü

    const cleanDescription = description.trim();


    if (

        cleanDescription.length < 10 ||

        cleanDescription.length > 500

    ) {

        return false;

    }


    // Usta Durumunu Güncelle

    technician.status = "rejected";


    technician.reviewedAt =
        new Date().toISOString();


    technician.rejectionReason = reason;


    technician.rejectionDescription = cleanDescription;


    // Son Aktiviteler Kaydı

    addAdminActivity(

        "Usta başvurusu reddedildi",

        technician.name +
        " adlı ustanın başvurusu reddedildi.",

        "red"

    );


    return true;

}


// ==========================================
// 27. REDDETME FORMU GÖNDERİMİ
// ==========================================

adminRejectApprovalForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        const technician = findAdminTechnician(
            selectedAdminApprovalId
        );


        const reason = adminRejectionReasonType.value;


        const description =
            adminRejectionDescription.value.trim();


        // Usta Durumu Kontrolü

        if (!technician || technician.status !== "pending") {

            showAdminApprovalMessage(

                adminRejectFormMessage,

                "Bu başvuru artık değerlendirilemez.",

                "error"

            );

            return;

        }


        // Ret Nedeni Kontrolü

        if (!Object.hasOwn(
            adminRejectionReasonLabels,
            reason
        )) {

            showAdminApprovalMessage(

                adminRejectFormMessage,

                "Lütfen geçerli bir reddetme nedeni seçiniz.",

                "error"

            );

            adminRejectionReasonType.focus();

            return;

        }


        // Minimum Karakter Kontrolü

        if (description.length < 10) {

            showAdminApprovalMessage(

                adminRejectFormMessage,

                "Ret açıklaması en az 10 karakter olmalıdır.",

                "error"

            );

            adminRejectionDescription.focus();

            return;

        }


        // Maksimum Karakter Kontrolü

        if (description.length > 500) {

            showAdminApprovalMessage(

                adminRejectFormMessage,

                "Ret açıklaması en fazla 500 karakter olabilir.",

                "error"

            );

            adminRejectionDescription.focus();

            return;

        }


        // Reddetme İşlemini Gerçekleştir

        const isRejected = rejectAdminTechnician(

            technician.id,

            reason,

            description

        );


        if (!isRejected) {

            showAdminApprovalMessage(

                adminRejectFormMessage,

                "Başvuru reddedilemedi. Bilgileri kontrol ediniz.",

                "error"

            );

            return;

        }


        const technicianName = technician.name;


        // Pencereyi Kapat

        closeAdminApprovalModal(false);


        // İlgili Bölümleri Güncelle

        refreshAdminApprovalViews();


        // Başarılı İşlem Mesajı

        showAdminApprovalMessage(

            adminApprovalMessage,

            technicianName +
            " adlı ustanın başvurusu reddedildi (demo).",

            "success"

        );


        adminApprovalSearch.focus();

    }
);


// ==========================================
// 28. REDDETME PENCERESİ KAPATMA
// ==========================================

function cancelAdminRejection() {

    adminRejectApprovalForm.reset();

    updateAdminRejectionCounter();

    clearAdminApprovalMessage(adminRejectFormMessage);


    // Başvuru Detayına Dön

    openAdminApprovalDetail(
        selectedAdminApprovalId
    );

}


adminCancelRejectBtn.addEventListener(

    "click",

    cancelAdminRejection

);


adminCloseRejectModalBtn.addEventListener(

    "click",

    cancelAdminRejection

);


// ==========================================
// 29. MODAL DIŞINA TIKLAMA
// ==========================================

adminApprovalDetailModal.addEventListener(
    "click",
    function (event) {

        if (event.target === adminApprovalDetailModal) {

            closeAdminApprovalModal();

        }

    }
);


adminApproveModal.addEventListener(
    "click",
    function (event) {

        if (event.target === adminApproveModal) {

            openAdminApprovalDetail(
                selectedAdminApprovalId
            );

        }

    }
);


adminRejectModal.addEventListener(
    "click",
    function (event) {

        if (event.target === adminRejectModal) {

            cancelAdminRejection();

        }

    }
);


// ==========================================
// 30. ESC VE TAB KLAVYE KONTROLÜ
// ==========================================

document.addEventListener(
    "keydown",
    function (event) {

        if (!activeAdminApprovalModal) {

            return;

        }


        if (event.key === "Escape") {

            event.preventDefault();


            if (activeAdminApprovalModal === adminRejectModal) {

                cancelAdminRejection();

            } else if (

                activeAdminApprovalModal === adminApproveModal

            ) {

                openAdminApprovalDetail(
                    selectedAdminApprovalId
                );

            } else {

                closeAdminApprovalModal();

            }


            return;

        }


        // Odağın Pencere Dışına Çıkmasını Engelle

        trapAdminFocus(

            event,

            activeAdminApprovalModal

        );

    }
);


// ==========================================
// 31. GENEL BAKIŞ İLE BAĞLANTI
// ==========================================

adminRecentApprovalsBody.addEventListener(
    "click",
    function (event) {

        const button = event.target.closest(
            ".admin-table-action-btn[data-technician-id]"
        );


        if (!button) {

            return;

        }


        event.preventDefault();

        event.stopPropagation();


        // Usta Onayları Bölümüne Git

        showAdminSection("approvals");


        // Önceki Filtreleri Temizle

        clearAdminApprovalMessage(adminApprovalMessage);

        resetAdminApprovalFilters("pending");


        // İlgili Ustanın Detayını Aç

        openAdminApprovalDetail(
            button.dataset.technicianId
        );

    }
);


// ==========================================
// 32. BAŞLANGIÇ İŞLEMLERİ
// ==========================================

setAdminApprovalFilter("pending");

renderAdminApprovals();

updateAdminRejectionCounter();


// ==========================================
// SMART TESİSAT - ADMIN STUDIO
// USTA YÖNETİMİ
// ==========================================


// ==========================================
// 1. HESAP DURUMU ALANLARINI HAZIRLA
// ==========================================

adminTechnicians.forEach(function (technician) {

    if (!Object.hasOwn(technician, "accountStatus")) {

        technician.accountStatus = "active";

    }

    technician.inactiveReason =
        technician.inactiveReason || null;

    technician.inactiveAt =
        technician.inactiveAt || null;

    technician.accountUpdatedAt =
        technician.accountUpdatedAt || null;

});


// ==========================================
// 2. HTML ELEMANLARI
// ==========================================

const adminTechnicianSearch =
    document.querySelector("#adminTechnicianSearch");

const adminTechnicianSpecialtyFilter =
    document.querySelector("#adminTechnicianSpecialtyFilter");

const adminTechnicianStatusFilter =
    document.querySelector("#adminTechnicianStatusFilter");

const adminTechnicianSort =
    document.querySelector("#adminTechnicianSort");

const adminTechniciansTableBody =
    document.querySelector("#adminTechniciansTableBody");

const adminEmptyTechnicians =
    document.querySelector("#adminEmptyTechnicians");

const adminEmptyTechniciansText =
    document.querySelector("#adminEmptyTechniciansText");

const adminTechnicianMessage =
    document.querySelector("#adminTechnicianMessage");

const adminClearTechnicianFilters =
    document.querySelector("#adminClearTechnicianFilters");

const adminResetTechniciansBtn =
    document.querySelector("#adminResetTechniciansBtn");


// ==========================================
// 3. BAŞLANGIÇ DEĞİŞKENLERİ
// ==========================================

let selectedAdminTechnicianId = null;

let selectedAdminTechnicianAction = null;

let activeAdminTechnicianModal = null;

let previousAdminTechnicianFocus = null;

let previousAdminTechnicianOverflow = "";


// ==========================================
// 4. ONAYLI USTALARI GETİR
// ==========================================

function getAdminApprovedTechnicians() {

    return adminTechnicians.filter(function (technician) {

        return technician.status === "approved";

    });

}


// ==========================================
// 5. HESAP DURUMU KONTROLÜ
// ==========================================

function getAdminTechnicianAccountStatus(technician) {

    return technician.accountStatus === "inactive"

        ? "inactive"

        : "active";

}


// ==========================================
// 6. PUAN BİÇİMLENDİRME
// ==========================================

function formatAdminTechnicianRating(rating) {

    if (!Number.isFinite(rating) || rating <= 0 || rating > 5) {

        return "-";

    }

    return rating.toLocaleString("tr-TR", {

        minimumFractionDigits: 1,

        maximumFractionDigits: 1

    });

}


// ==========================================
// 7. İSTATİSTİKLERİ GÜNCELLE
// ==========================================

function updateAdminTechnicianStats() {

    const approvedTechnicians =
        getAdminApprovedTechnicians();


    const total = approvedTechnicians.length;


    const active = approvedTechnicians.filter(

        technician =>
            getAdminTechnicianAccountStatus(technician) === "active"

    ).length;


    const inactive = approvedTechnicians.filter(

        technician =>
            getAdminTechnicianAccountStatus(technician) === "inactive"

    ).length;


    // Sadece puanı bulunan ustalar

    const ratedTechnicians = approvedTechnicians.filter(

        technician =>

            Number.isFinite(technician.rating) &&

            technician.rating > 0 &&

            technician.rating <= 5

    );


    const averageRating = ratedTechnicians.length > 0

        ? ratedTechnicians.reduce(

            (sum, technician) => sum + technician.rating,

            0

        ) / ratedTechnicians.length

        : 0;


    setAdminText("adminTechnicianTotalCount", total);

    setAdminText("adminTechnicianActiveCount", active);

    setAdminText("adminTechnicianInactiveCount", inactive);

    setAdminText(

        "adminTechnicianAverageRating",

        formatAdminTechnicianRating(averageRating)

    );

    setAdminText(

        "adminTechnicianRecordCount",

        total + " kayıt"

    );

}


// ==========================================
// 8. AVATAR RENGİ
// ==========================================

function getAdminTechnicianAvatarColor(technicianId) {

    const colors = [

        "indigo",

        "purple",

        "green",

        "orange",

        "blue"

    ];


    const number = Number(

        technicianId.replace(/\D/g, "")

    );


    return colors[Math.max(0, number - 1) % colors.length]

        || "indigo";

}


// ==========================================
// 9. DİNAMİK USTA TABLO SATIRI
// ==========================================

function createAdminTechnicianRow(technician) {

    const row = document.createElement("tr");

    const accountStatus =
        getAdminTechnicianAccountStatus(technician);


    row.dataset.technicianId = technician.id;

    row.dataset.accountStatus = accountStatus;


    row.innerHTML = `

        <td>

            <div class="admin-table-user">

                <div class="admin-table-avatar"></div>

                <div class="admin-table-user-info">

                    <strong></strong>

                    <small></small>

                </div>

            </div>

        </td>

        <td>

            <span class="admin-technician-specialty-tag"></span>

        </td>

        <td class="admin-technician-experience"></td>

        <td>

            <span class="admin-technician-rating">

                <i class="fa-solid fa-star"
                   aria-hidden="true"></i>

                <strong></strong>

            </span>

        </td>

        <td class="admin-technician-location"></td>

        <td>

            <span class="admin-technician-account-status"></span>

        </td>

        <td>

            <button type="button"
                    class="admin-technician-detail-btn">

                <i class="fa-regular fa-eye"></i>

                İncele

            </button>

        </td>

    `;


    // Avatar

    const avatar = row.querySelector(
        ".admin-table-avatar"
    );


    avatar.textContent = getAdminInitials(
        technician.name
    );


    avatar.classList.add(

        getAdminTechnicianAvatarColor(technician.id)

    );


    // Usta bilgileri

    row.querySelector(
        ".admin-table-user-info strong"
    ).textContent = technician.name;


    row.querySelector(
        ".admin-table-user-info small"
    ).textContent = "#" + technician.id;


    // Uzmanlık

    row.querySelector(
        ".admin-technician-specialty-tag"
    ).textContent = technician.specialty;


    // Deneyim

    row.querySelector(
        ".admin-technician-experience"
    ).textContent = technician.experience + " yıl";


    // Puan

    const ratingElement = row.querySelector(
        ".admin-technician-rating"
    );


    const formattedRating =
        formatAdminTechnicianRating(technician.rating);


    ratingElement.querySelector("strong").textContent =
        formattedRating;


    ratingElement.classList.toggle(

        "no-rating",

        formattedRating === "-"

    );


    ratingElement.setAttribute(

        "aria-label",

        formattedRating === "-"

            ? "Henüz değerlendirme yok"

            : formattedRating + " / 5 puan"

    );


    // Hizmet bölgesi

    row.querySelector(
        ".admin-technician-location"
    ).textContent = technician.location;


    // Hesap durumu

    const statusElement = row.querySelector(
        ".admin-technician-account-status"
    );


    statusElement.classList.add(accountStatus);


    statusElement.textContent =

        accountStatus === "active"

            ? "Aktif"

            : "Pasif";


    // İncele butonu

    const detailButton = row.querySelector(
        ".admin-technician-detail-btn"
    );


    detailButton.dataset.technicianId = technician.id;


    detailButton.setAttribute(

        "aria-label",

        technician.name + " adlı ustanın profilini incele"

    );


    return row;

}


// ==========================================
// 10. USTALARI LİSTELE
// ==========================================

function renderAdminTechnicians() {

    const searchValue = adminTechnicianSearch.value

        .trim()

        .toLocaleLowerCase("tr-TR");


    const specialtyValue =
        adminTechnicianSpecialtyFilter.value;


    const statusValue =
        adminTechnicianStatusFilter.value;


    const sortValue =
        adminTechnicianSort.value;


    const approvedTechnicians =
        getAdminApprovedTechnicians();


    // Arama ve filtreleme

    const filteredTechnicians = approvedTechnicians.filter(

        function (technician) {

            const searchText = [

                technician.id,

                "#" + technician.id,

                technician.name,

                technician.email,

                technician.specialty,

                technician.location

            ].join(" ").toLocaleLowerCase("tr-TR");


            const matchesSearch =
                searchText.includes(searchValue);


            const matchesSpecialty =

                specialtyValue === "all" ||

                technician.specialty === specialtyValue;


            const matchesStatus =

                statusValue === "all" ||

                getAdminTechnicianAccountStatus(technician)
                === statusValue;


            return (

                matchesSearch &&

                matchesSpecialty &&

                matchesStatus

            );

        }

    );


    // Sıralama

    filteredTechnicians.sort(function (a, b) {

        switch (sortValue) {

            case "oldest":

                return new Date(a.date) - new Date(b.date);


            case "name-asc":

                return a.name.localeCompare(b.name, "tr-TR");


            case "rating-high":

                return (b.rating || 0) - (a.rating || 0);


            case "experience-high":

                return b.experience - a.experience;


            case "newest":

            default:

                return new Date(b.date) - new Date(a.date);

        }

    });


    // Eski tablo satırlarını temizle

    adminTechniciansTableBody.replaceChildren();


    // Yeni satırları oluştur

    filteredTechnicians.forEach(function (technician) {

        adminTechniciansTableBody.appendChild(

            createAdminTechnicianRow(technician)

        );

    });


    // Sonuç sayısı

    setAdminText(

        "adminTechnicianResultCount",

        filteredTechnicians.length + " usta gösteriliyor."

    );


    // Boş sonuç alanı

    const isEmpty = filteredTechnicians.length === 0;


    adminEmptyTechnicians.hidden = !isEmpty;


    adminTechniciansTableBody.closest(
        ".admin-table-wrapper"
    ).hidden = isEmpty;


    if (isEmpty) {

        adminEmptyTechniciansText.textContent =

            approvedTechnicians.length === 0

                ? "Henüz onaylanmış usta bulunmuyor."

                : "Arama ve filtreleme kriterlerinize uygun usta bulunamadı.";

    }


    updateAdminTechnicianStats();

}


// ==========================================
// 11. ARAMA VE FİLTRELEME OLAYLARI
// ==========================================

adminTechnicianSearch.addEventListener(

    "input",

    function () {

        clearAdminApprovalMessage(adminTechnicianMessage);

        renderAdminTechnicians();

    }

);


[

    adminTechnicianSpecialtyFilter,

    adminTechnicianStatusFilter,

    adminTechnicianSort

].forEach(function (element) {

    element.addEventListener("change", function () {

        clearAdminApprovalMessage(adminTechnicianMessage);

        renderAdminTechnicians();

    });

});


// ==========================================
// 12. FİLTRELERİ TEMİZLE
// ==========================================

function resetAdminTechnicianFilters() {

    adminTechnicianSearch.value = "";

    adminTechnicianSpecialtyFilter.value = "all";

    adminTechnicianStatusFilter.value = "all";

    adminTechnicianSort.value = "newest";


    clearAdminApprovalMessage(adminTechnicianMessage);


    renderAdminTechnicians();

}


[

    adminClearTechnicianFilters,

    adminResetTechniciansBtn

].forEach(function (button) {

    button.addEventListener("click", function () {

        resetAdminTechnicianFilters();

        adminTechnicianSearch.focus();

    });

});


// ==========================================
// 13. MODAL ELEMANLARI
// ==========================================

const adminTechnicianDetailModal =
    document.querySelector("#adminTechnicianDetailModal");

const adminTechnicianStatusModal =
    document.querySelector("#adminTechnicianStatusModal");

const adminCloseTechnicianDetailBtn =
    document.querySelector("#adminCloseTechnicianDetailBtn");

const adminTechnicianDetailCloseBtn =
    document.querySelector("#adminTechnicianDetailCloseBtn");

const adminDeactivateTechnicianBtn =
    document.querySelector("#adminDeactivateTechnicianBtn");

const adminActivateTechnicianBtn =
    document.querySelector("#adminActivateTechnicianBtn");

const adminCloseTechnicianStatusBtn =
    document.querySelector("#adminCloseTechnicianStatusBtn");

const adminCancelTechnicianStatusBtn =
    document.querySelector("#adminCancelTechnicianStatusBtn");

const adminConfirmTechnicianStatusBtn =
    document.querySelector("#adminConfirmTechnicianStatusBtn");


// ==========================================
// 14. HESAP DURUMU FORM ELEMANLARI
// ==========================================

const adminTechnicianStatusForm =
    document.querySelector("#adminTechnicianStatusForm");

const adminTechnicianStatusReasonArea =
    document.querySelector("#adminTechnicianStatusReasonArea");

const adminTechnicianStatusReason =
    document.querySelector("#adminTechnicianStatusReason");

const adminTechnicianStatusReasonCount =
    document.querySelector("#adminTechnicianStatusReasonCount");

const adminTechnicianStatusMessage =
    document.querySelector("#adminTechnicianStatusMessage");


// ==========================================
// 15. ORTAK MODAL AÇMA
// ==========================================

function openAdminTechnicianModal(modal, focusElement) {

    if (!activeAdminTechnicianModal) {

        previousAdminTechnicianFocus =
            document.activeElement;


        previousAdminTechnicianOverflow =
            document.body.style.overflow;

    } else {

        activeAdminTechnicianModal.hidden = true;

    }


    closeAdminNotifications();


    activeAdminTechnicianModal = modal;

    modal.hidden = false;


    document.body.style.overflow = "hidden";


    if (focusElement) {

        focusElement.focus();

    }


    adminLayout.inert = true;

}


// ==========================================
// 16. ORTAK MODAL KAPATMA
// ==========================================

function closeAdminTechnicianModal(restoreFocus = true) {

    if (!activeAdminTechnicianModal) {

        return;

    }


    activeAdminTechnicianModal.hidden = true;

    activeAdminTechnicianModal = null;


    selectedAdminTechnicianId = null;

    selectedAdminTechnicianAction = null;


    adminLayout.inert = false;


    document.body.style.overflow =
        previousAdminTechnicianOverflow;


    resetAdminTechnicianStatusForm();


    if (restoreFocus) {

        if (

            previousAdminTechnicianFocus &&

            previousAdminTechnicianFocus.isConnected &&

            previousAdminTechnicianFocus.getClientRects().length > 0

        ) {

            previousAdminTechnicianFocus.focus();

        } else {

            adminTechnicianSearch.focus();

        }

    }


    previousAdminTechnicianFocus = null;

}


// ==========================================
// 17. USTA PROFİL DETAYINI AÇ
// ==========================================

function openAdminTechnicianDetail(technicianId) {

    const technician = findAdminTechnician(technicianId);


    if (!technician || technician.status !== "approved") {

        return;

    }


    selectedAdminTechnicianId = technicianId;


    const accountStatus =
        getAdminTechnicianAccountStatus(technician);


    const isActive = accountStatus === "active";


    // Profil bilgileri

    setAdminText(

        "adminTechnicianDetailReference",

        "USTA #" + technician.id

    );


    setAdminText(

        "adminTechnicianDetailAvatar",

        getAdminInitials(technician.name)

    );


    setAdminText(

        "adminTechnicianDetailName",

        technician.name

    );


    setAdminText(

        "adminTechnicianDetailSpecialty",

        technician.specialty

    );


    // Mesleki istatistikler

    setAdminText(

        "adminTechnicianDetailExperience",

        technician.experience + " yıl"

    );


    const rating =
        formatAdminTechnicianRating(technician.rating);


    setAdminText(

        "adminTechnicianDetailRating",

        rating === "-" ? "-" : rating + " / 5"

    );


    setAdminText(

        "adminTechnicianDetailId",

        technician.id

    );


    // Diğer bilgiler

    setAdminText(

        "adminTechnicianDetailEmail",

        technician.email

    );


    setAdminText(

        "adminTechnicianDetailLocation",

        technician.location

    );


    setAdminText(

        "adminTechnicianDetailDate",

        formatAdminDate(technician.date)

    );


    setAdminText(

        "adminTechnicianDetailService",

        technician.specialty

    );


    // Hesap durumu etiketi

    const statusBadge = document.querySelector(
        "#adminTechnicianDetailStatus"
    );


    statusBadge.className =
        "admin-status-badge " + accountStatus;


    const statusIcon = document.createElement("i");


    statusIcon.className = isActive

        ? "fa-solid fa-circle-check"

        : "fa-solid fa-circle-xmark";


    statusIcon.setAttribute("aria-hidden", "true");


    statusBadge.replaceChildren(

        statusIcon,

        document.createTextNode(

            isActive ? " Aktif Hesap" : " Pasif Hesap"

        )

    );


    // İşlem butonları

    adminDeactivateTechnicianBtn.hidden = !isActive;

    adminActivateTechnicianBtn.hidden = isActive;


    // Pasif hesap bilgileri

    const inactiveInfo = document.querySelector(
        "#adminTechnicianInactiveInfo"
    );


    inactiveInfo.hidden = isActive;


    if (!isActive) {

        setAdminText(

            "adminTechnicianInactiveReason",

            technician.inactiveReason ||

            "İşlem nedeni belirtilmemiş."

        );


        setAdminText(

            "adminTechnicianInactiveDate",

            technician.inactiveAt

                ? "İşlem tarihi: " +
                formatAdminDate(technician.inactiveAt)

                : "İşlem tarihi belirtilmemiş."

        );

    } else {

        setAdminText("adminTechnicianInactiveReason", "");

        setAdminText("adminTechnicianInactiveDate", "");

    }


    // Bilgilendirme

    setAdminText(

        "adminTechnicianDetailNotice",

        isActive

            ? "Bu usta onaylı ve aktif durumdadır. Gerçek teklif verme yetkisi backend tarafından kontrol edilecektir."

            : "Bu ustanın hesabı pasif durumdadır. Başvuru onayı ve geçmiş hizmet kayıtları korunmaktadır."

    );


    openAdminTechnicianModal(

        adminTechnicianDetailModal,

        adminCloseTechnicianDetailBtn

    );


    adminTechnicianDetailModal.querySelector(

        ".admin-technician-detail-body"

    ).scrollTop = 0;

}


// ==========================================
// 18. TABLO İNCELE BUTONLARI
// ==========================================

adminTechniciansTableBody.addEventListener(

    "click",

    function (event) {

        const button = event.target.closest(

            ".admin-technician-detail-btn"

        );


        if (!button) {

            return;

        }


        openAdminTechnicianDetail(

            button.dataset.technicianId

        );

    }

);


[

    adminCloseTechnicianDetailBtn,

    adminTechnicianDetailCloseBtn

].forEach(function (button) {

    button.addEventListener("click", function () {

        closeAdminTechnicianModal();

    });

});


// ==========================================
// 19. KARAKTER SAYACI
// ==========================================

function updateAdminTechnicianReasonCounter() {

    const count =
        adminTechnicianStatusReason.value.length;


    adminTechnicianStatusReasonCount.textContent =

        count + " / 500";


    adminTechnicianStatusReasonCount.classList.toggle(

        "limit-reached",

        count >= 500

    );

}


adminTechnicianStatusReason.addEventListener(

    "input",

    function () {

        updateAdminTechnicianReasonCounter();


        clearAdminApprovalMessage(

            adminTechnicianStatusMessage

        );

    }

);


// ==========================================
// 20. HESAP DURUMU FORMUNU TEMİZLE
// ==========================================

function resetAdminTechnicianStatusForm() {

    adminTechnicianStatusForm.reset();


    adminTechnicianStatusReason.required = false;

    adminTechnicianStatusReason.disabled = true;

    adminTechnicianStatusReasonArea.hidden = true;


    updateAdminTechnicianReasonCounter();


    clearAdminApprovalMessage(

        adminTechnicianStatusMessage

    );

}


// ==========================================
// 21. HESAP DURUMU PENCERESİNİ AÇ
// ==========================================

function openAdminTechnicianStatusModal(action) {

    const technician =
        findAdminTechnician(selectedAdminTechnicianId);


    if (!technician || technician.status !== "approved") {

        return;

    }


    if (!["activate", "deactivate"].includes(action)) {

        return;

    }


    const accountStatus =
        getAdminTechnicianAccountStatus(technician);


    const isActivation = action === "activate";


    // Geçersiz işlem kontrolü

    if (

        (isActivation && accountStatus !== "inactive") ||

        (!isActivation && accountStatus !== "active")

    ) {

        return;

    }


    selectedAdminTechnicianAction = action;


    resetAdminTechnicianStatusForm();


    // Pencere tasarım modunu değiştir

    adminTechnicianStatusModal.classList.toggle(

        "activate-mode",

        isActivation

    );


    // Başlık

    setAdminText(

        "adminTechnicianStatusTitle",

        isActivation

            ? "Hesabı Aktif Hale Getir"

            : "Hesabı Pasif Hale Getir"

    );


    setAdminText(

        "adminTechnicianStatusSubtitle",

        isActivation

            ? "Ustanın hesabını yeniden etkinleştirin."

            : "Hesabın neden pasif hale getirildiğini belirtiniz."

    );


    // Başlık ikonu

    document.querySelector(

        "#adminTechnicianStatusIcon i"

    ).className = isActivation

            ? "fa-solid fa-user-check"

            : "fa-solid fa-user-slash";


    // Usta bilgileri

    setAdminText(

        "adminStatusTechnicianId",

        "#" + technician.id

    );


    setAdminText(

        "adminStatusTechnicianName",

        technician.name

    );


    setAdminText(

        "adminStatusTechnicianSpecialty",

        technician.specialty

    );


    // Pasif hale getirme nedenini göster

    adminTechnicianStatusReasonArea.hidden = isActivation;

    adminTechnicianStatusReason.disabled = isActivation;

    adminTechnicianStatusReason.required = !isActivation;


    // İşlem bilgilendirmesi

    setAdminText(

        "adminTechnicianStatusNoticeText",

        isActivation

            ? "Ustanın hesabı yeniden aktif hale getirilecektir. Başvuru onayı korunacaktır."

            : "Ustanın yeni teklif verme yetkisi askıya alınacaktır. Geçmiş hizmet kayıtları silinmeyecek ve mevcut randevular otomatik iptal edilmeyecektir."

    );


    // Onay butonu

    const buttonIcon = document.createElement("i");


    buttonIcon.className = isActivation

        ? "fa-solid fa-user-check"

        : "fa-solid fa-user-slash";


    buttonIcon.setAttribute("aria-hidden", "true");


    adminConfirmTechnicianStatusBtn.replaceChildren(

        buttonIcon,

        document.createTextNode(

            isActivation

                ? " Aktif Hale Getir"

                : " Pasif Hale Getir"

        )

    );


    // Pencereyi aç

    openAdminTechnicianModal(

        adminTechnicianStatusModal,

        isActivation

            ? adminCancelTechnicianStatusBtn

            : adminTechnicianStatusReason

    );


    adminTechnicianStatusModal.querySelector(

        ".admin-technician-status-body"

    ).scrollTop = 0;

}


// ==========================================
// 22. AKTİF VE PASİF BUTONLARI
// ==========================================

adminDeactivateTechnicianBtn.addEventListener(

    "click",

    function () {

        openAdminTechnicianStatusModal("deactivate");

    }

);


adminActivateTechnicianBtn.addEventListener(

    "click",

    function () {

        openAdminTechnicianStatusModal("activate");

    }

);


// ==========================================
// 23. USTAYI PASİF HALE GETİR
// ==========================================

function deactivateAdminTechnician(technicianId, reason) {

    const technician = findAdminTechnician(technicianId);


    if (

        !technician ||

        technician.status !== "approved" ||

        getAdminTechnicianAccountStatus(technician)
        !== "active"

    ) {

        return false;

    }


    const cleanReason = reason.trim();


    if (cleanReason.length < 10 || cleanReason.length > 500) {

        return false;

    }


    // Sadece hesap durumunu değiştir

    technician.accountStatus = "inactive";

    technician.inactiveReason = cleanReason;

    technician.inactiveAt = new Date().toISOString();

    technician.accountUpdatedAt = technician.inactiveAt;


    // Başvuru durumu değişmez.
    // technician.status = "approved";


    addAdminActivity(

        "Usta hesabı pasif hale getirildi",

        technician.name +
        " adlı ustanın hesap durumu pasif olarak güncellendi.",

        "red"

    );


    return true;

}


// ==========================================
// 24. USTAYI AKTİF HALE GETİR
// ==========================================

function activateAdminTechnician(technicianId) {

    const technician = findAdminTechnician(technicianId);


    if (

        !technician ||

        technician.status !== "approved" ||

        getAdminTechnicianAccountStatus(technician)
        !== "inactive"

    ) {

        return false;

    }


    technician.accountStatus = "active";


    technician.inactiveReason = null;

    technician.inactiveAt = null;


    technician.accountUpdatedAt =
        new Date().toISOString();


    addAdminActivity(

        "Usta hesabı aktif hale getirildi",

        technician.name +
        " adlı ustanın hesabı yeniden etkinleştirildi.",

        "green"

    );


    return true;

}


// ==========================================
// 25. HESAP DURUMU FORMUNU GÖNDER
// ==========================================

adminTechnicianStatusForm.addEventListener(

    "submit",

    function (event) {

        event.preventDefault();


        const technician =

            findAdminTechnician(selectedAdminTechnicianId);


        if (!technician || technician.status !== "approved") {

            showAdminApprovalMessage(

                adminTechnicianStatusMessage,

                "Bu usta için hesap işlemi gerçekleştirilemiyor.",

                "error"

            );

            return;

        }


        const action = selectedAdminTechnicianAction;

        const technicianName = technician.name;


        let isSuccessful = false;


        // Pasif hale getirme

        if (action === "deactivate") {

            const reason =
                adminTechnicianStatusReason.value.trim();


            if (reason.length < 10 || reason.length > 500) {

                showAdminApprovalMessage(

                    adminTechnicianStatusMessage,

                    "İşlem nedeni 10 ile 500 karakter arasında olmalıdır.",

                    "error"

                );


                adminTechnicianStatusReason.focus();

                return;

            }


            isSuccessful = deactivateAdminTechnician(

                technician.id,

                reason

            );

        }


        // Aktif hale getirme

        else if (action === "activate") {

            isSuccessful = activateAdminTechnician(

                technician.id

            );

        }


        // Başarısız işlem

        if (!isSuccessful) {

            showAdminApprovalMessage(

                adminTechnicianStatusMessage,

                "İşlem gerçekleştirilemedi. Hesap durumunu kontrol ediniz.",

                "error"

            );

            return;

        }


        // Pencereyi kapat

        closeAdminTechnicianModal(false);


        // Usta yönetimi verilerini güncelle

        resetAdminTechnicianFilters();


        // Usta onayları ve genel bakışı güncelle

        renderAdminApprovals();

        updateAdminDashboard();


        // Başarı mesajı

        showAdminApprovalMessage(

            adminTechnicianMessage,

            technicianName +

            (
                action === "activate"

                    ? " adlı ustanın hesabı aktif hale getirildi (demo)."

                    : " adlı ustanın hesabı pasif hale getirildi (demo)."
            ),

            "success"

        );


        adminTechnicianSearch.focus();

    }

);


// ==========================================
// 26. HESAP İŞLEMİNDEN VAZGEÇ
// ==========================================

function cancelAdminTechnicianStatus() {

    resetAdminTechnicianStatusForm();


    selectedAdminTechnicianAction = null;


    openAdminTechnicianDetail(

        selectedAdminTechnicianId

    );

}


[

    adminCloseTechnicianStatusBtn,

    adminCancelTechnicianStatusBtn

].forEach(function (button) {

    button.addEventListener(

        "click",

        cancelAdminTechnicianStatus

    );

});


// ==========================================
// 27. MODAL DIŞINA TIKLAMA
// ==========================================

adminTechnicianDetailModal.addEventListener(

    "click",

    function (event) {

        if (event.target === adminTechnicianDetailModal) {

            closeAdminTechnicianModal();

        }

    }

);


adminTechnicianStatusModal.addEventListener(

    "click",

    function (event) {

        if (event.target === adminTechnicianStatusModal) {

            cancelAdminTechnicianStatus();

        }

    }

);


// ==========================================
// 28. ESC VE TAB KLAVYE KONTROLLERİ
// ==========================================

document.addEventListener(

    "keydown",

    function (event) {

        if (!activeAdminTechnicianModal) {

            return;

        }


        if (event.key === "Escape") {

            event.preventDefault();


            if (

                activeAdminTechnicianModal ===
                adminTechnicianStatusModal

            ) {

                cancelAdminTechnicianStatus();

            } else {

                closeAdminTechnicianModal();

            }

            return;

        }


        trapAdminFocus(

            event,

            activeAdminTechnicianModal

        );

    }

);


// ==========================================
// 29. BAŞLANGIÇ İŞLEMLERİ
// ==========================================

resetAdminTechnicianStatusForm();

renderAdminTechnicians();

// ==========================================
// SMART TESİSAT - ADMIN STUDIO
// MÜŞTERİ YÖNETİMİ
// ==========================================

// 1. Müşteri hesap alanlarını hazırla

adminCustomers.forEach(customer => {
    customer.inactiveReason = customer.inactiveReason || null;
    customer.inactiveAt = customer.inactiveAt || null;
    customer.accountUpdatedAt = customer.accountUpdatedAt || null;
});


// 2. HTML elemanları

const adminCustomerSearch =
    document.querySelector("#adminCustomerSearch");

const adminCustomerStatusFilter =
    document.querySelector("#adminCustomerStatusFilter");

const adminCustomerSort =
    document.querySelector("#adminCustomerSort");

const adminCustomersTableBody =
    document.querySelector("#adminCustomersTableBody");

const adminEmptyCustomers =
    document.querySelector("#adminEmptyCustomers");

const adminEmptyCustomersText =
    document.querySelector("#adminEmptyCustomersText");

const adminCustomerMessage =
    document.querySelector("#adminCustomerMessage");

const adminClearCustomerFilters =
    document.querySelector("#adminClearCustomerFilters");

const adminResetCustomersBtn =
    document.querySelector("#adminResetCustomersBtn");


// 3. Başlangıç değişkenleri

let selectedAdminCustomerId = null;
let selectedAdminCustomerAction = null;
let activeAdminCustomerModal = null;
let previousAdminCustomerFocus = null;
let previousAdminCustomerOverflow = "";


// 4. Müşteri bulma

function findAdminCustomer(customerId) {

    return adminCustomers.find(
        customer => customer.id === customerId
    );

}


// 5. Müşteriye ait talepleri getir

function getAdminCustomerRequests(customerId) {

    return adminRequests.filter(
        request => request.customerId === customerId
    );

}


// 6. Müşteri istatistikleri

function updateAdminCustomerStats() {

    const total = adminCustomers.length;

    const active = adminCustomers.filter(
        customer => customer.status === "active"
    ).length;

    const inactive = adminCustomers.filter(
        customer => customer.status === "inactive"
    ).length;

    const customerIds = new Set(
        adminCustomers.map(customer => customer.id)
    );

    const totalRequests = adminRequests.filter(
        request => customerIds.has(request.customerId)
    ).length;

    setAdminText("adminCustomerTotalCount", total);

    setAdminText("adminCustomerActiveCount", active);

    setAdminText("adminCustomerInactiveCount", inactive);

    setAdminText("adminCustomerTotalRequests", totalRequests);

    setAdminText(
        "adminCustomerRecordCount",
        total + " kayıt"
    );

}


// 7. Avatar rengi

function getAdminCustomerAvatarColor(customerId) {

    const colors = [
        "indigo",
        "pink",
        "green",
        "orange",
        "blue",
        "teal"
    ];

    const number = Number(
        customerId.replace(/\D/g, "")
    );

    return colors[
        Math.max(0, number - 1) % colors.length
    ] || "indigo";

}


// 8. Dinamik müşteri tablo satırı

function createAdminCustomerRow(customer) {

    const row = document.createElement("tr");

    const requestCount =
        getAdminCustomerRequests(customer.id).length;

    row.dataset.customerId = customer.id;
    row.dataset.status = customer.status;

    row.innerHTML = `

        <td>
            <div class="admin-table-user">

                <div class="admin-table-avatar"></div>

                <div class="admin-table-user-info">
                    <strong></strong>
                    <small></small>
                </div>

            </div>
        </td>

        <td class="admin-customer-email"></td>

        <td class="admin-customer-location"></td>

        <td>
            <span class="admin-customer-request-count">

                <i class="fa-solid fa-clipboard-list"
                   aria-hidden="true"></i>

                <strong></strong>

            </span>
        </td>

        <td class="admin-customer-date"></td>

        <td>
            <span class="admin-customer-account-status"></span>
        </td>

        <td>
            <button type="button"
                    class="admin-customer-detail-btn">

                <i class="fa-regular fa-eye"></i>
                İncele

            </button>
        </td>

    `;

    const avatar = row.querySelector(
        ".admin-table-avatar"
    );

    avatar.textContent =
        getAdminInitials(customer.name);

    avatar.classList.add(
        getAdminCustomerAvatarColor(customer.id)
    );

    row.querySelector(
        ".admin-table-user-info strong"
    ).textContent = customer.name;

    row.querySelector(
        ".admin-table-user-info small"
    ).textContent = "#" + customer.id;

    row.querySelector(
        ".admin-customer-email"
    ).textContent = customer.email;

    row.querySelector(
        ".admin-customer-location"
    ).textContent = customer.location;

    const requestCountElement = row.querySelector(
        ".admin-customer-request-count"
    );

    requestCountElement.querySelector(
        "strong"
    ).textContent = requestCount;

    requestCountElement.classList.toggle(
        "no-requests",
        requestCount === 0
    );

    row.querySelector(
        ".admin-customer-date"
    ).textContent = formatAdminDate(customer.date);

    const statusElement = row.querySelector(
        ".admin-customer-account-status"
    );

    if (customer.status === "active") {

        statusElement.classList.add("active");
        statusElement.textContent = "Aktif";

    } else if (customer.status === "inactive") {

        statusElement.classList.add("inactive");
        statusElement.textContent = "Pasif";

    } else {

        statusElement.textContent = "Bilinmiyor";

    }

    const detailButton = row.querySelector(
        ".admin-customer-detail-btn"
    );

    detailButton.dataset.customerId = customer.id;

    detailButton.setAttribute(
        "aria-label",
        customer.name + " adlı müşterinin profilini incele"
    );

    return row;

}


// 9. Müşterileri listele

function renderAdminCustomers() {

    const searchValue = adminCustomerSearch.value
        .trim()
        .toLocaleLowerCase("tr-TR");

    const statusValue =
        adminCustomerStatusFilter.value;

    const sortValue =
        adminCustomerSort.value;

    const filteredCustomers = adminCustomers.filter(
        customer => {

            const searchText = [
                customer.id,
                "#" + customer.id,
                customer.name,
                customer.email,
                customer.location
            ].join(" ").toLocaleLowerCase("tr-TR");

            const matchesSearch =
                searchText.includes(searchValue);

            const matchesStatus =
                statusValue === "all" ||
                customer.status === statusValue;

            return matchesSearch && matchesStatus;

        }
    );

    // Sıralama

    filteredCustomers.sort((a, b) => {

        switch (sortValue) {

            case "oldest":

                return new Date(a.date) - new Date(b.date);

            case "name-asc":

                return a.name.localeCompare(
                    b.name,
                    "tr-TR"
                );

            case "requests-high":

                return getAdminCustomerRequests(b.id).length -
                    getAdminCustomerRequests(a.id).length;

            case "requests-low":

                return getAdminCustomerRequests(a.id).length -
                    getAdminCustomerRequests(b.id).length;

            case "newest":
            default:

                return new Date(b.date) - new Date(a.date);

        }

    });

    adminCustomersTableBody.replaceChildren();

    filteredCustomers.forEach(customer => {

        adminCustomersTableBody.appendChild(
            createAdminCustomerRow(customer)
        );

    });

    setAdminText(
        "adminCustomerResultCount",
        filteredCustomers.length + " müşteri gösteriliyor."
    );

    const isEmpty = filteredCustomers.length === 0;

    adminEmptyCustomers.hidden = !isEmpty;

    adminCustomersTableBody.closest(
        ".admin-table-wrapper"
    ).hidden = isEmpty;

    if (isEmpty) {

        adminEmptyCustomersText.textContent =

            adminCustomers.length === 0

                ? "Henüz sisteme kayıtlı müşteri bulunmuyor."

                : "Arama kriterlerinize uygun müşteri bulunamadı.";

    }

    updateAdminCustomerStats();

}


// 10. Arama ve filtreleme olayları

adminCustomerSearch.addEventListener("input", () => {

    clearAdminApprovalMessage(adminCustomerMessage);

    renderAdminCustomers();

});

[
    adminCustomerStatusFilter,
    adminCustomerSort
].forEach(element => {

    element.addEventListener("change", () => {

        clearAdminApprovalMessage(adminCustomerMessage);

        renderAdminCustomers();

    });

});


// 11. Filtreleri temizle

function resetAdminCustomerFilters() {

    adminCustomerSearch.value = "";

    adminCustomerStatusFilter.value = "all";

    adminCustomerSort.value = "newest";

    clearAdminApprovalMessage(adminCustomerMessage);

    renderAdminCustomers();

}

[
    adminClearCustomerFilters,
    adminResetCustomersBtn
].forEach(button => {

    button.addEventListener("click", () => {

        resetAdminCustomerFilters();

        adminCustomerSearch.focus();

    });

});


// 12. Modal elemanları

const adminCustomerDetailModal =
    document.querySelector("#adminCustomerDetailModal");

const adminCustomerStatusModal =
    document.querySelector("#adminCustomerStatusModal");

const adminCloseCustomerDetailBtn =
    document.querySelector("#adminCloseCustomerDetailBtn");

const adminCustomerDetailCloseBtn =
    document.querySelector("#adminCustomerDetailCloseBtn");

const adminDeactivateCustomerBtn =
    document.querySelector("#adminDeactivateCustomerBtn");

const adminActivateCustomerBtn =
    document.querySelector("#adminActivateCustomerBtn");

const adminCloseCustomerStatusBtn =
    document.querySelector("#adminCloseCustomerStatusBtn");

const adminCancelCustomerStatusBtn =
    document.querySelector("#adminCancelCustomerStatusBtn");

const adminConfirmCustomerStatusBtn =
    document.querySelector("#adminConfirmCustomerStatusBtn");


// 13. Hesap durumu form elemanları

const adminCustomerStatusForm =
    document.querySelector("#adminCustomerStatusForm");

const adminCustomerStatusReasonArea =
    document.querySelector("#adminCustomerStatusReasonArea");

const adminCustomerStatusReason =
    document.querySelector("#adminCustomerStatusReason");

const adminCustomerStatusReasonCount =
    document.querySelector("#adminCustomerStatusReasonCount");

const adminCustomerStatusMessage =
    document.querySelector("#adminCustomerStatusMessage");


// 14. Hizmet geçmişi elemanları

const adminCustomerHistoryList =
    document.querySelector("#adminCustomerHistoryList");

const adminCustomerHistoryEmpty =
    document.querySelector("#adminCustomerHistoryEmpty");


// 15. Modal açma

function openAdminCustomerModal(modal, focusElement) {

    if (!activeAdminCustomerModal) {

        previousAdminCustomerFocus =
            document.activeElement;

        previousAdminCustomerOverflow =
            document.body.style.overflow;

    } else {

        activeAdminCustomerModal.hidden = true;

    }

    closeAdminNotifications();

    activeAdminCustomerModal = modal;

    modal.hidden = false;

    document.body.style.overflow = "hidden";

    if (focusElement) {

        focusElement.focus();

    }

    adminLayout.inert = true;

}


// 16. Modal kapatma

function closeAdminCustomerModal(restoreFocus = true) {

    if (!activeAdminCustomerModal) return;

    activeAdminCustomerModal.hidden = true;

    activeAdminCustomerModal = null;

    selectedAdminCustomerId = null;

    selectedAdminCustomerAction = null;

    adminLayout.inert = false;

    document.body.style.overflow =
        previousAdminCustomerOverflow;

    resetAdminCustomerStatusForm();

    if (restoreFocus) {

        if (
            previousAdminCustomerFocus &&
            previousAdminCustomerFocus.isConnected &&
            previousAdminCustomerFocus.getClientRects().length > 0
        ) {

            previousAdminCustomerFocus.focus();

        } else {

            adminCustomerSearch.focus();

        }

    }

    previousAdminCustomerFocus = null;

}


// 17. Hizmet durum ikonları

const adminCustomerRequestStatusIcons = {

    pending: "fa-clock",

    completed: "fa-circle-check",

    "in-progress": "fa-spinner",

    cancelled: "fa-circle-xmark"

};


// 18. Hizmet kategorisi ikonları

const adminCustomerServiceIcons = {

    "Su Kaçağı Tamiri": "fa-droplet",

    "Banyo Tesisatı": "fa-bath",

    "Tıkanıklık Açma": "fa-wrench",

    "Mutfak Tesisatı": "fa-faucet",

    "Isıtma Sistemleri": "fa-temperature-half",

    "Acil Tesisat Hizmetleri": "fa-screwdriver-wrench"

};


// 19. Hizmet geçmişi kartı

function createAdminCustomerHistoryItem(request) {

    const item = document.createElement("article");

    item.className = "admin-customer-history-item";

    item.dataset.requestId = request.id;

    item.innerHTML = `

        <div class="admin-customer-history-item-icon">

            <i class="fa-solid" aria-hidden="true"></i>

        </div>

        <div class="admin-customer-history-item-info">

            <h4></h4>
            <p></p>
            <small></small>

        </div>

        <span class="admin-status-badge"></span>

    `;

    const serviceIcon = Object.hasOwn(
        adminCustomerServiceIcons,
        request.service
    )

        ? adminCustomerServiceIcons[request.service]

        : "fa-wrench";

    item.querySelector(
        ".admin-customer-history-item-icon i"
    ).classList.add(serviceIcon);

    item.querySelector(
        ".admin-customer-history-item-info h4"
    ).textContent = request.service;

    item.querySelector(
        ".admin-customer-history-item-info p"
    ).textContent =

        "#" + request.id +
        " · " +
        formatAdminDate(request.date);

    const technician = request.technicianId

        ? findAdminTechnician(request.technicianId)

        : null;

    const technicianName = technician

        ? technician.name

        : request.technicianName;

    item.querySelector(
        ".admin-customer-history-item-info small"
    ).textContent = technicianName

            ? "Usta: " + technicianName

            : "Atanmış usta bulunmuyor";

    const badge = item.querySelector(
        ".admin-status-badge"
    );

    const validStatus = Object.hasOwn(
        adminCustomerRequestStatusIcons,
        request.status
    );

    if (validStatus) {

        badge.classList.add(request.status);

    }

    const statusIcon = document.createElement("i");

    statusIcon.className = "fa-solid " +

        (validStatus
            ? adminCustomerRequestStatusIcons[request.status]
            : "fa-circle-info");

    statusIcon.setAttribute("aria-hidden", "true");

    badge.replaceChildren(

        statusIcon,

        document.createTextNode(

            " " + (
                validStatus
                    ? adminStatusLabels[request.status]
                    : "Bilinmiyor"
            )

        )

    );

    return item;

}


// 20. Hizmet geçmişini listele

function renderAdminCustomerHistory(customerId) {

    const requests = getAdminCustomerRequests(customerId)

        .sort((a, b) =>

            new Date(b.date) - new Date(a.date) ||

            b.id.localeCompare(a.id)

        );

    adminCustomerHistoryList.replaceChildren();

    requests.forEach(request => {

        adminCustomerHistoryList.appendChild(

            createAdminCustomerHistoryItem(request)

        );

    });

    const isEmpty = requests.length === 0;

    adminCustomerHistoryList.hidden = isEmpty;

    adminCustomerHistoryEmpty.hidden = !isEmpty;

    setAdminText(
        "adminCustomerHistoryCount",
        requests.length + " talep"
    );

}


// 21. Müşteri profil istatistikleri

function updateAdminCustomerDetailStats(customerId) {

    const requests =
        getAdminCustomerRequests(customerId);

    const completed = requests.filter(
        request => request.status === "completed"
    ).length;

    const inProgress = requests.filter(
        request => request.status === "in-progress"
    ).length;

    const pending = requests.filter(
        request => request.status === "pending"
    ).length;

    setAdminText(
        "adminCustomerDetailTotalRequests",
        requests.length
    );

    setAdminText(
        "adminCustomerDetailCompletedRequests",
        completed
    );

    setAdminText(
        "adminCustomerDetailInProgressRequests",
        inProgress
    );

    setAdminText(
        "adminCustomerDetailPendingRequests",
        pending
    );

}


// 22. Müşteri profil detayını aç

function openAdminCustomerDetail(customerId) {

    const customer = findAdminCustomer(customerId);

    if (!customer) return;

    selectedAdminCustomerId = customerId;

    const isActive = customer.status === "active";

    const isInactive = customer.status === "inactive";

    setAdminText(
        "adminCustomerDetailReference",
        "MÜŞTERİ #" + customer.id
    );

    setAdminText(
        "adminCustomerDetailAvatar",
        getAdminInitials(customer.name)
    );

    setAdminText(
        "adminCustomerDetailName",
        customer.name
    );

    setAdminText(
        "adminCustomerDetailId",
        "#" + customer.id
    );

    setAdminText(
        "adminCustomerDetailEmail",
        customer.email
    );

    setAdminText(
        "adminCustomerDetailLocation",
        customer.location
    );

    setAdminText(
        "adminCustomerDetailDate",
        formatAdminDate(customer.date)
    );

    // Hesap durumu

    const statusBadge = document.querySelector(
        "#adminCustomerDetailStatus"
    );

    statusBadge.className = "admin-status-badge";

    if (isActive) {

        statusBadge.classList.add("active");

    } else if (isInactive) {

        statusBadge.classList.add("inactive");

    }

    const statusIcon = document.createElement("i");

    statusIcon.className = isActive

        ? "fa-solid fa-circle-check"

        : isInactive

            ? "fa-solid fa-circle-xmark"

            : "fa-solid fa-circle-info";

    statusIcon.setAttribute("aria-hidden", "true");

    statusBadge.replaceChildren(

        statusIcon,

        document.createTextNode(

            isActive

                ? " Aktif Hesap"

                : isInactive

                    ? " Pasif Hesap"

                    : " Bilinmiyor"

        )

    );

    adminDeactivateCustomerBtn.hidden = !isActive;

    adminActivateCustomerBtn.hidden = !isInactive;

    // Hizmet geçmişi

    updateAdminCustomerDetailStats(customer.id);

    renderAdminCustomerHistory(customer.id);

    // Pasif hesap bilgileri

    const inactiveInfo = document.querySelector(
        "#adminCustomerInactiveInfo"
    );

    inactiveInfo.hidden = !isInactive;

    if (isInactive) {

        setAdminText(
            "adminCustomerInactiveReason",
            customer.inactiveReason ||
            "İşlem nedeni belirtilmemiş."
        );

        setAdminText(
            "adminCustomerInactiveDate",

            customer.inactiveAt

                ? "İşlem tarihi: " +
                formatAdminDate(customer.inactiveAt)

                : "İşlem tarihi belirtilmemiş."
        );

    } else {

        setAdminText("adminCustomerInactiveReason", "");

        setAdminText("adminCustomerInactiveDate", "");

    }

    setAdminText(
        "adminCustomerDetailNotice",

        isActive

            ? "Bu müşteri aktif durumdadır. Gerçek işlem yetkileri backend tarafından kontrol edilecektir."

            : isInactive

                ? "Bu müşterinin hesabı pasif durumdadır. Geçmiş hizmet kayıtları korunmaktadır."

                : "Hesap durumu doğrulanamadı."
    );

    openAdminCustomerModal(

        adminCustomerDetailModal,

        adminCloseCustomerDetailBtn

    );

    adminCustomerDetailModal.querySelector(
        ".admin-customer-detail-body"
    ).scrollTop = 0;

}


// 23. İncele ve kapatma butonları

adminCustomersTableBody.addEventListener("click", event => {

    const button = event.target.closest(
        ".admin-customer-detail-btn"
    );

    if (!button) return;

    openAdminCustomerDetail(
        button.dataset.customerId
    );

});

[
    adminCloseCustomerDetailBtn,
    adminCustomerDetailCloseBtn
].forEach(button => {

    button.addEventListener("click", () => {

        closeAdminCustomerModal();

    });

});


// 24. Karakter sayacı

function updateAdminCustomerReasonCounter() {

    const count =
        adminCustomerStatusReason.value.length;

    adminCustomerStatusReasonCount.textContent =
        count + " / 500";

    adminCustomerStatusReasonCount.classList.toggle(
        "limit-reached",
        count >= 500
    );

}

adminCustomerStatusReason.addEventListener("input", () => {

    updateAdminCustomerReasonCounter();

    clearAdminApprovalMessage(
        adminCustomerStatusMessage
    );

});


// 25. Hesap durumu formunu temizle

function resetAdminCustomerStatusForm() {

    adminCustomerStatusForm.reset();

    adminCustomerStatusReason.required = false;

    adminCustomerStatusReason.disabled = true;

    adminCustomerStatusReasonArea.hidden = true;

    updateAdminCustomerReasonCounter();

    clearAdminApprovalMessage(
        adminCustomerStatusMessage
    );

}


// 26. Hesap durumu penceresini aç

function openAdminCustomerStatusModal(action) {

    const customer = findAdminCustomer(
        selectedAdminCustomerId
    );

    if (!customer) return;

    if (!["activate", "deactivate"].includes(action)) return;

    const isActivation = action === "activate";

    if (

        (isActivation && customer.status !== "inactive") ||

        (!isActivation && customer.status !== "active")

    ) {

        return;

    }

    selectedAdminCustomerAction = action;

    resetAdminCustomerStatusForm();

    adminCustomerStatusModal.classList.toggle(
        "activate-mode",
        isActivation
    );

    setAdminText(
        "adminCustomerStatusTitle",

        isActivation

            ? "Müşteri Hesabını Aktif Hale Getir"

            : "Müşteri Hesabını Pasif Hale Getir"
    );

    setAdminText(
        "adminCustomerStatusSubtitle",

        isActivation

            ? "Müşteri hesabını yeniden etkinleştirin."

            : "Hesabın neden pasif hale getirildiğini belirtiniz."
    );

    document.querySelector(
        "#adminCustomerStatusIcon i"
    ).className = isActivation

            ? "fa-solid fa-user-check"

            : "fa-solid fa-user-slash";

    setAdminText(
        "adminStatusCustomerId",
        "#" + customer.id
    );

    setAdminText(
        "adminStatusCustomerName",
        customer.name
    );

    setAdminText(
        "adminStatusCustomerEmail",
        customer.email
    );

    // İşlem nedeni

    adminCustomerStatusReasonArea.hidden = isActivation;

    adminCustomerStatusReason.disabled = isActivation;

    adminCustomerStatusReason.required = !isActivation;

    // Bilgilendirme

    setAdminText(
        "adminCustomerStatusNoticeText",

        isActivation

            ? "Müşteri hesabı yeniden aktif hale getirilecektir."

            : "Yeni hizmet talebi oluşturma ve teklif kabul etme yetkisi askıya alınacaktır. Geçmiş kayıtlar silinmeyecek ve mevcut randevular otomatik iptal edilmeyecektir."
    );

    const buttonIcon = document.createElement("i");

    buttonIcon.className = isActivation

        ? "fa-solid fa-user-check"

        : "fa-solid fa-user-slash";

    buttonIcon.setAttribute("aria-hidden", "true");

    adminConfirmCustomerStatusBtn.replaceChildren(

        buttonIcon,

        document.createTextNode(

            isActivation

                ? " Aktif Hale Getir"

                : " Pasif Hale Getir"

        )

    );

    openAdminCustomerModal(

        adminCustomerStatusModal,

        isActivation

            ? adminCancelCustomerStatusBtn

            : adminCustomerStatusReason

    );

    adminCustomerStatusModal.querySelector(
        ".admin-customer-status-body"
    ).scrollTop = 0;

}


// 27. Aktif ve pasif butonları

adminDeactivateCustomerBtn.addEventListener("click", () => {

    openAdminCustomerStatusModal("deactivate");

});

adminActivateCustomerBtn.addEventListener("click", () => {

    openAdminCustomerStatusModal("activate");

});


// 28. Müşteriyi pasif hale getir

function deactivateAdminCustomer(customerId, reason) {

    const customer = findAdminCustomer(customerId);

    if (!customer || customer.status !== "active") {

        return false;

    }

    const cleanReason = reason.trim();

    if (cleanReason.length < 10 || cleanReason.length > 500) {

        return false;

    }

    customer.status = "inactive";

    customer.inactiveReason = cleanReason;

    customer.inactiveAt = new Date().toISOString();

    customer.accountUpdatedAt = customer.inactiveAt;

    addAdminActivity(

        "Müşteri hesabı pasif hale getirildi",

        customer.name +
        " adlı müşterinin hesabı pasif olarak güncellendi.",

        "red"

    );

    return true;

}


// 29. Müşteriyi aktif hale getir

function activateAdminCustomer(customerId) {

    const customer = findAdminCustomer(customerId);

    if (!customer || customer.status !== "inactive") {

        return false;

    }

    customer.status = "active";

    customer.inactiveReason = null;

    customer.inactiveAt = null;

    customer.accountUpdatedAt = new Date().toISOString();

    addAdminActivity(

        "Müşteri hesabı aktif hale getirildi",

        customer.name +
        " adlı müşterinin hesabı yeniden etkinleştirildi.",

        "green"

    );

    return true;

}


// 30. Hesap durumu formunu gönder

adminCustomerStatusForm.addEventListener("submit", event => {

    event.preventDefault();

    const customer = findAdminCustomer(
        selectedAdminCustomerId
    );

    if (!customer) {

        showAdminApprovalMessage(

            adminCustomerStatusMessage,

            "Müşteri kaydı bulunamadı.",

            "error"

        );

        return;

    }

    const action = selectedAdminCustomerAction;

    const customerName = customer.name;

    let isSuccessful = false;

    if (action === "deactivate") {

        const reason =
            adminCustomerStatusReason.value.trim();

        if (reason.length < 10 || reason.length > 500) {

            showAdminApprovalMessage(

                adminCustomerStatusMessage,

                "İşlem nedeni 10 ile 500 karakter arasında olmalıdır.",

                "error"

            );

            adminCustomerStatusReason.focus();

            return;

        }

        isSuccessful = deactivateAdminCustomer(

            customer.id,

            reason

        );

    } else if (action === "activate") {

        isSuccessful = activateAdminCustomer(

            customer.id

        );

    }

    if (!isSuccessful) {

        showAdminApprovalMessage(

            adminCustomerStatusMessage,

            "İşlem gerçekleştirilemedi. Hesap durumunu kontrol ediniz.",

            "error"

        );

        return;

    }

    closeAdminCustomerModal(false);

    resetAdminCustomerFilters();

    updateAdminDashboard();

    showAdminApprovalMessage(

        adminCustomerMessage,

        customerName +

        (
            action === "activate"

                ? " adlı müşterinin hesabı aktif hale getirildi (demo)."

                : " adlı müşterinin hesabı pasif hale getirildi (demo)."
        ),

        "success"

    );

    adminCustomerSearch.focus();

});


// 31. Hesap işleminden vazgeç

function cancelAdminCustomerStatus() {

    resetAdminCustomerStatusForm();

    selectedAdminCustomerAction = null;

    openAdminCustomerDetail(
        selectedAdminCustomerId
    );

}

[
    adminCloseCustomerStatusBtn,
    adminCancelCustomerStatusBtn
].forEach(button => {

    button.addEventListener(
        "click",
        cancelAdminCustomerStatus
    );

});


// 32. Modal dışına tıklama

adminCustomerDetailModal.addEventListener("click", event => {

    if (event.target === adminCustomerDetailModal) {

        closeAdminCustomerModal();

    }

});

adminCustomerStatusModal.addEventListener("click", event => {

    if (event.target === adminCustomerStatusModal) {

        cancelAdminCustomerStatus();

    }

});


// 33. ESC ve TAB klavye kontrolleri

document.addEventListener("keydown", event => {

    if (!activeAdminCustomerModal) return;

    if (event.key === "Escape") {

        event.preventDefault();

        if (
            activeAdminCustomerModal ===
            adminCustomerStatusModal
        ) {

            cancelAdminCustomerStatus();

        } else {

            closeAdminCustomerModal();

        }

        return;

    }

    trapAdminFocus(
        event,
        activeAdminCustomerModal
    );

});


// 34. Başlangıç işlemleri

resetAdminCustomerStatusForm();

renderAdminCustomers();

// ==========================================
// SMART TESİSAT - ADMIN STUDIO
// HİZMET TALEPLERİ YÖNETİMİ
// ==========================================


// 1. HTML ELEMANLARI

const adminRequestSearch =
    document.querySelector("#adminRequestSearch");

const adminRequestCategoryFilter =
    document.querySelector("#adminRequestCategoryFilter");

const adminRequestStatusFilter =
    document.querySelector("#adminRequestStatusFilter");

const adminRequestSort =
    document.querySelector("#adminRequestSort");

const adminRequestsTableBody =
    document.querySelector("#adminRequestsTableBody");

const adminEmptyRequests =
    document.querySelector("#adminEmptyRequests");

const adminRequestMessage =
    document.querySelector("#adminRequestMessage");

const adminRequestDetailModal =
    document.querySelector("#adminRequestDetailModal");

const adminCancelRequestModal =
    document.querySelector("#adminCancelRequestModal");

const adminCancelRequestForm =
    document.querySelector("#adminCancelRequestForm");

const adminCancelRequestReasonType =
    document.querySelector("#adminCancelRequestReasonType");

const adminCancelRequestDescription =
    document.querySelector("#adminCancelRequestDescription");

const adminCancelRequestFormMessage =
    document.querySelector("#adminCancelRequestFormMessage");


// 2. BAŞLANGIÇ DEĞİŞKENLERİ

let selectedAdminRequestId = null;

let activeAdminRequestModal = null;

let previousAdminRequestFocus = null;

let previousAdminRequestOverflow = "";


// 3. İPTAL NEDENLERİ

const adminRequestCancellationReasons = {

    "customer-request":
        "Müşteri talebi",

    "duplicate-request":
        "Tekrarlanan hizmet talebi",

    "invalid-information":
        "Hatalı talep bilgileri",

    "service-unavailable":
        "Hizmetin gerçekleştirilememesi",

    "policy-violation":
        "Platform kurallarına aykırılık",

    "other":
        "Diğer"

};


// 4. HİZMET KATEGORİSİ İKONLARI

const adminRequestServiceIcons = {

    "Su Kaçağı Tamiri": "fa-droplet",

    "Banyo Tesisatı": "fa-bath",

    "Tıkanıklık Açma": "fa-wrench",

    "Mutfak Tesisatı": "fa-faucet",

    "Isıtma Sistemleri": "fa-temperature-half",

    "Acil Tesisat Hizmetleri": "fa-screwdriver-wrench"

};


// 5. TALEP DURUMU İKONLARI

const adminRequestStatusIcons = {

    pending: "fa-clock",

    "in-progress": "fa-spinner",

    completed: "fa-circle-check",

    cancelled: "fa-circle-xmark"

};


// 6. TALEP BULMA

function findAdminRequest(requestId) {

    return adminRequests.find(

        request => request.id === requestId

    );

}


// 7. MÜŞTERİ VE USTA BİLGİLERİNİ GETİR

function getAdminRequestCustomer(request) {

    return adminCustomers.find(

        customer => customer.id === request.customerId

    );

}


function getAdminRequestTechnician(request) {

    return adminTechnicians.find(

        technician => technician.id === request.technicianId

    );

}


function getAdminRequestCustomerName(request) {

    const customer = getAdminRequestCustomer(request);

    return customer?.name ||
           request.customerName ||
           "Müşteri bilgisi bulunamadı";

}


function getAdminRequestTechnicianName(request) {

    const technician = getAdminRequestTechnician(request);

    return technician?.name ||
           request.technicianName ||
           "";

}


// 8. HİZMET İKONU GETİR

function getAdminRequestServiceIcon(service) {

    return Object.hasOwn(adminRequestServiceIcons, service)

        ? adminRequestServiceIcons[service]

        : "fa-wrench";

}


// 9. YÜZDE HESAPLAMA

function calculateAdminRequestPercent(count, total) {

    return total > 0

        ? (count / total) * 100

        : 0;

}


function formatAdminRequestPercent(percent) {

    return "%" + percent.toLocaleString("tr-TR", {

        minimumFractionDigits: 1,

        maximumFractionDigits: 1

    });

}


// 10. TALEP İSTATİSTİKLERİ

function updateAdminRequestStats() {

    const total = adminRequests.length;

    const statuses = [

        {
            status: "completed",
            prefix: "Completed"
        },

        {
            status: "in-progress",
            prefix: "InProgress"
        },

        {
            status: "pending",
            prefix: "Pending"
        },

        {
            status: "cancelled",
            prefix: "Cancelled"
        }

    ];

    setAdminText("adminRequestTotalCount", total);

    setAdminText(
        "adminRequestRecordCount",
        total + " kayıt"
    );

    const distributionLabels = [];

    statuses.forEach(item => {

        const count = adminRequests.filter(

            request => request.status === item.status

        ).length;

        const percent = calculateAdminRequestPercent(

            count,
            total

        );

        setAdminText(

            "adminRequest" + item.prefix + "Count",

            count

        );

        setAdminText(

            "adminRequest" + item.prefix + "Percent",

            formatAdminRequestPercent(percent)

        );

        // Dağılım çubuğunu güncelle

        const segment = document.getElementById(

            "adminRequest" + item.prefix + "Segment"

        );

        segment.style.width = percent + "%";

        segment.title =

            adminStatusLabels[item.status] +

            ": " + count + " talep (" +

            formatAdminRequestPercent(percent) + ")";

        distributionLabels.push(segment.title);

    });

    document.querySelector(

        "#adminRequestDistribution"

    ).setAttribute(

        "aria-label",

        distributionLabels.join(", ")

    );

}


// 11. DURUM ETİKETİ OLUŞTUR

function setAdminRequestStatusBadge(element, status) {

    const validStatus = Object.hasOwn(

        adminRequestStatusIcons,
        status

    );

    element.className = "admin-status-badge";

    if (validStatus) {

        element.classList.add(status);

    }

    const icon = document.createElement("i");

    icon.className = "fa-solid " +

        (
            validStatus

                ? adminRequestStatusIcons[status]

                : "fa-circle-info"
        );

    icon.setAttribute("aria-hidden", "true");

    element.replaceChildren(

        icon,

        document.createTextNode(

            " " +

            (
                validStatus

                    ? adminStatusLabels[status]

                    : "Bilinmiyor"
            )

        )

    );

}


// 12. MÜŞTERİ VE USTA TABLO KARTI

function createAdminRequestPerson(
    name,
    id,
    isTechnician = false
) {

    const person = document.createElement("div");

    // Henüz atanmış usta yoksa

    if (isTechnician && !name && !id) {

        person.className = "admin-request-unassigned";

        person.innerHTML = `

            <i class="fa-solid fa-user-clock"
               aria-hidden="true"></i>

            <span>Atanmadı</span>

        `;

        return person;

    }

    person.className = "admin-request-table-person";

    person.innerHTML = `

        <div class="admin-request-table-person-avatar"></div>

        <div class="admin-request-table-person-info">

            <strong></strong>

            <small></small>

        </div>

    `;

    const avatar = person.querySelector(

        ".admin-request-table-person-avatar"

    );

    avatar.textContent = name

        ? getAdminInitials(name)

        : "?";

    if (isTechnician) {

        avatar.classList.add("technician");

    }

    person.querySelector("strong").textContent =

        name || "Bilgi bulunamadı";

    person.querySelector("small").textContent =

        id ? "#" + id : "-";

    return person;

}


// 13. DİNAMİK TALEP TABLO SATIRI

function createAdminRequestRow(request) {

    const row = document.createElement("tr");

    row.dataset.requestId = request.id;

    row.dataset.status = request.status;

    row.innerHTML = `

        <td>

            <div class="admin-request-table-service">

                <div class="admin-request-table-icon">

                    <i class="fa-solid"
                       aria-hidden="true"></i>

                </div>

                <div class="admin-request-table-service-info">

                    <strong></strong>

                    <small></small>

                </div>

            </div>

        </td>

        <td class="admin-request-table-customer"></td>

        <td class="admin-request-table-technician"></td>

        <td class="admin-request-location"></td>

        <td class="admin-request-date"></td>

        <td>

            <span class="admin-status-badge"></span>

        </td>

        <td>

            <button type="button"
                    class="admin-request-detail-btn">

                <i class="fa-regular fa-eye"></i>

                İncele

            </button>

        </td>

    `;

    // Hizmet ikonu

    row.querySelector(

        ".admin-request-table-icon i"

    ).classList.add(

        getAdminRequestServiceIcon(request.service)

    );

    // Hizmet adı

    row.querySelector(

        ".admin-request-table-service-info strong"

    ).textContent = request.service;

    // Talep numarası

    row.querySelector(

        ".admin-request-table-service-info small"

    ).textContent = "#" + request.id;

    // Müşteri bilgileri

    row.querySelector(

        ".admin-request-table-customer"

    ).appendChild(

        createAdminRequestPerson(

            getAdminRequestCustomerName(request),

            request.customerId

        )

    );

    // Usta bilgileri

    row.querySelector(

        ".admin-request-table-technician"

    ).appendChild(

        createAdminRequestPerson(

            getAdminRequestTechnicianName(request),

            request.technicianId,

            true

        )

    );

    // Hizmet bölgesi

    row.querySelector(

        ".admin-request-location"

    ).textContent = request.location || "-";

    // Talep tarihi

    row.querySelector(

        ".admin-request-date"

    ).textContent = formatAdminDate(request.date);

    // Talep durumu

    setAdminRequestStatusBadge(

        row.querySelector(".admin-status-badge"),

        request.status

    );

    // İncele butonu

    const button = row.querySelector(

        ".admin-request-detail-btn"

    );

    button.dataset.requestId = request.id;

    button.setAttribute(

        "aria-label",

        request.id + " numaralı talebi incele"

    );

    return row;

}


// 14. TALEPLERİ LİSTELE

function renderAdminRequests() {

    const searchValue = adminRequestSearch.value

        .trim()

        .toLocaleLowerCase("tr-TR");

    const category =
        adminRequestCategoryFilter.value;

    const status =
        adminRequestStatusFilter.value;

    const sort =
        adminRequestSort.value;


    const filteredRequests = adminRequests.filter(request => {

        const searchText = [

            request.id,

            "#" + request.id,

            request.service,

            request.customerId,

            request.technicianId,

            getAdminRequestCustomerName(request),

            getAdminRequestTechnicianName(request),

            request.location

        ].join(" ").toLocaleLowerCase("tr-TR");

        const matchesSearch =
            searchText.includes(searchValue);

        const matchesCategory =

            category === "all" ||

            request.service === category;

        const matchesStatus =

            status === "all" ||

            request.status === status;

        return (

            matchesSearch &&

            matchesCategory &&

            matchesStatus

        );

    });


    // Sıralama

    filteredRequests.sort((a, b) => {

        switch (sort) {

            case "oldest":

                return new Date(a.date) - new Date(b.date)
                    || a.id.localeCompare(b.id);

            case "service-asc":

                return a.service.localeCompare(
                    b.service,
                    "tr-TR"
                );

            case "customer-asc":

                return getAdminRequestCustomerName(a)
                    .localeCompare(
                        getAdminRequestCustomerName(b),
                        "tr-TR"
                    );

            case "newest":

            default:

                return new Date(b.date) - new Date(a.date)
                    || b.id.localeCompare(a.id);

        }

    });


    // Tabloyu güncelle

    adminRequestsTableBody.replaceChildren();

    filteredRequests.forEach(request => {

        adminRequestsTableBody.appendChild(

            createAdminRequestRow(request)

        );

    });


    setAdminText(

        "adminRequestResultCount",

        filteredRequests.length +

        " hizmet talebi gösteriliyor."

    );


    // Boş sonuç kontrolü

    const isEmpty = filteredRequests.length === 0;

    adminEmptyRequests.hidden = !isEmpty;

    adminRequestsTableBody.closest(

        ".admin-table-wrapper"

    ).hidden = isEmpty;

    if (isEmpty) {

        setAdminText(

            "adminEmptyRequestsText",

            adminRequests.length === 0

                ? "Henüz hizmet talebi bulunmuyor."

                : "Arama ve filtreleme kriterlerinize uygun hizmet talebi bulunamadı."

        );

    }

    updateAdminRequestStats();

}


// 15. ARAMA VE FİLTRELEME OLAYLARI

adminRequestSearch.addEventListener("input", () => {

    clearAdminApprovalMessage(adminRequestMessage);

    renderAdminRequests();

});


[

    adminRequestCategoryFilter,

    adminRequestStatusFilter,

    adminRequestSort

].forEach(element => {

    element.addEventListener("change", () => {

        clearAdminApprovalMessage(adminRequestMessage);

        renderAdminRequests();

    });

});


// 16. FİLTRELERİ TEMİZLE

function resetAdminRequestFilters() {

    adminRequestSearch.value = "";

    adminRequestCategoryFilter.value = "all";

    adminRequestStatusFilter.value = "all";

    adminRequestSort.value = "newest";

    clearAdminApprovalMessage(adminRequestMessage);

    renderAdminRequests();

}


[

    "adminClearRequestFilters",

    "adminResetRequestsBtn"

].forEach(id => {

    document.getElementById(id).addEventListener(

        "click",

        () => {

            resetAdminRequestFilters();

            adminRequestSearch.focus();

        }

    );

});


// 17. ORTAK MODAL AÇMA

function openAdminRequestModal(modal, focusElement) {

    if (!activeAdminRequestModal) {

        previousAdminRequestFocus =
            document.activeElement;

        previousAdminRequestOverflow =
            document.body.style.overflow;

    } else {

        activeAdminRequestModal.hidden = true;

    }

    closeAdminNotifications();

    activeAdminRequestModal = modal;

    modal.hidden = false;

    document.body.style.overflow = "hidden";

    if (focusElement) {

        focusElement.focus();

    }

    adminLayout.inert = true;

}


// 18. ORTAK MODAL KAPATMA

function closeAdminRequestModal(restoreFocus = true) {

    if (!activeAdminRequestModal) return;

    activeAdminRequestModal.hidden = true;

    activeAdminRequestModal = null;

    selectedAdminRequestId = null;

    adminLayout.inert = false;

    document.body.style.overflow =
        previousAdminRequestOverflow;

    resetAdminCancelRequestForm();

    if (restoreFocus) {

        if (

            previousAdminRequestFocus &&

            previousAdminRequestFocus.isConnected &&

            previousAdminRequestFocus.getClientRects().length > 0

        ) {

            previousAdminRequestFocus.focus();

        } else {

            adminRequestSearch.focus();

        }

    }

    previousAdminRequestFocus = null;

}


// 19. SÜREÇ GÖSTERGESİ ADIMI

function createAdminRequestTimelineStep(
    title,
    icon,
    state,
    description = ""
) {

    const step = document.createElement("div");

    step.className = "admin-request-timeline-step";

    if (state) {

        step.classList.add(state);

    }

    step.innerHTML = `

        <div class="admin-request-timeline-icon">

            <i class="fa-solid" aria-hidden="true"></i>

        </div>

        <strong></strong>

        <small></small>

    `;

    step.querySelector("i").classList.add(icon);

    step.querySelector("strong").textContent = title;

    step.querySelector("small").textContent = description;

    return step;

}


// 20. DİNAMİK SÜREÇ GÖSTERGESİ

function renderAdminRequestTimeline(request) {

    const timeline = document.querySelector(

        "#adminRequestTimeline"

    );

    timeline.replaceChildren();

    let steps = [];


    // Bekleyen talep

    if (request.status === "pending") {

        steps = [

            {
                title: "Oluşturuldu",
                icon: "fa-check",
                state: "done",
                description: formatAdminDate(request.date)
            },

            {
                title: "Bekliyor",
                icon: "fa-clock",
                state: "current"
            },

            {
                title: "Hizmet Başladı",
                icon: "fa-wrench",
                state: ""
            },

            {
                title: "Tamamlandı",
                icon: "fa-check",
                state: ""
            }

        ];

    }


    // Devam eden talep

    else if (request.status === "in-progress") {

        steps = [

            {
                title: "Oluşturuldu",
                icon: "fa-check",
                state: "done",
                description: formatAdminDate(request.date)
            },

            {
                title: "Devam Ediyor",
                icon: "fa-wrench",
                state: "current"
            },

            {
                title: "Tamamlandı",
                icon: "fa-check",
                state: ""
            }

        ];

    }


    // Tamamlanan talep

    else if (request.status === "completed") {

        steps = [

            {
                title: "Oluşturuldu",
                icon: "fa-check",
                state: "done",
                description: formatAdminDate(request.date)
            },

            {
                title: "Hizmet Süreci",
                icon: "fa-check",
                state: "done"
            },

            {
                title: "Tamamlandı",
                icon: "fa-check",
                state: "finished"
            }

        ];

    }


    // İptal edilen talep

    else if (request.status === "cancelled") {

        steps = [

            {
                title: "Oluşturuldu",
                icon: "fa-check",
                state: "done",
                description: formatAdminDate(request.date)
            }

        ];

        if (request.previousStatus === "in-progress") {

            steps.push({

                title: "Hizmet Başladı",

                icon: "fa-wrench",

                state: "done"

            });

        }

        steps.push({

            title: "İptal Edildi",

            icon: "fa-xmark",

            state: "cancelled",

            description: request.cancelledAt

                ? formatAdminDate(request.cancelledAt)

                : ""

        });

    }

    else {

        timeline.textContent = "Talep durumu bilinmiyor.";

        return;

    }


    steps.forEach(step => {

        timeline.appendChild(

            createAdminRequestTimelineStep(

                step.title,

                step.icon,

                step.state,

                step.description || ""

            )

        );

    });

}


// 21. TALEP İPTAL EDİLEBİLİR Mİ?

function canAdminCancelRequest(request) {

    return request &&

        ["pending", "in-progress"].includes(

            request.status

        );

}


// 22. TALEP DETAY PENCERESİ

function openAdminRequestDetail(requestId) {

    const request = findAdminRequest(requestId);

    if (!request) return;

    selectedAdminRequestId = requestId;


    // Talep bilgileri

    setAdminText(

        "adminRequestDetailReference",

        "TALEP #" + request.id

    );

    setAdminText(

        "adminRequestDetailService",

        request.service

    );

    setAdminText(

        "adminRequestDetailId",

        "#" + request.id

    );

    setAdminText(

        "adminRequestDetailLocation",

        request.location || "-"

    );

    setAdminText(

        "adminRequestDetailDate",

        formatAdminDate(request.date)

    );

    setAdminText(

        "adminRequestDetailCategory",

        request.service

    );

    setAdminText(

        "adminRequestDetailDescription",

        request.description ||

        "Talep açıklaması bulunmuyor."

    );


    // Hizmet ikonu

    document.querySelector(

        "#adminRequestDetailIcon i"

    ).className =

        "fa-solid " +

        getAdminRequestServiceIcon(request.service);


    // Durum etiketi

    setAdminRequestStatusBadge(

        document.querySelector("#adminRequestDetailStatus"),

        request.status

    );


    // Müşteri bilgileri

    const customer = getAdminRequestCustomer(request);

    const customerName =
        getAdminRequestCustomerName(request);

    setAdminText(

        "adminRequestCustomerAvatar",

        getAdminInitials(customerName)

    );

    setAdminText(

        "adminRequestCustomerName",

        customerName

    );

    setAdminText(

        "adminRequestCustomerId",

        request.customerId

            ? "#" + request.customerId

            : "-"

    );

    setAdminText(

        "adminRequestCustomerEmail",

        customer?.email || "E-posta bilgisi bulunmuyor"

    );


    // Usta bilgileri

    const technician = getAdminRequestTechnician(request);

    const technicianName =
        getAdminRequestTechnicianName(request);

    const hasAssignment = Boolean(

        technicianName || request.technicianId

    );

    const technicianAvatar = document.querySelector(

        "#adminRequestTechnicianAvatar"

    );

    technicianAvatar.textContent = technicianName

        ? getAdminInitials(technicianName)

        : "-";

    technicianAvatar.classList.toggle(

        "unassigned",

        !hasAssignment

    );

    setAdminText(

        "adminRequestTechnicianName",

        technicianName ||

        (
            hasAssignment

                ? "Usta bilgisi bulunamadı"

                : "Henüz atanmadı"
        )

    );

    setAdminText(

        "adminRequestTechnicianId",

        request.technicianId

            ? "#" + request.technicianId

            : "-"

    );

    setAdminText(

        "adminRequestTechnicianEmail",

        technician?.email ||

        (
            hasAssignment

                ? "E-posta bilgisi bulunmuyor"

                : "Atanmış usta bulunmuyor"
        )

    );


    // Süreç göstergesi

    renderAdminRequestTimeline(request);


    // İptal butonu

    document.querySelector(

        "#adminOpenCancelRequestBtn"

    ).hidden = !canAdminCancelRequest(request);


    // İptal bilgileri

    const cancellationInfo = document.querySelector(

        "#adminRequestCancellationInfo"

    );

    cancellationInfo.hidden =

        request.status !== "cancelled";

    if (request.status === "cancelled") {

        const reason =

            adminRequestCancellationReasons[
                request.cancellationReason
            ] || "İptal nedeni belirtilmemiş.";

        const description =

            request.cancellationDescription ||

            "Bu kayıt için iptal açıklaması bulunmuyor.";

        setAdminText(

            "adminRequestCancellationReason",

            reason + "\n\n" + description

        );

        setAdminText(

            "adminRequestCancellationDate",

            request.cancelledAt

                ? "İptal tarihi: " +

                  formatAdminDate(request.cancelledAt)

                : "İptal tarihi belirtilmemiş."

        );

    } else {

        setAdminText("adminRequestCancellationReason", "");

        setAdminText("adminRequestCancellationDate", "");

    }


    // Bilgilendirme mesajı

    const notices = {

        pending:

            "Bu talep değerlendirme veya hizmet başlangıcı aşamasındadır. Gerektiğinde yönetici tarafından iptal edilebilir.",

        "in-progress":

            "Bu hizmet devam etmektedir. İptal işleminin bağlı randevu ve tekliflere etkisi gerçek sistemde backend tarafından yönetilecektir.",

        completed:

            "Bu hizmet tamamlanmıştır. Tamamlanan hizmetler iptal edilemez.",

        cancelled:

            "Bu hizmet talebi iptal edilmiştir. Talep geçmişi korunmaktadır."

    };

    setAdminText(

        "adminRequestDetailNotice",

        Object.hasOwn(notices, request.status)

            ? notices[request.status]

            : "Talep durumu doğrulanamadı."

    );


    // Pencereyi aç

    openAdminRequestModal(

        adminRequestDetailModal,

        document.querySelector("#adminCloseRequestDetailBtn")

    );

    adminRequestDetailModal.querySelector(

        ".admin-request-detail-body"

    ).scrollTop = 0;

}


// 23. İNCELE BUTONLARI

adminRequestsTableBody.addEventListener("click", event => {

    const button = event.target.closest(

        ".admin-request-detail-btn"

    );

    if (!button) return;

    openAdminRequestDetail(button.dataset.requestId);

});


// 24. DETAY PENCERESİNİ KAPAT

[

    "adminCloseRequestDetailBtn",

    "adminRequestDetailCloseBtn"

].forEach(id => {

    document.getElementById(id).addEventListener(

        "click",

        () => closeAdminRequestModal()

    );

});


// 25. İPTAL AÇIKLAMASI KARAKTER SAYACI

function updateAdminCancelRequestCounter() {

    const count =
        adminCancelRequestDescription.value.length;

    const counter = document.querySelector(

        "#adminCancelRequestCharacterCount"

    );

    counter.textContent = count + " / 500";

    counter.classList.toggle(

        "limit-reached",

        count >= 500

    );

}


adminCancelRequestDescription.addEventListener(

    "input",

    updateAdminCancelRequestCounter

);


adminCancelRequestForm.addEventListener("input", () => {

    clearAdminApprovalMessage(

        adminCancelRequestFormMessage

    );

});


// 26. İPTAL FORMUNU TEMİZLE

function resetAdminCancelRequestForm() {

    adminCancelRequestForm.reset();

    updateAdminCancelRequestCounter();

    clearAdminApprovalMessage(

        adminCancelRequestFormMessage

    );

}


// 27. İPTAL PENCERESİNİ AÇ

function openAdminCancelRequestModal() {

    const request = findAdminRequest(

        selectedAdminRequestId

    );

    if (!canAdminCancelRequest(request)) return;

    resetAdminCancelRequestForm();

    setAdminText(

        "adminCancelRequestId",

        "#" + request.id

    );

    setAdminText(

        "adminCancelRequestService",

        request.service

    );

    setAdminText(

        "adminCancelRequestCustomer",

        getAdminRequestCustomerName(request)

    );

    openAdminRequestModal(

        adminCancelRequestModal,

        adminCancelRequestReasonType

    );

    adminCancelRequestModal.querySelector(

        ".admin-cancel-request-body"

    ).scrollTop = 0;

}


document.querySelector(

    "#adminOpenCancelRequestBtn"

).addEventListener(

    "click",

    openAdminCancelRequestModal

);


// 28. TALEP İPTAL ETME FONKSİYONU

function cancelAdminRequest(
    requestId,
    reason,
    description
) {

    const request = findAdminRequest(requestId);

    if (!canAdminCancelRequest(request)) {

        return false;

    }

    if (!Object.hasOwn(

        adminRequestCancellationReasons,

        reason

    )) {

        return false;

    }

    const cleanDescription = description.trim();

    if (

        cleanDescription.length < 10 ||

        cleanDescription.length > 500

    ) {

        return false;

    }


    // Önceki talep durumunu koru

    request.previousStatus = request.status;


    // Talebi iptal et

    request.status = "cancelled";

    request.cancellationReason = reason;

    request.cancellationDescription = cleanDescription;

    request.cancelledAt = new Date().toISOString();

    request.cancelledBy = "admin";


    // Son Aktivitelere kayıt ekle

    addAdminActivity(

        "Hizmet talebi iptal edildi",

        "#" + request.id +

        " numaralı " +

        request.service +

        " talebi yönetici tarafından iptal edildi.",

        "red"

    );

    return true;

}


// 29. İLGİLİ BÖLÜMLERİ GÜNCELLE

function refreshAdminRequestViews() {

    // Hizmet Talepleri

    renderAdminRequests();

    // Müşteri Yönetimi

    renderAdminCustomers();

    // Genel Bakış ve grafikler

    updateAdminDashboard();

}


// 30. İPTAL FORMUNU GÖNDER

adminCancelRequestForm.addEventListener(

    "submit",

    event => {

        event.preventDefault();

        const request = findAdminRequest(

            selectedAdminRequestId

        );

        const reason = adminCancelRequestReasonType.value;

        const description =

            adminCancelRequestDescription.value.trim();


        // Talep durumu kontrolü

        if (!canAdminCancelRequest(request)) {

            showAdminApprovalMessage(

                adminCancelRequestFormMessage,

                "Bu hizmet talebi artık iptal edilemez.",

                "error"

            );

            return;

        }


        // İptal nedeni kontrolü

        if (!Object.hasOwn(

            adminRequestCancellationReasons,

            reason

        )) {

            showAdminApprovalMessage(

                adminCancelRequestFormMessage,

                "Lütfen geçerli bir iptal nedeni seçiniz.",

                "error"

            );

            adminCancelRequestReasonType.focus();

            return;

        }


        // Açıklama uzunluğu kontrolü

        if (

            description.length < 10 ||

            description.length > 500

        ) {

            showAdminApprovalMessage(

                adminCancelRequestFormMessage,

                "İptal açıklaması 10 ile 500 karakter arasında olmalıdır.",

                "error"

            );

            adminCancelRequestDescription.focus();

            return;

        }


        // İptal işlemini gerçekleştir

        const isCancelled = cancelAdminRequest(

            request.id,

            reason,

            description

        );

        if (!isCancelled) {

            showAdminApprovalMessage(

                adminCancelRequestFormMessage,

                "İptal işlemi gerçekleştirilemedi.",

                "error"

            );

            return;

        }

        const requestId = request.id;


        // Pencereyi kapat

        closeAdminRequestModal(false);


        // Filtreleri sıfırla

        adminRequestSearch.value = "";

        adminRequestCategoryFilter.value = "all";

        adminRequestStatusFilter.value = "all";

        adminRequestSort.value = "newest";


        // İlgili bölümleri güncelle

        refreshAdminRequestViews();


        // Başarı mesajı

        showAdminApprovalMessage(

            adminRequestMessage,

            "#" + requestId +

            " numaralı hizmet talebi başarıyla iptal edildi (demo).",

            "success"

        );

        adminRequestSearch.focus();

    }

);


// 31. İPTAL İŞLEMİNDEN VAZGEÇ

function backToAdminRequestDetail() {

    resetAdminCancelRequestForm();

    openAdminRequestDetail(selectedAdminRequestId);

}


[

    "adminCloseCancelRequestBtn",

    "adminCancelRequestBackBtn"

].forEach(id => {

    document.getElementById(id).addEventListener(

        "click",

        backToAdminRequestDetail

    );

});


// 32. MODAL DIŞINA TIKLAMA

adminRequestDetailModal.addEventListener(

    "click",

    event => {

        if (event.target === adminRequestDetailModal) {

            closeAdminRequestModal();

        }

    }

);


adminCancelRequestModal.addEventListener(

    "click",

    event => {

        if (event.target === adminCancelRequestModal) {

            backToAdminRequestDetail();

        }

    }

);


// 33. ESC VE TAB KLAVYE KONTROLLERİ

document.addEventListener("keydown", event => {

    if (!activeAdminRequestModal) return;

    if (event.key === "Escape") {

        event.preventDefault();

        if (

            activeAdminRequestModal ===

            adminCancelRequestModal

        ) {

            backToAdminRequestDetail();

        } else {

            closeAdminRequestModal();

        }

        return;

    }

    trapAdminFocus(

        event,

        activeAdminRequestModal

    );

});


// 34. MENÜ ENTEGRASYONU

document.addEventListener("click", event => {

    const button = event.target.closest(

        '[data-section="requests"]'

    );

    if (button) {

        renderAdminRequests();

    }

});


// 35. BAŞLANGIÇ İŞLEMLERİ

resetAdminCancelRequestForm();

renderAdminRequests();

// ==========================================
// SMART TESİSAT - ADMIN STUDIO
// DEĞERLENDİRME YÖNETİMİ
// ==========================================


// 1. ÖRNEK DEĞERLENDİRME VERİLERİ

const adminDemoReviewRatings = [
    5, 4, 3, 5, 5, 4, 5, 5
];

const adminDemoReviewComments = [

    "Çok hızlı geldi ve sorunu kısa sürede çözdü. Hizmetten oldukça memnun kaldım.",

    "İşini özenli yaptı. Genel olarak hizmetten memnun kaldım.",

    "Sorun çözüldü ancak randevu saatinden biraz geç geldi.",

    "Profesyonel ve kaliteli bir hizmet aldım. Teşekkür ederim.",

    "Tesisat sorununu başarılı bir şekilde giderdi. Tavsiye ederim.",

    "İletişimi iyiydi ve yaptığı işten memnun kaldım.",

    "Temiz ve düzenli çalıştı. Tekrar tercih ederim.",

    "Beklediğimden daha hızlı bir hizmet aldım. Çok memnun kaldım."

];


// Tamamlanan hizmetlerden değerlendirme oluştur

const adminReviews = adminRequests

    .filter(request =>

        request.status === "completed" &&

        request.customerId &&

        request.technicianId &&

        adminCustomers.some(
            customer => customer.id === request.customerId
        ) &&

        adminTechnicians.some(
            technician => technician.id === request.technicianId
        )

    )

    .map((request, index) => ({

        id: "DG" + String(index + 1).padStart(3, "0"),

        requestId: request.id,

        customerId: request.customerId,

        technicianId: request.technicianId,

        rating: adminDemoReviewRatings[
            index % adminDemoReviewRatings.length
        ],

        comment: adminDemoReviewComments[
            index % adminDemoReviewComments.length
        ],

        date: request.date,

        visibility: "visible",

        hiddenReason: null,

        hiddenDescription: null,

        hiddenAt: null,

        moderationHistory: []

    }));


// 2. HTML ELEMANLARI

const adminReviewSearch =
    document.querySelector("#adminReviewSearch");

const adminReviewRatingFilter =
    document.querySelector("#adminReviewRatingFilter");

const adminReviewVisibilityFilter =
    document.querySelector("#adminReviewVisibilityFilter");

const adminReviewSort =
    document.querySelector("#adminReviewSort");

const adminReviewGrid =
    document.querySelector("#adminReviewGrid");

const adminEmptyReviews =
    document.querySelector("#adminEmptyReviews");

const adminReviewMessage =
    document.querySelector("#adminReviewMessage");

const adminReviewDetailModal =
    document.querySelector("#adminReviewDetailModal");

const adminReviewVisibilityModal =
    document.querySelector("#adminReviewVisibilityModal");

const adminReviewVisibilityForm =
    document.querySelector("#adminReviewVisibilityForm");

const adminReviewVisibilityReasonArea =
    document.querySelector("#adminReviewVisibilityReasonArea");

const adminReviewHideReasonType =
    document.querySelector("#adminReviewHideReasonType");

const adminReviewHideDescription =
    document.querySelector("#adminReviewHideDescription");

const adminReviewVisibilityFormMessage =
    document.querySelector("#adminReviewVisibilityFormMessage");

const adminHideReviewBtn =
    document.querySelector("#adminHideReviewBtn");

const adminPublishReviewBtn =
    document.querySelector("#adminPublishReviewBtn");


// 3. BAŞLANGIÇ DEĞİŞKENLERİ

let selectedAdminReviewId = null;

let selectedAdminReviewAction = null;

let activeAdminReviewModal = null;

let previousAdminReviewFocus = null;

let previousAdminReviewOverflow = "";


// 4. GİZLEME NEDENLERİ

const adminReviewHideReasons = {

    "offensive-language":
        "Hakaret veya uygunsuz dil",

    "personal-information":
        "Kişisel bilgi paylaşımı",

    "spam":
        "Spam veya reklam içeriği",

    "fake-review":
        "Sahte değerlendirme",

    "irrelevant-content":
        "Hizmetle ilgisiz içerik",

    "other":
        "Diğer"

};


// 5. DEĞERLENDİRME BULMA

function findAdminReview(reviewId) {

    return adminReviews.find(

        review => review.id === reviewId

    );

}


// 6. İLİŞKİLİ MÜŞTERİ, USTA VE TALEP BİLGİLERİ

function getAdminReviewCustomer(review) {

    return adminCustomers.find(

        customer => customer.id === review.customerId

    );

}


function getAdminReviewTechnician(review) {

    return adminTechnicians.find(

        technician => technician.id === review.technicianId

    );

}


function getAdminReviewRequest(review) {

    return adminRequests.find(

        request => request.id === review.requestId

    );

}


function getAdminReviewCustomerName(review) {

    return getAdminReviewCustomer(review)?.name

        || "Müşteri bilgisi bulunamadı";

}


function getAdminReviewTechnicianName(review) {

    return getAdminReviewTechnician(review)?.name

        || "Usta bilgisi bulunamadı";

}


function getAdminReviewService(review) {

    return getAdminReviewRequest(review)?.service

        || "Hizmet bilgisi bulunamadı";

}


// 7. GEÇERLİ PUAN KONTROLÜ

function isValidAdminReviewRating(rating) {

    return Number.isInteger(rating) &&

        rating >= 1 &&

        rating <= 5;

}


// 8. GÖRÜNÜR DEĞERLENDİRMELER

function getAdminVisibleReviews() {

    return adminReviews.filter(

        review => review.visibility === "visible"

    );

}


// 9. ORTALAMA PUAN HESAPLAMA

function calculateAdminReviewAverage(reviews) {

    const validReviews = reviews.filter(

        review => isValidAdminReviewRating(review.rating)

    );

    if (validReviews.length === 0) {

        return null;

    }

    const total = validReviews.reduce(

        (sum, review) => sum + review.rating,

        0

    );

    return total / validReviews.length;

}


function formatAdminReviewRating(rating) {

    if (rating === null || !Number.isFinite(rating)) {

        return "-";

    }

    return rating.toLocaleString("tr-TR", {

        minimumFractionDigits: 1,

        maximumFractionDigits: 1

    });

}


// 10. DİNAMİK YILDIZ OLUŞTURMA

function renderAdminReviewStars(element, rating) {

    element.replaceChildren();

    const safeRating = Number.isFinite(rating)

        ? Math.min(5, Math.max(0, rating))

        : 0;

    // Görsel yıldızlar en yakın yarım yıldıza yuvarlanır

    const displayRating =

        Math.round(safeRating * 2) / 2;

    for (let index = 1; index <= 5; index++) {

        const star = document.createElement("i");

        if (displayRating >= index) {

            star.className = "fa-solid fa-star";

        } else if (displayRating >= index - 0.5) {

            star.className = "fa-solid fa-star-half-stroke";

        } else {

            star.className = "fa-regular fa-star empty";

        }

        star.setAttribute("aria-hidden", "true");

        element.appendChild(star);

    }

    element.setAttribute("role", "img");

    element.setAttribute(

        "aria-label",

        rating === null

            ? "Henüz değerlendirme yok"

            : "5 üzerinden " +
              formatAdminReviewRating(safeRating)

    );

}


// 11. DEĞERLENDİRME İSTATİSTİKLERİ

function updateAdminReviewStats() {

    const total = adminReviews.length;

    const visibleReviews = getAdminVisibleReviews();

    const visible = visibleReviews.length;

    const hidden = adminReviews.filter(

        review => review.visibility === "hidden"

    ).length;

    const average = calculateAdminReviewAverage(

        visibleReviews

    );

    setAdminText("adminReviewTotalCount", total);

    setAdminText(

        "adminReviewAverageRating",

        formatAdminReviewRating(average)

    );

    setAdminText("adminReviewVisibleCount", visible);

    setAdminText("adminReviewHiddenCount", hidden);

    setAdminText(

        "adminReviewRecordCount",

        total + " kayıt"

    );

    setAdminText(

        "adminReviewRatingSummary",

        formatAdminReviewRating(average)

    );

    setAdminText(

        "adminReviewRatingCount",

        visible + " değerlendirme"

    );

    renderAdminReviewStars(

        document.querySelector("#adminReviewSummaryStars"),

        average

    );

}


// 12. YILDIZ PUANI DAĞILIM GRAFİĞİ

function renderAdminReviewDistribution() {

    const visibleReviews = getAdminVisibleReviews()

        .filter(review =>

            isValidAdminReviewRating(review.rating)

        );

    const total = visibleReviews.length;

    const ratingTypes = [

        { rating: 5, prefix: "Five" },

        { rating: 4, prefix: "Four" },

        { rating: 3, prefix: "Three" },

        { rating: 2, prefix: "Two" },

        { rating: 1, prefix: "One" }

    ];

    ratingTypes.forEach(item => {

        const count = visibleReviews.filter(

            review => review.rating === item.rating

        ).length;

        const percent = total > 0

            ? (count / total) * 100

            : 0;

        setAdminText(

            "adminReview" + item.prefix + "StarCount",

            count

        );

        const bar = document.getElementById(

            "adminReview" + item.prefix + "StarBar"

        );

        bar.style.width = percent + "%";

        bar.parentElement.setAttribute(

            "role",

            "img"

        );

        bar.parentElement.setAttribute(

            "aria-label",

            item.rating + " yıldız: " +

            count + " değerlendirme, %" +

            percent.toLocaleString("tr-TR", {

                maximumFractionDigits: 1

            })

        );

        bar.title =

            count + " değerlendirme (%" +

            percent.toLocaleString("tr-TR", {

                maximumFractionDigits: 1

            }) + ")";

    });

}


// 13. GÖRÜNÜRLÜK DURUM ETİKETİ

function setAdminReviewVisibilityBadge(element, visibility) {

    element.className = "admin-review-visibility-badge";

    const icon = document.createElement("i");

    let label;

    if (visibility === "visible") {

        element.classList.add("visible");

        icon.className = "fa-solid fa-eye";

        label = "Görünür";

    } else if (visibility === "hidden") {

        element.classList.add("hidden");

        icon.className = "fa-solid fa-eye-slash";

        label = "Gizlendi";

    } else {

        icon.className = "fa-solid fa-circle-info";

        label = "Bilinmiyor";

    }

    icon.setAttribute("aria-hidden", "true");

    element.replaceChildren(

        icon,

        document.createTextNode(" " + label)

    );

}


// 14. DİNAMİK DEĞERLENDİRME KARTI

function createAdminReviewCard(review) {

    const card = document.createElement("article");

    card.className = "admin-review-card";

    card.dataset.reviewId = review.id;

    card.dataset.visibility = review.visibility;


    card.innerHTML = `

        <div class="admin-review-card-header">

            <div class="admin-review-card-user">

                <div class="admin-review-card-avatar"></div>

                <div class="admin-review-card-user-info">

                    <h3></h3>

                    <p></p>

                </div>

            </div>

            <div class="admin-review-card-rating">

                <div class="admin-review-card-stars"></div>

                <strong></strong>

            </div>

        </div>


        <div class="admin-review-card-body">

            <div class="admin-review-card-service">

                <span class="admin-review-card-service-tag">

                    <i class="fa-solid fa-wrench"
                       aria-hidden="true"></i>

                    <span></span>

                </span>

                <small></small>

            </div>


            <div class="admin-review-card-comment">

                <i class="fa-solid fa-quote-left"
                   aria-hidden="true"></i>

                <p></p>

            </div>


            <div class="admin-review-card-date">

                <i class="fa-regular fa-calendar"
                   aria-hidden="true"></i>

                <span></span>

            </div>

        </div>


        <div class="admin-review-card-footer">

            <span class="admin-review-visibility-badge"></span>

            <button type="button"
                    class="admin-review-detail-btn">

                <i class="fa-regular fa-eye"></i>

                İncele

            </button>

        </div>

    `;


    // Müşteri bilgileri

    const customerName = getAdminReviewCustomerName(review);

    const technicianName = getAdminReviewTechnicianName(review);

    card.querySelector(

        ".admin-review-card-avatar"

    ).textContent = getAdminInitials(customerName);


    card.querySelector(

        ".admin-review-card-user-info h3"

    ).textContent = customerName;


    card.querySelector(

        ".admin-review-card-user-info p"

    ).textContent = "Usta: " + technicianName;


    // Yıldız puanı

    renderAdminReviewStars(

        card.querySelector(".admin-review-card-stars"),

        review.rating

    );

    card.querySelector(

        ".admin-review-card-rating strong"

    ).textContent =

        formatAdminReviewRating(review.rating) + " / 5";


    // Hizmet bilgisi

    card.querySelector(

        ".admin-review-card-service-tag span"

    ).textContent = getAdminReviewService(review);


    card.querySelector(

        ".admin-review-card-service small"

    ).textContent = "#" + review.id;


    // Müşteri yorumu

    const commentBox = card.querySelector(

        ".admin-review-card-comment"

    );

    const comment = String(review.comment || "").trim();

    commentBox.querySelector("p").textContent =

        comment || "Müşteri yorum yazmamış.";


    commentBox.classList.toggle(

        "no-comment",

        !comment

    );


    // Değerlendirme tarihi

    card.querySelector(

        ".admin-review-card-date span"

    ).textContent = formatAdminDate(review.date);


    // Görünürlük etiketi

    setAdminReviewVisibilityBadge(

        card.querySelector(".admin-review-visibility-badge"),

        review.visibility

    );


    // İncele butonu

    const detailButton = card.querySelector(

        ".admin-review-detail-btn"

    );

    detailButton.dataset.reviewId = review.id;

    detailButton.setAttribute(

        "aria-label",

        review.id + " numaralı değerlendirmeyi incele"

    );

    return card;

}


// 15. DEĞERLENDİRMELERİ LİSTELE

function renderAdminReviews() {

    const searchValue = adminReviewSearch.value

        .trim()

        .toLocaleLowerCase("tr-TR");

    const rating = adminReviewRatingFilter.value;

    const visibility = adminReviewVisibilityFilter.value;

    const sort = adminReviewSort.value;


    // Arama ve filtreleme

    const filteredReviews = adminReviews.filter(review => {

        const searchText = [

            review.id,

            "#" + review.id,

            review.requestId,

            review.customerId,

            review.technicianId,

            getAdminReviewCustomerName(review),

            getAdminReviewTechnicianName(review),

            getAdminReviewService(review),

            review.comment

        ].join(" ").toLocaleLowerCase("tr-TR");


        const matchesSearch =

            searchText.includes(searchValue);


        const matchesRating =

            rating === "all" ||

            review.rating === Number(rating);


        const matchesVisibility =

            visibility === "all" ||

            review.visibility === visibility;


        return (

            matchesSearch &&

            matchesRating &&

            matchesVisibility

        );

    });


    // Sıralama

    filteredReviews.sort((a, b) => {

        switch (sort) {

            case "oldest":

                return new Date(a.date) - new Date(b.date)
                    || a.id.localeCompare(b.id);

            case "rating-high":

                return b.rating - a.rating;

            case "rating-low":

                return a.rating - b.rating;

            case "newest":

            default:

                return new Date(b.date) - new Date(a.date)
                    || b.id.localeCompare(a.id);

        }

    });


    // Kartları oluştur

    adminReviewGrid.replaceChildren();

    filteredReviews.forEach(review => {

        adminReviewGrid.appendChild(

            createAdminReviewCard(review)

        );

    });


    // Sonuç sayısı

    setAdminText(

        "adminReviewResultCount",

        filteredReviews.length +

        " değerlendirme gösteriliyor."

    );


    // Boş sonuç kontrolü

    const isEmpty = filteredReviews.length === 0;

    adminReviewGrid.hidden = isEmpty;

    adminEmptyReviews.hidden = !isEmpty;

    if (isEmpty) {

        setAdminText(

            "adminEmptyReviewsText",

            adminReviews.length === 0

                ? "Henüz değerlendirme bulunmuyor."

                : "Arama ve filtreleme kriterlerinize uygun değerlendirme bulunamadı."

        );

    }


    // İstatistikleri güncelle

    updateAdminReviewStats();

    renderAdminReviewDistribution();

}


// 16. ARAMA VE FİLTRELEME OLAYLARI

adminReviewSearch.addEventListener("input", () => {

    clearAdminApprovalMessage(adminReviewMessage);

    renderAdminReviews();

});


[

    adminReviewRatingFilter,

    adminReviewVisibilityFilter,

    adminReviewSort

].forEach(element => {

    element.addEventListener("change", () => {

        clearAdminApprovalMessage(adminReviewMessage);

        renderAdminReviews();

    });

});


// 17. FİLTRELERİ TEMİZLE

function resetAdminReviewFilters() {

    adminReviewSearch.value = "";

    adminReviewRatingFilter.value = "all";

    adminReviewVisibilityFilter.value = "all";

    adminReviewSort.value = "newest";

    clearAdminApprovalMessage(adminReviewMessage);

    renderAdminReviews();

}


[

    "adminClearReviewFilters",

    "adminResetReviewsBtn"

].forEach(id => {

    document.getElementById(id).addEventListener(

        "click",

        () => {

            resetAdminReviewFilters();

            adminReviewSearch.focus();

        }

    );

});


// 18. ORTAK MODAL AÇMA

function openAdminReviewModal(modal, focusElement) {

    if (!activeAdminReviewModal) {

        previousAdminReviewFocus =

            document.activeElement;

        previousAdminReviewOverflow =

            document.body.style.overflow;

    } else {

        activeAdminReviewModal.hidden = true;

    }

    closeAdminNotifications();

    activeAdminReviewModal = modal;

    modal.hidden = false;

    document.body.style.overflow = "hidden";

    if (focusElement) {

        focusElement.focus();

    }

    adminLayout.inert = true;

}


// 19. ORTAK MODAL KAPATMA

function closeAdminReviewModal(restoreFocus = true) {

    if (!activeAdminReviewModal) return;

    activeAdminReviewModal.hidden = true;

    activeAdminReviewModal = null;

    selectedAdminReviewId = null;

    selectedAdminReviewAction = null;

    adminLayout.inert = false;

    document.body.style.overflow =

        previousAdminReviewOverflow;

    resetAdminReviewVisibilityForm();

    if (restoreFocus) {

        if (

            previousAdminReviewFocus &&

            previousAdminReviewFocus.isConnected &&

            previousAdminReviewFocus.getClientRects().length > 0

        ) {

            previousAdminReviewFocus.focus();

        } else {

            adminReviewSearch.focus();

        }

    }

    previousAdminReviewFocus = null;

}


// 20. DEĞERLENDİRME DETAY PENCERESİ

function openAdminReviewDetail(reviewId) {

    const review = findAdminReview(reviewId);

    if (!review) return;

    selectedAdminReviewId = reviewId;

    const customerName =

        getAdminReviewCustomerName(review);

    const technicianName =

        getAdminReviewTechnicianName(review);

    const isVisible = review.visibility === "visible";

    const isHidden = review.visibility === "hidden";


    // Değerlendirme bilgileri

    setAdminText(

        "adminReviewDetailReference",

        "DEĞERLENDİRME #" + review.id

    );

    setAdminText(

        "adminReviewDetailRating",

        formatAdminReviewRating(review.rating)

    );

    renderAdminReviewStars(

        document.querySelector("#adminReviewDetailStars"),

        review.rating

    );

    setAdminReviewVisibilityBadge(

        document.querySelector("#adminReviewDetailVisibility"),

        review.visibility

    );


    // Müşteri bilgileri

    setAdminText(

        "adminReviewDetailCustomerAvatar",

        getAdminInitials(customerName)

    );

    setAdminText(

        "adminReviewDetailCustomerName",

        customerName

    );

    setAdminText(

        "adminReviewDetailCustomerId",

        "#" + review.customerId

    );


    // Usta bilgileri

    setAdminText(

        "adminReviewDetailTechnicianAvatar",

        getAdminInitials(technicianName)

    );

    setAdminText(

        "adminReviewDetailTechnicianName",

        technicianName

    );

    setAdminText(

        "adminReviewDetailTechnicianId",

        "#" + review.technicianId

    );


    // Hizmet bilgileri

    setAdminText(

        "adminReviewDetailService",

        getAdminReviewService(review)

    );

    setAdminText(

        "adminReviewDetailRequestId",

        "#" + review.requestId

    );

    setAdminText(

        "adminReviewDetailDate",

        formatAdminDate(review.date)

    );


    // Müşteri yorumu

    setAdminText(

        "adminReviewDetailComment",

        String(review.comment || "").trim() ||

        "Müşteri yorum yazmamış."

    );


    // Gizlenen değerlendirme bilgileri

    const hiddenInfo = document.querySelector(

        "#adminReviewHiddenInfo"

    );

    hiddenInfo.hidden = !isHidden;

    if (isHidden) {

        const reason =

            adminReviewHideReasons[review.hiddenReason] ||

            "Gizleme nedeni belirtilmemiş.";

        const description =

            review.hiddenDescription ||

            "İşlem açıklaması bulunmuyor.";

        setAdminText(

            "adminReviewHiddenReason",

            reason + "\n\n" + description

        );

        setAdminText(

            "adminReviewHiddenDate",

            review.hiddenAt

                ? "Gizleme tarihi: " +

                  formatAdminDate(review.hiddenAt)

                : "Gizleme tarihi belirtilmemiş."

        );

    } else {

        setAdminText("adminReviewHiddenReason", "");

        setAdminText("adminReviewHiddenDate", "");

    }


    // İşlem butonları

    adminHideReviewBtn.hidden = !isVisible;

    adminPublishReviewBtn.hidden = !isHidden;


    // Bilgilendirme

    setAdminText(

        "adminReviewDetailNotice",

        isVisible

            ? "Bu değerlendirme görünür durumdadır ve puan ortalamasına dahil edilmektedir. Düşük puan tek başına gizleme nedeni değildir."

            : isHidden

                ? "Bu değerlendirme gizlenmiştir ve görünür puan ortalamasına dahil edilmemektedir. Orijinal yorum ve puan korunmaktadır."

                : "Değerlendirme görünürlük durumu doğrulanamadı."

    );


    // Pencereyi aç

    openAdminReviewModal(

        adminReviewDetailModal,

        document.querySelector("#adminCloseReviewDetailBtn")

    );

    adminReviewDetailModal.querySelector(

        ".admin-review-detail-body"

    ).scrollTop = 0;

}


// 21. İNCELE BUTONLARI

adminReviewGrid.addEventListener("click", event => {

    const button = event.target.closest(

        ".admin-review-detail-btn"

    );

    if (!button) return;

    openAdminReviewDetail(button.dataset.reviewId);

});


// 22. DETAY PENCERESİ KAPATMA

[

    "adminCloseReviewDetailBtn",

    "adminReviewDetailCloseBtn"

].forEach(id => {

    document.getElementById(id).addEventListener(

        "click",

        () => closeAdminReviewModal()

    );

});


// 23. KARAKTER SAYACI

function updateAdminReviewHideCounter() {

    const count = adminReviewHideDescription.value.length;

    const counter = document.querySelector(

        "#adminReviewHideCharacterCount"

    );

    counter.textContent = count + " / 500";

    counter.classList.toggle(

        "limit-reached",

        count >= 500

    );

}


adminReviewHideDescription.addEventListener(

    "input",

    updateAdminReviewHideCounter

);


adminReviewVisibilityForm.addEventListener(

    "input",

    () => {

        clearAdminApprovalMessage(

            adminReviewVisibilityFormMessage

        );

    }

);


// 24. GÖRÜNÜRLÜK FORMUNU TEMİZLE

function resetAdminReviewVisibilityForm() {

    adminReviewVisibilityForm.reset();

    adminReviewVisibilityReasonArea.hidden = true;

    adminReviewHideReasonType.disabled = true;

    adminReviewHideReasonType.required = false;

    adminReviewHideDescription.disabled = true;

    adminReviewHideDescription.required = false;

    updateAdminReviewHideCounter();

    clearAdminApprovalMessage(

        adminReviewVisibilityFormMessage

    );

}


// 25. GÖRÜNÜRLÜK PENCERESİNİ AÇ

function openAdminReviewVisibilityModal(action) {

    const review = findAdminReview(

        selectedAdminReviewId

    );

    if (!review) return;

    if (!["hide", "publish"].includes(action)) return;

    const isPublish = action === "publish";


    // İşlem durumu kontrolü

    if (

        (isPublish && review.visibility !== "hidden") ||

        (!isPublish && review.visibility !== "visible")

    ) {

        return;

    }

    selectedAdminReviewAction = action;

    resetAdminReviewVisibilityForm();


    // Pencere rengini değiştir

    adminReviewVisibilityModal.classList.toggle(

        "publish-mode",

        isPublish

    );


    // Başlık

    setAdminText(

        "adminReviewVisibilityTitle",

        isPublish

            ? "Değerlendirmeyi Yeniden Yayınla"

            : "Değerlendirmeyi Gizle"

    );

    setAdminText(

        "adminReviewVisibilitySubtitle",

        isPublish

            ? "Değerlendirmeyi yeniden görünür hale getirin."

            : "Değerlendirmenin gizlenme nedenini belirtiniz."

    );


    // Başlık ikonu

    document.querySelector(

        "#adminReviewVisibilityIcon i"

    ).className = isPublish

        ? "fa-solid fa-eye"

        : "fa-solid fa-eye-slash";


    // Değerlendirme özeti

    setAdminText(

        "adminVisibilityReviewId",

        "#" + review.id

    );

    setAdminText(

        "adminVisibilityReviewCustomer",

        getAdminReviewCustomerName(review)

    );

    setAdminText(

        "adminVisibilityReviewTechnician",

        "Usta: " + getAdminReviewTechnicianName(review)

    );

    renderAdminReviewStars(

        document.querySelector("#adminVisibilityReviewStars"),

        review.rating

    );


    // Gizleme nedeni alanları

    adminReviewVisibilityReasonArea.hidden = isPublish;

    adminReviewHideReasonType.disabled = isPublish;

    adminReviewHideReasonType.required = !isPublish;

    adminReviewHideDescription.disabled = isPublish;

    adminReviewHideDescription.required = !isPublish;


    // Bilgilendirme

    setAdminText(

        "adminReviewVisibilityNoticeText",

        isPublish

            ? "Değerlendirme yeniden görünür hale getirilecek ve puan ortalamasına dahil edilecektir."

            : "Değerlendirme kaydı silinmeyecek. Yalnızca görünürlüğü değiştirilecek ve görünür puan ortalamasına dahil edilmeyecektir. Düşük puan tek başına gizleme nedeni değildir."

    );


    // Onay butonu

    const confirmButton = document.querySelector(

        "#adminConfirmReviewVisibilityBtn"

    );

    const icon = document.createElement("i");

    icon.className = isPublish

        ? "fa-solid fa-eye"

        : "fa-solid fa-eye-slash";

    icon.setAttribute("aria-hidden", "true");

    confirmButton.replaceChildren(

        icon,

        document.createTextNode(

            isPublish

                ? " Yeniden Yayınla"

                : " Değerlendirmeyi Gizle"

        )

    );


    // Pencereyi aç

    openAdminReviewModal(

        adminReviewVisibilityModal,

        isPublish

            ? document.querySelector(

                "#adminCancelReviewVisibilityBtn"

              )

            : adminReviewHideReasonType

    );

    adminReviewVisibilityModal.querySelector(

        ".admin-review-visibility-body"

    ).scrollTop = 0;

}


// 26. GİZLEME VE YAYINLAMA BUTONLARI

adminHideReviewBtn.addEventListener("click", () => {

    openAdminReviewVisibilityModal("hide");

});


adminPublishReviewBtn.addEventListener("click", () => {

    openAdminReviewVisibilityModal("publish");

});


// 27. DEĞERLENDİRMEYİ GİZLE

function hideAdminReview(reviewId, reason, description) {

    const review = findAdminReview(reviewId);

    if (!review || review.visibility !== "visible") {

        return false;

    }

    if (!Object.hasOwn(adminReviewHideReasons, reason)) {

        return false;

    }

    const cleanDescription = description.trim();

    if (

        cleanDescription.length < 10 ||

        cleanDescription.length > 500

    ) {

        return false;

    }


    // Görünürlük durumunu değiştir

    review.visibility = "hidden";

    review.hiddenReason = reason;

    review.hiddenDescription = cleanDescription;

    review.hiddenAt = new Date().toISOString();


    // İşlem geçmişini koru

    review.moderationHistory.push({

        action: "hide",

        reason: reason,

        description: cleanDescription,

        date: review.hiddenAt

    });


    // Son Aktivitelere ekle

    addAdminActivity(

        "Değerlendirme gizlendi",

        "#" + review.id +

        " numaralı değerlendirme yönetici tarafından gizlendi.",

        "red"

    );

    return true;

}


// 28. DEĞERLENDİRMEYİ YENİDEN YAYINLA

function publishAdminReview(reviewId) {

    const review = findAdminReview(reviewId);

    if (!review || review.visibility !== "hidden") {

        return false;

    }

    review.visibility = "visible";


    // Önceki gizleme bilgileri işlem geçmişinde korunur

    review.moderationHistory.push({

        action: "publish",

        date: new Date().toISOString()

    });


    review.hiddenReason = null;

    review.hiddenDescription = null;

    review.hiddenAt = null;


    // Son Aktivitelere ekle

    addAdminActivity(

        "Değerlendirme yeniden yayınlandı",

        "#" + review.id +

        " numaralı değerlendirme yeniden görünür hale getirildi.",

        "green"

    );

    return true;

}


// 29. USTA PUANLARINI OTOMATİK GÜNCELLE

function updateAdminTechnicianReviewRatings() {

    const visibleReviews = getAdminVisibleReviews();

    adminTechnicians.forEach(technician => {

        const technicianReviews = visibleReviews.filter(

            review => review.technicianId === technician.id

        );

        const average = calculateAdminReviewAverage(

            technicianReviews

        );

        technician.rating = average === null

            ? 0

            : average;

        technician.reviewCount = technicianReviews.filter(

            review => isValidAdminReviewRating(review.rating)

        ).length;

    });

}


// 30. İLGİLİ BÖLÜMLERİ GÜNCELLE

function refreshAdminReviewViews() {

    // Usta puanlarını güncelle

    updateAdminTechnicianReviewRatings();

    // Değerlendirmeleri güncelle

    renderAdminReviews();

    // Usta Yönetimi

    renderAdminTechnicians();

    // Genel Bakış

    updateAdminDashboard();

}


// 31. GÖRÜNÜRLÜK FORMUNU GÖNDER

adminReviewVisibilityForm.addEventListener(

    "submit",

    event => {

        event.preventDefault();

        const review = findAdminReview(

            selectedAdminReviewId

        );

        if (!review) {

            showAdminApprovalMessage(

                adminReviewVisibilityFormMessage,

                "Değerlendirme kaydı bulunamadı.",

                "error"

            );

            return;

        }

        const action = selectedAdminReviewAction;

        const reviewId = review.id;

        let isSuccessful = false;


        // Gizleme işlemi

        if (action === "hide") {

            const reason = adminReviewHideReasonType.value;

            const description =

                adminReviewHideDescription.value.trim();

            if (!Object.hasOwn(adminReviewHideReasons, reason)) {

                showAdminApprovalMessage(

                    adminReviewVisibilityFormMessage,

                    "Lütfen geçerli bir gizleme nedeni seçiniz.",

                    "error"

                );

                adminReviewHideReasonType.focus();

                return;

            }

            if (

                description.length < 10 ||

                description.length > 500

            ) {

                showAdminApprovalMessage(

                    adminReviewVisibilityFormMessage,

                    "İşlem açıklaması 10 ile 500 karakter arasında olmalıdır.",

                    "error"

                );

                adminReviewHideDescription.focus();

                return;

            }

            isSuccessful = hideAdminReview(

                reviewId,

                reason,

                description

            );

        }


        // Yeniden yayınlama işlemi

        else if (action === "publish") {

            isSuccessful = publishAdminReview(reviewId);

        }


        // Başarısız işlem kontrolü

        if (!isSuccessful) {

            showAdminApprovalMessage(

                adminReviewVisibilityFormMessage,

                "İşlem gerçekleştirilemedi. Değerlendirme durumunu kontrol ediniz.",

                "error"

            );

            return;

        }


        // Pencereyi kapat

        closeAdminReviewModal(false);


        // Filtreleri sıfırla

        adminReviewSearch.value = "";

        adminReviewRatingFilter.value = "all";

        adminReviewVisibilityFilter.value = "all";

        adminReviewSort.value = "newest";


        // İlgili bölümleri güncelle

        refreshAdminReviewViews();


        // Başarı mesajı

        showAdminApprovalMessage(

            adminReviewMessage,

            "#" + reviewId +

            (

                action === "hide"

                    ? " numaralı değerlendirme gizlendi (demo)."

                    : " numaralı değerlendirme yeniden yayınlandı (demo)."

            ),

            "success"

        );

        adminReviewSearch.focus();

    }

);


// 32. GÖRÜNÜRLÜK İŞLEMİNDEN VAZGEÇ

function backToAdminReviewDetail() {

    resetAdminReviewVisibilityForm();

    selectedAdminReviewAction = null;

    openAdminReviewDetail(selectedAdminReviewId);

}


[

    "adminCloseReviewVisibilityBtn",

    "adminCancelReviewVisibilityBtn"

].forEach(id => {

    document.getElementById(id).addEventListener(

        "click",

        backToAdminReviewDetail

    );

});


// 33. MODAL DIŞINA TIKLAMA

adminReviewDetailModal.addEventListener(

    "click",

    event => {

        if (event.target === adminReviewDetailModal) {

            closeAdminReviewModal();

        }

    }

);


adminReviewVisibilityModal.addEventListener(

    "click",

    event => {

        if (event.target === adminReviewVisibilityModal) {

            backToAdminReviewDetail();

        }

    }

);


// 34. ESC VE TAB KLAVYE KONTROLLERİ

document.addEventListener("keydown", event => {

    if (!activeAdminReviewModal) return;

    if (event.key === "Escape") {

        event.preventDefault();

        if (

            activeAdminReviewModal ===

            adminReviewVisibilityModal

        ) {

            backToAdminReviewDetail();

        } else {

            closeAdminReviewModal();

        }

        return;

    }

    trapAdminFocus(

        event,

        activeAdminReviewModal

    );

});


// 35. MENÜ ENTEGRASYONU

document.addEventListener("click", event => {

    const button = event.target.closest(

        '[data-section="reviews"]'

    );

    if (button) {

        renderAdminReviews();

    }

});


// 36. BAŞLANGIÇ İŞLEMLERİ

resetAdminReviewVisibilityForm();

refreshAdminReviewViews();

// ==========================================
// SMART TESİSAT - YÖNETİCİ PROFİLİ
// ==========================================

(function initAdminProfile() {

    // 1. ÖRNEK PROFİL VERİLERİ

    const profile = {

        id: "ADM001",

        firstName: "Admin",

        lastName: "Yönetici",

        email: "admin@example.com",

        phone: "",

        role: "admin",

        updatedAt: null

    };


    // 2. HTML ELEMANLARI

    const get = id => document.getElementById(id);

    const profileForm = get("adminProfileForm");

    const passwordForm = get("adminPasswordForm");

    const profileMessage = get("adminProfileMessage");

    const passwordMessage = get("adminPasswordMessage");

    const firstName = get("adminProfileFirstName");

    const lastName = get("adminProfileLastName");

    const email = get("adminProfileEmail");

    const phone = get("adminProfilePhone");

    const currentPassword = get("adminCurrentPassword");

    const newPassword = get("adminNewPassword");

    const confirmPassword = get("adminConfirmPassword");


    // HTML kontrolü

    if (!profileForm || !passwordForm) {

        console.warn("Yönetici profil alanları bulunamadı.");

        return;

    }


    // 3. İŞLEM MESAJLARI

    function showMessage(element, message, type) {

        element.textContent = message;

        element.classList.remove("success", "error");

        element.classList.add(type);

    }


    function clearMessage(element) {

        element.textContent = "";

        element.classList.remove("success", "error");

    }


    // 4. PROFİL ADI

    function getFullName() {

        return profile.firstName + " " + profile.lastName;

    }


    // 5. PROFİL BAŞ HARFLERİ

    function getInitials() {

        return (

            profile.firstName.charAt(0) +

            profile.lastName.charAt(0)

        ).toLocaleUpperCase("tr-TR");

    }


    // 6. PROFİL BİLGİLERİNİ GÜNCELLE

    function renderProfile() {

        firstName.value = profile.firstName;

        lastName.value = profile.lastName;

        email.value = profile.email;

        phone.value = profile.phone;


        // Profil kapağı

        setAdminText(

            "adminProfileAvatar",

            getInitials()

        );

        setAdminText(

            "adminProfileDisplayName",

            getFullName()

        );

        setAdminText(

            "adminProfileDisplayEmail",

            profile.email

        );


        // Üst menü profil bilgileri

        setAdminText(

            "adminUserAvatar",

            getInitials()

        );

        setAdminText(

            "adminUserName",

            profile.firstName

        );


        // Genel Bakış karşılama mesajı

        setAdminText(

            "adminWelcomeName",

            profile.firstName

        );


        // Son güncelleme tarihi

        setAdminText(

            "adminProfileUpdatedAt",

            profile.updatedAt

                ? new Date(profile.updatedAt)

                    .toLocaleString("tr-TR")

                : "Henüz güncellenmedi"

        );

    }


    // 7. KİŞİSEL BİLGİLERİ KAYDET

    profileForm.addEventListener("submit", event => {

        event.preventDefault();

        clearMessage(profileMessage);

        const cleanFirstName = firstName.value.trim();

        const cleanLastName = lastName.value.trim();

        const cleanEmail = email.value.trim();

        const cleanPhone = phone.value.trim();


        // Ad ve soyad kontrolü

        if (

            cleanFirstName.length < 2 ||

            cleanLastName.length < 2 ||

            cleanFirstName.length > 50 ||

            cleanLastName.length > 50

        ) {

            showMessage(

                profileMessage,

                "Ad ve soyad 2 ile 50 karakter arasında olmalıdır.",

                "error"

            );

            return;

        }


        // E-posta kontrolü

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (

            !emailRegex.test(cleanEmail) ||

            cleanEmail.length > 254

        ) {

            showMessage(

                profileMessage,

                "Geçerli bir e-posta adresi giriniz.",

                "error"

            );

            return;

        }


        // Telefon kontrolü

        const normalizedPhone = cleanPhone.replace(

            /[\s()-]/g,

            ""

        );

        const phoneRegex = /^(?:\+90|0)?5\d{9}$/;

        if (

            cleanPhone &&

            !phoneRegex.test(normalizedPhone)

        ) {

            showMessage(

                profileMessage,

                "Geçerli bir Türkiye cep telefonu numarası giriniz.",

                "error"

            );

            return;

        }


        // Değişiklik kontrolü

        if (

            profile.firstName === cleanFirstName &&

            profile.lastName === cleanLastName &&

            profile.email === cleanEmail &&

            profile.phone === normalizedPhone

        ) {

            showMessage(

                profileMessage,

                "Profil bilgilerinde değişiklik bulunmuyor.",

                "error"

            );

            return;

        }


        // Demo verileri güncelle

        profile.firstName = cleanFirstName;

        profile.lastName = cleanLastName;

        profile.email = cleanEmail;

        profile.phone = normalizedPhone;

        profile.updatedAt = new Date().toISOString();


        // Arayüzü güncelle

        renderProfile();


        // Son Aktivitelere ekle

        addAdminActivity(

            "Yönetici profili güncellendi",

            "Yönetici kişisel bilgilerini güncelledi.",

            "green"

        );


        // Başarı mesajı

        showMessage(

            profileMessage,

            "Profil bilgileriniz güncellendi (demo).",

            "success"

        );

    });


    // 8. PROFİL DEĞİŞİKLİKLERİNDEN VAZGEÇ

    get("adminResetProfileBtn").addEventListener(

        "click",

        () => {

            renderProfile();

            clearMessage(profileMessage);

        }

    );


    // 9. ŞİFRE GÖSTER / GİZLE

    const passwordToggleButtons =

        document.querySelectorAll(

            "#profile .admin-profile-password-toggle"

        );

    passwordToggleButtons.forEach(button => {

        button.addEventListener("click", () => {

            const input = get(

                button.dataset.passwordTarget

            );

            const icon = button.querySelector("i");

            const isPassword = input.type === "password";

            input.type = isPassword

                ? "text"

                : "password";

            icon.className = isPassword

                ? "fa-regular fa-eye-slash"

                : "fa-regular fa-eye";

            button.setAttribute(

                "aria-label",

                isPassword

                    ? "Şifreyi gizle"

                    : "Şifreyi göster"

            );

            button.setAttribute(

                "aria-pressed",

                String(isPassword)

            );

        });

    });


    // 10. ŞİFRE FORMUNU TEMİZLE

    function resetPasswordForm() {

        passwordForm.reset();

        passwordToggleButtons.forEach(button => {

            const input = get(

                button.dataset.passwordTarget

            );

            input.type = "password";

            button.querySelector("i").className =

                "fa-regular fa-eye";

            button.setAttribute(

                "aria-label",

                "Şifreyi göster"

            );

            button.setAttribute(

                "aria-pressed",

                "false"

            );

        });

    }


    // 11. ŞİFRE DEĞİŞTİRME FORMU

    passwordForm.addEventListener("submit", event => {

        event.preventDefault();

        clearMessage(passwordMessage);


        const current = currentPassword.value;

        const next = newPassword.value;

        const confirmation = confirmPassword.value;


        // Boş alan kontrolü

        if (

            !current.trim() ||

            !next.trim() ||

            !confirmation.trim()

        ) {

            showMessage(

                passwordMessage,

                "Lütfen tüm şifre alanlarını doldurunuz.",

                "error"

            );

            return;

        }


        // Şifre uzunluğu

        if (next.length < 8) {

            showMessage(

                passwordMessage,

                "Yeni şifre en az 8 karakter olmalıdır.",

                "error"

            );

            return;

        }


        // Şifre eşleşme kontrolü

        if (next !== confirmation) {

            showMessage(

                passwordMessage,

                "Yeni şifreler birbiriyle eşleşmiyor.",

                "error"

            );

            return;

        }


        // Eski ve yeni şifre kontrolü

        if (current === next) {

            showMessage(

                passwordMessage,

                "Yeni şifre mevcut şifreden farklı olmalıdır.",

                "error"

            );

            return;

        }


        // DİKKAT:
        // Gerçek şifre doğrulaması yapılmıyor.
        // Şifreler saklanmıyor.
        // Backend entegrasyonunda API kullanılacak.


        resetPasswordForm();


        showMessage(

            passwordMessage,

            "Form kontrolleri başarılı. Gerçek şifre değiştirme işlemi backend bağlantısı gerektirir.",

            "success"

        );

    });


    // 12. MESAJLARI TEMİZLE

    profileForm.addEventListener("input", () => {

        clearMessage(profileMessage);

    });

    passwordForm.addEventListener("input", () => {

        clearMessage(passwordMessage);

    });


    // 13. MENÜ ENTEGRASYONU

    document.addEventListener("click", event => {

        const button = event.target.closest(

            "[data-section]"

        );

        if (!button) return;

        if (button.dataset.section === "profile") {

            renderProfile();

            resetPasswordForm();

            clearMessage(profileMessage);

            clearMessage(passwordMessage);

        } else {

            resetPasswordForm();

            clearMessage(passwordMessage);

        }

    });


    // 14. BAŞLANGIÇ İŞLEMLERİ

    renderProfile();

    resetPasswordForm();

})();