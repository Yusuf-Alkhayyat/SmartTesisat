
// =====================================
// SMART TESİSAT - USTA PANELİ
// =====================================


// =====================================
// 1. MOBİL SIDEBAR İŞLEMLERİ
// =====================================

const sidebar = document.querySelector(".sidebar");

const sidebarToggle = document.querySelector("#sidebarToggle");

const sidebarOverlay = document.querySelector("#sidebarOverlay");

const mobileScreen = window.matchMedia("(max-width: 992px)");


// Mobil Menüyü Açma

function openSidebar() {

    if (!mobileScreen.matches) {

        return;

    }

    sidebar.classList.add("active");

    sidebarOverlay.classList.add("active");

    sidebarToggle.setAttribute("aria-expanded", "true");

    sidebarToggle.setAttribute("aria-label", "Menüyü kapat");

    sidebar.inert = false;

}


// Mobil Menüyü Kapatma

function closeSidebar() {

    sidebar.classList.remove("active");

    sidebarOverlay.classList.remove("active");

    sidebarToggle.setAttribute("aria-expanded", "false");

    sidebarToggle.setAttribute("aria-label", "Menüyü aç");

    sidebar.inert = mobileScreen.matches;

}


// Menü Butonu

sidebarToggle.addEventListener("click", function () {

    if (sidebar.classList.contains("active")) {

        closeSidebar();

    } else {

        openSidebar();

    }

});


// Menü Dışına Tıklama

sidebarOverlay.addEventListener("click", function () {

    closeSidebar();

    sidebarToggle.focus();

});


// Ekran Boyutu Değiştiğinde

mobileScreen.addEventListener("change", function () {

    closeSidebar();

});


// =====================================
// 2. SAYFA GEÇİŞ İŞLEMLERİ
// =====================================

const navItems = document.querySelectorAll(
    ".nav-item[data-section]"
);

const dashboardSections = document.querySelectorAll(
    ".dashboard-section"
);

const sectionButtons = document.querySelectorAll(
    "[data-section]"
);

const pageTitle = document.querySelector("#pageTitle");


// Sayfa Başlıkları

const sectionTitles = {

    overview: "Genel Bakış",

    requests: "Gelen Talepler",

    offers: "Tekliflerim",

    appointments: "Randevularım",

    reviews: "Değerlendirmeler",

    profile: "Profilim"

};


// İlgili Bölümü Gösterme

function showSection(sectionId) {

    const targetSection = document.getElementById(sectionId);


    if (
        !targetSection ||
        !targetSection.classList.contains("dashboard-section")
    ) {

        return;

    }


    // Bütün Bölümleri Gizle

    dashboardSections.forEach(function (section) {

        section.classList.remove("active");

    });


    // Seçilen Bölümü Göster

    targetSection.classList.add("active");


    // Menü Aktiflik Durumunu Güncelle

    navItems.forEach(function (item) {

        const isActive =
            item.dataset.section === sectionId;

        item.classList.toggle("active", isActive);


        if (isActive) {

            item.setAttribute("aria-current", "page");

        } else {

            item.removeAttribute("aria-current");

        }

    });


    // Üst Menü Başlığını Güncelle

    pageTitle.textContent = sectionTitles[sectionId];


    // Mobil Menüyü ve Bildirimleri Kapat

    closeSidebar();

    closeNotifications();


    // Sayfanın Üstüne Git

    window.scrollTo(0, 0);


    // Klavye Odağını Başlığa Taşı

    pageTitle.setAttribute("tabindex", "-1");

    pageTitle.focus();

}


// Menü ve Sayfa Geçiş Butonları

sectionButtons.forEach(function (button) {

    button.addEventListener("click", function (event) {

        event.preventDefault();

        const sectionId = button.dataset.section;

        showSection(sectionId);

    });

});


// =====================================
// 3. BİLDİRİM İŞLEMLERİ
// =====================================

const notificationBtn = document.querySelector(
    "#notificationBtn"
);

const notificationPanel = document.querySelector(
    "#notificationPanel"
);

const notificationCount = document.querySelector(
    ".notification-count"
);

const markReadBtn = document.querySelector(
    "#markReadBtn"
);

const notificationItems = document.querySelectorAll(
    ".notification-item"
);


// Bildirim Penceresini Açma

function openNotifications() {

    notificationPanel.hidden = false;

    notificationBtn.setAttribute("aria-expanded", "true");

}


// Bildirim Penceresini Kapatma

function closeNotifications() {

    notificationPanel.hidden = true;

    notificationBtn.setAttribute("aria-expanded", "false");

}


// Bildirim Butonu

notificationBtn.addEventListener("click", function () {

    if (notificationPanel.hidden) {

        openNotifications();

    } else {

        closeNotifications();

    }

});


// Bildirim Sayısını Güncelleme

function updateNotificationCount() {

    const unreadCount = notificationPanel.querySelectorAll(
        ".notification-item.unread"
    ).length;

    notificationCount.textContent = unreadCount;

    notificationCount.hidden = unreadCount === 0;

}


// Tüm Bildirimleri Okundu Olarak İşaretleme

markReadBtn.addEventListener("click", function () {

    notificationItems.forEach(function (item) {

        item.classList.remove("unread");

    });

    updateNotificationCount();

});


// Bildirim Penceresi Dışına Tıklama

document.addEventListener("click", function (event) {

    const clickedInsidePanel =
        notificationPanel.contains(event.target);

    const clickedNotificationButton =
        notificationBtn.contains(event.target);


    if (!clickedInsidePanel && !clickedNotificationButton) {

        closeNotifications();

    }

});


// =====================================
// 4. ÇIKIŞ ONAY PENCERESİ
// =====================================

const logoutBtn = document.querySelector("#logoutBtn");

const logoutModal = document.querySelector("#logoutModal");

const cancelLogoutBtn = document.querySelector(
    "#cancelLogoutBtn"
);

const confirmLogoutBtn = document.querySelector(
    "#confirmLogoutBtn"
);

let previousLogoutOverflow = "";


// Çıkış Penceresini Açma

function openLogoutModal() {

    closeSidebar();

    closeNotifications();

    previousLogoutOverflow = document.body.style.overflow;

    logoutModal.hidden = false;

    document.body.style.overflow = "hidden";

    cancelLogoutBtn.focus();

}


// Çıkış Penceresini Kapatma

function closeLogoutModal() {

    if (logoutModal.hidden) {

        return;

    }

    logoutModal.hidden = true;

    document.body.style.overflow = previousLogoutOverflow;


    if (mobileScreen.matches) {

        sidebarToggle.focus();

    } else {

        logoutBtn.focus();

    }

}


// Çıkış Yap Butonu

logoutBtn.addEventListener("click", openLogoutModal);


// Vazgeç Butonu

cancelLogoutBtn.addEventListener("click", closeLogoutModal);


// Çıkışı Onaylama

confirmLogoutBtn.addEventListener("click", function () {

    // Gerçek oturum kapatma işlemi backend
    // entegrasyonu sırasında eklenecek.

    window.location.replace("login.html");

});


// Modal Dışına Tıklama

logoutModal.addEventListener("click", function (event) {

    if (event.target === logoutModal) {

        closeLogoutModal();

    }

});


// =====================================
// 5. KLAVYE KONTROLLERİ
// =====================================

document.addEventListener("keydown", function (event) {


    // ESC Tuşu Kontrolü

    if (event.key === "Escape") {

        if (!logoutModal.hidden) {

            closeLogoutModal();

        } else if (!notificationPanel.hidden) {

            closeNotifications();

            notificationBtn.focus();

        } else if (sidebar.classList.contains("active")) {

            closeSidebar();

            sidebarToggle.focus();

        }

    }


    // Modal İçerisinde Tab Kontrolü

    if (event.key === "Tab" && !logoutModal.hidden) {

        const firstButton = cancelLogoutBtn;

        const lastButton = confirmLogoutBtn;


        if (
            event.shiftKey &&
            document.activeElement === firstButton
        ) {

            event.preventDefault();

            lastButton.focus();

        } else if (
            !event.shiftKey &&
            document.activeElement === lastButton
        ) {

            event.preventDefault();

            firstButton.focus();

        }

    }

});


// =====================================
// 6. SON GELEN TALEPLER - İNCELE BUTONU
// =====================================

const recentRequestButtons = document.querySelectorAll(
    "#overview .detail-btn"
);

let selectedIncomingRequestId = null;



recentRequestButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        selectedIncomingRequestId = button.dataset.requestId;

        showSection("requests");

        incomingSearch.value = "";

        setIncomingFilter("all");

        filterIncomingRequests();

        openIncomingDetail(selectedIncomingRequestId);

    });

});



// =====================================
// 7. BAŞLANGIÇ İŞLEMLERİ
// =====================================

closeSidebar();

closeNotifications();

updateNotificationCount();

showSection("overview");


// =====================================
// GELEN TALEPLER - JAVASCRIPT
// =====================================


// 1. HTML Elemanlarının Seçilmesi

const incomingRequestList = document.querySelector(
    "#incomingRequestList"
);

const incomingSearch = document.querySelector("#incomingSearch");

const incomingSort = document.querySelector("#incomingSort");

const incomingFilterButtons = document.querySelectorAll(
    ".incoming-filter-btn"
);

const incomingResultCount = document.querySelector(
    "#incomingResultCount"
);

const emptyIncomingRequests = document.querySelector(
    "#emptyIncomingRequests"
);

const resetIncomingFilterBtn = document.querySelector(
    "#resetIncomingFilterBtn"
);

let currentIncomingFilter = "all";


// Gönderilen Örnek Tekliflerin Saklanması


const technicianOffers = [

    {
        id: "TF001",
        requestId: "TL003",
        service: "Tıkanıklık Açma",
        customer: "Mustafa Çelik",
        amount: 600,
        duration: "1 saat",
        description: "Banyo giderindeki tıkanıklığı giderebilirim.",
        status: "pending",
        date: "2026-11-28T10:00:00"
    },

    {
        id: "TF002",
        requestId: "TL004",
        service: "Banyo Tesisatı",
        customer: "Ali Yıldız",
        amount: 950,
        duration: "2-4 saat",
        description: "Banyo tesisatını kontrol ederek gerekli bağlantıları yenileyebilirim.",
        status: "accepted",
        date: "2026-11-27T14:00:00"
    },

    {
        id: "TF003",
        requestId: "TL005",
        service: "Mutfak Tesisatı",
        customer: "Örnek Müşteri",
        amount: 1250,
        duration: "Yarım gün",
        description: "Mutfak tesisatının yenilenmesi için malzeme ve işçilik dahil teklifimdir.",
        status: "rejected",
        date: "2026-11-25T11:00:00"
    },

    {
        id: "TF004",
        requestId: "TL006",
        service: "Su Kaçağı Tamiri",
        customer: "Örnek Müşteri",
        amount: 850,
        duration: "1-2 saat",
        description: "Su kaçağını tespit ederek gerekli tamir işlemlerini gerçekleştirebilirim.",
        status: "withdrawn",
        date: "2026-11-24T09:00:00"
    }

];



// =====================================
// 2. İSTATİSTİKLERİ GÜNCELLEME
// =====================================

const totalIncomingCount = document.querySelector(
    "#totalIncomingCount"
);

const newIncomingCount = document.querySelector(
    "#newIncomingCount"
);

const offeredIncomingCount = document.querySelector(
    "#offeredIncomingCount"
);


function updateIncomingStats() {

    const cards = Array.from(
        incomingRequestList.querySelectorAll(
            ".incoming-request-card"
        )
    );

    totalIncomingCount.textContent = cards.length;

    newIncomingCount.textContent = cards.filter(function (card) {

        return card.dataset.status === "new";

    }).length;


    offeredIncomingCount.textContent = cards.filter(function (card) {

        return card.dataset.status === "offered";

    }).length;


    // Genel Bakış Sayaçlarını Güncelle

    document.querySelector("#incomingRequestCount").textContent =
        cards.length;

    document.querySelector("#waitingOfferCount").textContent =
        technicianOffers.filter(function (offer) {

            return offer.status === "pending";

        }).length;

}


// =====================================
// 3. ARAMA VE FİLTRELEME
// =====================================

function filterIncomingRequests() {

    const searchText = incomingSearch.value
        .trim()
        .toLocaleLowerCase("tr-TR");


    const cards = Array.from(
        incomingRequestList.querySelectorAll(
            ".incoming-request-card"
        )
    );

    let visibleCount = 0;


    cards.forEach(function (card) {

        const serviceName = card.querySelector(
            ".incoming-card-info h3"
        ).textContent.toLocaleLowerCase("tr-TR");

        const category = card.querySelector(
            ".incoming-card-info p"
        ).textContent.toLocaleLowerCase("tr-TR");

        const customer = card.querySelector(
            ".incoming-customer"
        ).textContent.toLocaleLowerCase("tr-TR");

        const requestId = card.dataset.requestId
            .toLocaleLowerCase("tr-TR");

        const location = card.dataset.location
            .toLocaleLowerCase("tr-TR");


        const matchesSearch =

            serviceName.includes(searchText) ||

            category.includes(searchText) ||

            customer.includes(searchText) ||

            requestId.includes(searchText) ||

            ("#" + requestId).includes(searchText) ||

            location.includes(searchText);


        const matchesFilter =

            currentIncomingFilter === "all" ||

            card.dataset.status === currentIncomingFilter;


        const isVisible = matchesSearch && matchesFilter;

        card.hidden = !isVisible;


        if (isVisible) {

            visibleCount++;

        }

    });


    // Tarihe Göre Sıralama

    cards.sort(function (a, b) {

        const dateA = new Date(a.dataset.date);

        const dateB = new Date(b.dataset.date);


        if (incomingSort.value === "oldest") {

            return dateA - dateB;

        }

        return dateB - dateA;

    });


    cards.forEach(function (card) {

        incomingRequestList.appendChild(card);

    });

    incomingRequestList.appendChild(emptyIncomingRequests);


    incomingResultCount.textContent =
        visibleCount + " talep bulundu";

    emptyIncomingRequests.hidden = visibleCount !== 0;

}


// Arama İşlemi

incomingSearch.addEventListener(
    "input",
    filterIncomingRequests
);


// =====================================
// 4. DURUM FİLTRELERİ
// =====================================

function setIncomingFilter(filter) {

    currentIncomingFilter = filter;


    incomingFilterButtons.forEach(function (button) {

        const isActive =
            button.dataset.incomingFilter === filter;

        button.classList.toggle("active", isActive);

        button.setAttribute("aria-pressed", isActive);

    });

}


incomingFilterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        setIncomingFilter(
            button.dataset.incomingFilter
        );

        filterIncomingRequests();

    });

});


// Sıralama İşlemi

incomingSort.addEventListener(
    "change",
    filterIncomingRequests
);


// Filtreleri Temizleme

resetIncomingFilterBtn.addEventListener("click", function () {

    incomingSearch.value = "";

    incomingSort.value = "newest";

    setIncomingFilter("all");

    filterIncomingRequests();

});


// =====================================
// 5. TALEP BİLGİLERİNİ ALMA
// =====================================

function findIncomingRequest(requestId) {

    const cards = Array.from(
        incomingRequestList.querySelectorAll(
            ".incoming-request-card"
        )
    );

    return cards.find(function (card) {

        return card.dataset.requestId === requestId;

    });

}


function getIncomingRequestData(card) {

    return {

        id: card.dataset.requestId,

        status: card.dataset.status,

        service: card.querySelector(
            ".incoming-card-info h3"
        ).textContent.trim(),

        category: card.querySelector(
            ".incoming-card-info p"
        ).textContent.trim(),

        customer: card.querySelector(
            ".incoming-customer"
        ).textContent.trim(),

        date: new Date(
            card.dataset.date
        ).toLocaleDateString("tr-TR"),

        statusText: card.querySelector(
            ".status-badge"
        ).textContent.trim(),

        description: card.querySelector(
            ".incoming-card-description p"
        ).textContent.trim(),

        location: card.dataset.location,

        photo: card.dataset.photo || ""

    };

}


// =====================================
// 6. TALEP DETAY PENCERESİ
// =====================================

const incomingDetailModal = document.querySelector(
    "#incomingDetailModal"
);

const closeIncomingDetailBtn = document.querySelector(
    "#closeIncomingDetailBtn"
);

const incomingDetailId = document.querySelector(
    "#incomingDetailId"
);

const incomingDetailTitle = document.querySelector(
    "#incomingDetailTitle"
);

const incomingDetailCustomer = document.querySelector(
    "#incomingDetailCustomer"
);

const incomingDetailCategory = document.querySelector(
    "#incomingDetailCategory"
);

const incomingDetailDate = document.querySelector(
    "#incomingDetailDate"
);

const incomingDetailStatus = document.querySelector(
    "#incomingDetailStatus"
);

const incomingDetailDescription = document.querySelector(
    "#incomingDetailDescription"
);

const incomingDetailLocation = document.querySelector(
    "#incomingDetailLocation"
);

const incomingDetailPhotoArea = document.querySelector(
    "#incomingDetailPhotoArea"
);

const incomingDetailPhoto = document.querySelector(
    "#incomingDetailPhoto"
);

const incomingDetailClose = document.querySelector(
    "#incomingDetailClose"
);

const incomingDetailOffer = document.querySelector(
    "#incomingDetailOffer"
);


let selectedDetailRequestId = null;

let previousIncomingDetailFocus = null;

let previousIncomingDetailOverflow = "";


// Talep Detaylarını Açma

function openIncomingDetail(requestId) {

    const card = findIncomingRequest(requestId);

    if (!card) {

        return;

    }

    selectedDetailRequestId = requestId;

    const data = getIncomingRequestData(card);


    incomingDetailId.textContent = "#" + data.id;

    incomingDetailTitle.textContent = data.service;

    incomingDetailCustomer.textContent = data.customer;

    incomingDetailCategory.textContent = data.category;

    incomingDetailDate.textContent = data.date;

    incomingDetailStatus.textContent = data.statusText;

    incomingDetailDescription.textContent = data.description;

    incomingDetailLocation.textContent = data.location;


    // Fotoğraf Kontrolü

    if (data.photo) {

        incomingDetailPhoto.src = data.photo;

        incomingDetailPhotoArea.hidden = false;

    } else {

        incomingDetailPhoto.removeAttribute("src");

        incomingDetailPhotoArea.hidden = true;

    }


    // Teklif Durumu Kontrolü

    incomingDetailOffer.disabled =
        data.status !== "new";


    if (data.status === "offered") {

        incomingDetailOffer.innerHTML = `
            <i class="fa-solid fa-circle-check"></i>
            Teklif Gönderildi
        `;

    } else {

        incomingDetailOffer.innerHTML = `
            <i class="fa-solid fa-paper-plane"></i>
            Teklif Ver
        `;

    }


    previousIncomingDetailFocus = document.activeElement;

    previousIncomingDetailOverflow =
        document.body.style.overflow;

    incomingDetailModal.hidden = false;

    document.body.style.overflow = "hidden";

    closeIncomingDetailBtn.focus();

}


// Talep Detaylarını Kapatma

function closeIncomingDetail(restoreFocus = true) {

    if (incomingDetailModal.hidden) {

        return;

    }

    incomingDetailModal.hidden = true;

    document.body.style.overflow =
        previousIncomingDetailOverflow;

    selectedDetailRequestId = null;


    if (restoreFocus && previousIncomingDetailFocus) {

        previousIncomingDetailFocus.focus();

    }

}


closeIncomingDetailBtn.addEventListener("click", function () {

    closeIncomingDetail();

});


incomingDetailClose.addEventListener("click", function () {

    closeIncomingDetail();

});


incomingDetailModal.addEventListener("click", function (event) {

    if (event.target === incomingDetailModal) {

        closeIncomingDetail();

    }

});


// =====================================
// 7. TEKLİF VERME PENCERESİ
// =====================================

const sendOfferModal = document.querySelector(
    "#sendOfferModal"
);

const closeSendOfferBtn = document.querySelector(
    "#closeSendOfferBtn"
);

const cancelSendOfferBtn = document.querySelector(
    "#cancelSendOfferBtn"
);

const sendOfferForm = document.querySelector(
    "#sendOfferForm"
);

const offerTargetRequestId = document.querySelector(
    "#offerTargetRequestId"
);

const offerTargetService = document.querySelector(
    "#offerTargetService"
);

const offerTargetCustomer = document.querySelector(
    "#offerTargetCustomer"
);

const offerAmount = document.querySelector("#offerAmount");

const offerDuration = document.querySelector("#offerDuration");

const offerDescription = document.querySelector(
    "#offerDescription"
);

const offerDescriptionCount = document.querySelector(
    "#offerDescriptionCount"
);

const sendOfferMessage = document.querySelector(
    "#sendOfferMessage"
);


let selectedOfferRequestId = null;

let previousSendOfferFocus = null;

let previousSendOfferOverflow = "";


// Teklif Verme Penceresini Açma

function openSendOffer(requestId) {

    const card = findIncomingRequest(requestId);


    if (!card || card.dataset.status !== "new") {

        return;

    }


    selectedOfferRequestId = requestId;

    const data = getIncomingRequestData(card);


    sendOfferForm.reset();

    offerDescriptionCount.textContent = "0 / 500";

    sendOfferMessage.textContent = "";

    sendOfferMessage.className = "";


    offerTargetRequestId.textContent = "#" + data.id;

    offerTargetService.textContent = data.service;

    offerTargetCustomer.textContent = data.customer;


    previousSendOfferFocus = document.activeElement;

    previousSendOfferOverflow =
        document.body.style.overflow;

    sendOfferModal.hidden = false;

    document.body.style.overflow = "hidden";

    offerAmount.focus();

}


// Teklif Verme Penceresini Kapatma

function closeSendOffer(restoreFocus = true) {

    if (sendOfferModal.hidden) {

        return;

    }

    sendOfferModal.hidden = true;

    document.body.style.overflow =
        previousSendOfferOverflow;

    selectedOfferRequestId = null;


    if (restoreFocus && previousSendOfferFocus) {

        previousSendOfferFocus.focus();

    }

}


closeSendOfferBtn.addEventListener("click", function () {

    closeSendOffer();

});


cancelSendOfferBtn.addEventListener("click", function () {

    closeSendOffer();

});


sendOfferModal.addEventListener("click", function (event) {

    if (event.target === sendOfferModal) {

        closeSendOffer();

    }

});


// =====================================
// 8. TEKLİF AÇIKLAMASI KARAKTER SAYACI
// =====================================

offerDescription.addEventListener("input", function () {

    offerDescriptionCount.textContent =
        offerDescription.value.length + " / 500";

});


// =====================================
// 9. FORM HATA MESAJLARI
// =====================================

function showSendOfferError(message) {

    sendOfferMessage.className = "error";

    sendOfferMessage.textContent = message;

}


sendOfferForm.addEventListener("input", function () {

    sendOfferMessage.textContent = "";

    sendOfferMessage.className = "";

});


// =====================================
// 10. TALEP DURUMUNU GÜNCELLEME
// =====================================

function updateIncomingRequestStatus(card) {

    card.dataset.status = "offered";

    const statusBadge = card.querySelector(".status-badge");

    statusBadge.classList.remove("new");

    statusBadge.classList.add("offered");

    statusBadge.textContent = "Teklif Verildi";


    // Teklif Ver Butonunu Güncelle

    const offerButton = card.querySelector(".send-offer-btn");

    offerButton.disabled = true;

    offerButton.innerHTML = `
        <i class="fa-solid fa-circle-check"></i>
        Teklif Gönderildi
    `;


    // Genel Bakış Tablosundaki Durumu Güncelle

    const overviewButtons = document.querySelectorAll(
        "#overview .detail-btn"
    );


    overviewButtons.forEach(function (button) {

        if (button.dataset.requestId === card.dataset.requestId) {

            const row = button.closest("tr");

            const badge = row.querySelector(".status-badge");

            badge.classList.remove("new");

            badge.classList.add("offered");

            badge.textContent = "Teklif Verildi";

        }

    });

}


// =====================================
// 11. TEKLİF GÖNDERME
// =====================================

sendOfferForm.addEventListener("submit", function (event) {

    event.preventDefault();


    const requestId = selectedOfferRequestId;

    const card = findIncomingRequest(requestId);

    const amount = Number(offerAmount.value);

    const duration = offerDuration.value;

    const description = offerDescription.value.trim();


    // Talep Kontrolü

    if (!card || card.dataset.status !== "new") {

        showSendOfferError(
            "Bu talebe şu anda teklif verilemez."
        );

        return;

    }


    // Teklif Tutarı Kontrolü

    if (
        !Number.isFinite(amount) ||
        amount < 1 ||
        amount > 1000000 ||
        !offerAmount.checkValidity()
    ) {

        showSendOfferError(
            "Lütfen geçerli bir teklif tutarı giriniz."
        );

        return;

    }


    // Hizmet Süresi Kontrolü

    if (!duration || !offerDuration.checkValidity()) {

        showSendOfferError(
            "Lütfen tahmini hizmet süresini seçiniz."
        );

        return;

    }


    // Açıklama Kontrolü

    if (
        description.length < 10 ||
        description.length > 500
    ) {

        showSendOfferError(
            "Teklif açıklaması 10 ile 500 karakter arasında olmalıdır."
        );

        return;

    }


    // Tekrar Teklif Kontrolü

    const alreadyOffered = technicianOffers.some(
        function (offer) {

            return offer.requestId === requestId;

        }
    );


    if (alreadyOffered) {

        showSendOfferError(
            "Bu talebe daha önce teklif gönderdiniz."
        );

        return;

    }


    // Yeni Teklif Nesnesini Oluştur

    const data = getIncomingRequestData(card);

    const newOffer = {

        id: "TF" + String(
            technicianOffers.length + 1
        ).padStart(3, "0"),

        requestId: requestId,

        service: data.service,

        customer: data.customer,

        amount: amount,

        duration: duration,

        description: description,

        status: "pending",

        date: new Date().toISOString()

    };


    // Teklifi Diziye Ekle

    technicianOffers.push(newOffer);
    myOfferSearch.value = "";

    myOfferSort.value = "newest";

    setMyOfferFilter("all");

    renderMyOffers();


    // Talep Durumunu Güncelle

    updateIncomingRequestStatus(card);


    // İstatistikleri Güncelle

    updateIncomingStats();


    // Modalı Kapat

    closeSendOffer(false);


    // Formu Temizle

    sendOfferForm.reset();


    // Kartları Güncelle

    filterIncomingRequests();

    incomingSearch.focus();


    alert(
        "Örnek teklifiniz başarıyla oluşturuldu. " +
        "Henüz gerçek müşteriye gönderilmedi."
    );


    // Tekliflerim bölümünü oluşturduğumuzda
    // technicianOffers dizisini kullanacağız.

});


// =====================================
// 12. TALEP KARTLARINDAKİ BUTONLAR
// =====================================

incomingRequestList.addEventListener("click", function (event) {

    const detailButton = event.target.closest(
        ".incoming-detail-btn"
    );

    const offerButton = event.target.closest(
        ".send-offer-btn"
    );


    if (detailButton) {

        openIncomingDetail(
            detailButton.dataset.requestId
        );

    } else if (offerButton && !offerButton.disabled) {

        openSendOffer(
            offerButton.dataset.requestId
        );

    }

});


// Detay Penceresinden Teklif Verme

incomingDetailOffer.addEventListener("click", function () {

    const requestId = selectedDetailRequestId;

    if (!requestId || incomingDetailOffer.disabled) {

        return;

    }

    closeIncomingDetail();

    openSendOffer(requestId);

});


// =====================================
// 13. MODAL KLAVYE KONTROLLERİ
// =====================================

function trapIncomingModalFocus(event, modal) {

    const focusableElements = Array.from(

        modal.querySelectorAll(

            "button:not([disabled]), " +

            "input:not([disabled]), " +

            "select:not([disabled]), " +

            "textarea:not([disabled])"

        )

    ).filter(function (element) {

        return !element.hidden &&
               element.getClientRects().length > 0;

    });


    if (focusableElements.length === 0) {

        return;

    }


    const firstElement = focusableElements[0];

    const lastElement =
        focusableElements[focusableElements.length - 1];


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


document.addEventListener("keydown", function (event) {

    let activeModal = null;


    if (!sendOfferModal.hidden) {

        activeModal = sendOfferModal;

    } else if (!incomingDetailModal.hidden) {

        activeModal = incomingDetailModal;

    }


    if (!activeModal) {

        return;

    }


    // ESC Tuşu

    if (event.key === "Escape") {

        if (activeModal === sendOfferModal) {

            closeSendOffer();

        } else {

            closeIncomingDetail();

        }

    }


    // Tab Tuşu

    if (event.key === "Tab") {

        trapIncomingModalFocus(event, activeModal);

    }

});


// =====================================
// 14. BAŞLANGIÇ İŞLEMLERİ
// =====================================

setIncomingFilter("all");

updateIncomingStats();

filterIncomingRequests();


// =====================================
// TEKLİFLERİM - JAVASCRIPT
// =====================================


// 1. HTML Elemanlarının Seçilmesi

const myOfferList = document.querySelector("#myOfferList");

const myOfferSearch = document.querySelector("#myOfferSearch");

const myOfferSort = document.querySelector("#myOfferSort");

const myOfferFilterButtons = document.querySelectorAll(
    ".my-offer-filter-btn"
);

const myOfferResultCount = document.querySelector(
    "#myOfferResultCount"
);

const emptyMyOffers = document.querySelector("#emptyMyOffers");

const emptyMyOffersText = document.querySelector(
    "#emptyMyOffersText"
);

const resetMyOfferFilterBtn = document.querySelector(
    "#resetMyOfferFilterBtn"
);

const myOfferMessage = document.querySelector("#myOfferMessage");


let currentMyOfferFilter = "all";


// =====================================
// 2. TEKLİF DURUMLARI
// =====================================

const myOfferStatusLabels = {

    pending: "Bekliyor",

    accepted: "Kabul Edildi",

    rejected: "Reddedildi",

    withdrawn: "Geri Çekildi"

};


const myOfferStatusNotices = {

    pending: "Teklifiniz müşterinin değerlendirmesini bekliyor.",

    accepted: "Teklifiniz müşteri tarafından kabul edildi.",

    rejected: "Teklifiniz müşteri tarafından reddedildi.",

    withdrawn: "Bu teklif geri çekildiği için müşteri tarafından kabul edilemez."

};


// =====================================
// 3. FİYAT VE TARİH BİÇİMLENDİRME
// =====================================

function formatMyOfferPrice(amount) {

    return new Intl.NumberFormat("tr-TR", {

        minimumFractionDigits: 0,

        maximumFractionDigits: 2

    }).format(amount) + " ₺";

}


function formatMyOfferDate(date) {

    return new Date(date).toLocaleDateString("tr-TR");

}


// =====================================
// 4. İSTATİSTİKLERİ GÜNCELLEME
// =====================================

const myTotalOfferCount = document.querySelector(
    "#myTotalOfferCount"
);

const myPendingOfferCount = document.querySelector(
    "#myPendingOfferCount"
);

const myAcceptedOfferCount = document.querySelector(
    "#myAcceptedOfferCount"
);

const myRejectedOfferCount = document.querySelector(
    "#myRejectedOfferCount"
);


function updateMyOfferStats() {

    myTotalOfferCount.textContent = technicianOffers.length;


    myPendingOfferCount.textContent = technicianOffers.filter(
        function (offer) {

            return offer.status === "pending";

        }
    ).length;


    myAcceptedOfferCount.textContent = technicianOffers.filter(
        function (offer) {

            return offer.status === "accepted";

        }
    ).length;


    myRejectedOfferCount.textContent = technicianOffers.filter(
        function (offer) {

            return offer.status === "rejected";

        }
    ).length;


    // Genel Bakış Bekleyen Teklif Sayısı

    document.querySelector("#waitingOfferCount").textContent =
        myPendingOfferCount.textContent;

}


// =====================================
// 5. DİNAMİK TEKLİF KARTI OLUŞTURMA
// =====================================

function createMyOfferCard(offer) {

    const card = document.createElement("article");

    card.className = "my-offer-card";

    card.dataset.offerId = offer.id;

    card.dataset.status = offer.status;


    // Kartın HTML Yapısı

    card.innerHTML = `

        <div class="my-offer-card-top">

            <span class="my-offer-id">

                <i class="fa-solid fa-file-invoice"></i>

                <span class="offer-number"></span>

            </span>

            <span class="my-offer-status"></span>

        </div>


        <div class="my-offer-card-header">

            <div class="my-offer-card-icon">

                <i class="fa-solid fa-wrench"></i>

            </div>


            <div class="my-offer-card-info">

                <h3 class="offer-service-name"></h3>

                <span class="my-offer-request-id"></span>

                <p>

                    <i class="fa-solid fa-user"></i>

                    <span class="offer-customer-name"></span>

                </p>

            </div>


            <div class="my-offer-price">

                <small>Teklif Tutarı</small>

                <h3></h3>

            </div>

        </div>


        <div class="my-offer-meta">

            <span>

                <i class="fa-solid fa-clock"></i>

                <span class="offer-duration-text"></span>

            </span>

            <span>

                <i class="fa-solid fa-calendar-days"></i>

                <span class="offer-date-text"></span>

            </span>

        </div>


        <div class="my-offer-description">

            <h4>Teklif Açıklaması</h4>

            <p></p>

        </div>


        <div class="my-offer-card-actions">

            <button type="button"
                    class="withdraw-my-offer-btn">

                <i class="fa-solid fa-rotate-left"></i>

                Teklifi Geri Çek

            </button>


            <button type="button"
                    class="my-offer-detail-btn">

                <i class="fa-solid fa-eye"></i>

                Detayları Gör

            </button>

        </div>

    `;


    // Teklif Bilgilerini Karta Yerleştirme

    card.querySelector(".offer-number").textContent =
        "#" + offer.id;


    const statusBadge = card.querySelector(".my-offer-status");

    statusBadge.classList.add(offer.status);

    statusBadge.textContent =
        myOfferStatusLabels[offer.status] || "Bilinmiyor";


    card.querySelector(".offer-service-name").textContent =
        offer.service;


    card.querySelector(".my-offer-request-id").textContent =
        "Talep No: #" + offer.requestId;


    card.querySelector(".offer-customer-name").textContent =
        offer.customer;


    card.querySelector(".my-offer-price h3").textContent =
        formatMyOfferPrice(offer.amount);


    card.querySelector(".offer-duration-text").textContent =
        offer.duration;


    card.querySelector(".offer-date-text").textContent =
        formatMyOfferDate(offer.date);


    card.querySelector(".my-offer-description p").textContent =
        offer.description;


    // Butonlara Teklif Numarasını Ekleme

    const detailButton = card.querySelector(
        ".my-offer-detail-btn"
    );

    const withdrawButton = card.querySelector(
        ".withdraw-my-offer-btn"
    );


    detailButton.dataset.offerId = offer.id;

    withdrawButton.dataset.offerId = offer.id;


    // Sadece Bekleyen Teklifler Geri Çekilebilir

    withdrawButton.hidden = offer.status !== "pending";


    return card;

}


// =====================================
// 6. TEKLİFLERİ LİSTELEME
// =====================================

function renderMyOffers() {

    const searchText = myOfferSearch.value
        .trim()
        .toLocaleLowerCase("tr-TR");


    // Arama ve Durum Filtreleme

    const filteredOffers = technicianOffers.filter(
        function (offer) {

            const searchableText = [

                offer.id,

                "#" + offer.id,

                offer.requestId,

                "#" + offer.requestId,

                offer.service,

                offer.customer

            ].join(" ").toLocaleLowerCase("tr-TR");


            const matchesSearch =
                searchableText.includes(searchText);


            const matchesFilter =

                currentMyOfferFilter === "all" ||

                offer.status === currentMyOfferFilter;


            return matchesSearch && matchesFilter;

        }
    );


    // Sıralama

    filteredOffers.sort(function (a, b) {

        switch (myOfferSort.value) {

            case "oldest":

                return new Date(a.date) - new Date(b.date);


            case "price-low":

                return a.amount - b.amount;


            case "price-high":

                return b.amount - a.amount;


            default:

                return new Date(b.date) - new Date(a.date);

        }

    });


    // Önceki Kartları Temizle

    myOfferList.replaceChildren();


    // Yeni Kartları Oluştur

    filteredOffers.forEach(function (offer) {

        const card = createMyOfferCard(offer);

        myOfferList.appendChild(card);

    });


    // Sonuç Sayısını Güncelle

    myOfferResultCount.textContent =
        filteredOffers.length + " teklif bulundu";


    // Boş Sonuç Alanı

    emptyMyOffers.hidden = filteredOffers.length !== 0;


    if (technicianOffers.length === 0) {

        emptyMyOffersText.textContent =
            "Henüz herhangi bir teklif göndermediniz.";

        resetMyOfferFilterBtn.hidden = true;

    } else {

        emptyMyOffersText.textContent =
            "Arama kriterlerinize uygun teklif bulunamadı.";

        resetMyOfferFilterBtn.hidden = false;

    }


    updateMyOfferStats();

}


// =====================================
// 7. ARAMA VE FİLTRELEME İŞLEMLERİ
// =====================================

myOfferSearch.addEventListener("input", renderMyOffers);

myOfferSort.addEventListener("change", renderMyOffers);


function setMyOfferFilter(filter) {

    currentMyOfferFilter = filter;


    myOfferFilterButtons.forEach(function (button) {

        const isActive =
            button.dataset.myOfferFilter === filter;

        button.classList.toggle("active", isActive);

        button.setAttribute("aria-pressed", isActive);

    });

}


myOfferFilterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        setMyOfferFilter(button.dataset.myOfferFilter);

        renderMyOffers();

    });

});


// Filtreleri Temizleme

resetMyOfferFilterBtn.addEventListener("click", function () {

    myOfferSearch.value = "";

    myOfferSort.value = "newest";

    setMyOfferFilter("all");

    renderMyOffers();

});


// =====================================
// 8. TEKLİF BULMA
// =====================================

function findMyOffer(offerId) {

    return technicianOffers.find(function (offer) {

        return offer.id === offerId;

    });

}


// =====================================
// 9. TEKLİF DETAY PENCERESİ
// =====================================

const myOfferDetailModal = document.querySelector(
    "#myOfferDetailModal"
);

const closeMyOfferDetailBtn = document.querySelector(
    "#closeMyOfferDetailBtn"
);

const myOfferDetailClose = document.querySelector(
    "#myOfferDetailClose"
);

const myOfferDetailWithdraw = document.querySelector(
    "#myOfferDetailWithdraw"
);


let selectedMyOfferId = null;

let previousMyOfferFocus = null;

let previousMyOfferOverflow = "";


// Teklif Detaylarını Açma

function openMyOfferDetail(offerId) {

    const offer = findMyOffer(offerId);

    if (!offer) {

        return;

    }


    selectedMyOfferId = offerId;


    document.querySelector("#myOfferDetailId").textContent =
        "#" + offer.id;


    document.querySelector("#myOfferDetailTitle").textContent =
        offer.service;


    document.querySelector("#myOfferDetailRequestId").textContent =
        "#" + offer.requestId;


    document.querySelector("#myOfferDetailCustomer").textContent =
        offer.customer;


    document.querySelector("#myOfferDetailAmount").textContent =
        formatMyOfferPrice(offer.amount);


    document.querySelector("#myOfferDetailDuration").textContent =
        offer.duration;


    document.querySelector("#myOfferDetailDate").textContent =
        formatMyOfferDate(offer.date);


    document.querySelector("#myOfferDetailStatus").textContent =
        myOfferStatusLabels[offer.status];


    document.querySelector("#myOfferDetailDescription").textContent =
        offer.description;


    document.querySelector("#myOfferDetailNotice").textContent =
        myOfferStatusNotices[offer.status];


    myOfferDetailWithdraw.hidden =
        offer.status !== "pending";


    previousMyOfferFocus = document.activeElement;

    previousMyOfferOverflow = document.body.style.overflow;


    myOfferDetailModal.hidden = false;

    document.body.style.overflow = "hidden";

    closeMyOfferDetailBtn.focus();

}


// Teklif Detaylarını Kapatma

function closeMyOfferDetail(restoreFocus = true) {

    if (myOfferDetailModal.hidden) {

        return;

    }


    myOfferDetailModal.hidden = true;

    document.body.style.overflow = previousMyOfferOverflow;

    selectedMyOfferId = null;


    if (restoreFocus && previousMyOfferFocus) {

        previousMyOfferFocus.focus();

    }

}


closeMyOfferDetailBtn.addEventListener("click", function () {

    closeMyOfferDetail();

});


myOfferDetailClose.addEventListener("click", function () {

    closeMyOfferDetail();

});


myOfferDetailModal.addEventListener("click", function (event) {

    if (event.target === myOfferDetailModal) {

        closeMyOfferDetail();

    }

});


// =====================================
// 10. TEKLİF GERİ ÇEKME PENCERESİ
// =====================================

const withdrawOfferModal = document.querySelector(
    "#withdrawOfferModal"
);

const cancelWithdrawOfferBtn = document.querySelector(
    "#cancelWithdrawOfferBtn"
);

const confirmWithdrawOfferBtn = document.querySelector(
    "#confirmWithdrawOfferBtn"
);


let selectedWithdrawOfferId = null;

let previousWithdrawFocus = null;

let previousWithdrawOverflow = "";


// Geri Çekme Penceresini Açma

function openWithdrawOffer(offerId) {

    const offer = findMyOffer(offerId);


    if (!offer || offer.status !== "pending") {

        return;

    }


    selectedWithdrawOfferId = offerId;


    document.querySelector("#withdrawOfferId").textContent =
        "#" + offer.id;


    document.querySelector("#withdrawOfferService").textContent =
        offer.service;


    document.querySelector("#withdrawOfferAmount").textContent =
        formatMyOfferPrice(offer.amount);


    previousWithdrawFocus = document.activeElement;

    previousWithdrawOverflow = document.body.style.overflow;


    withdrawOfferModal.hidden = false;

    document.body.style.overflow = "hidden";

    cancelWithdrawOfferBtn.focus();

}


// Geri Çekme Penceresini Kapatma

function closeWithdrawOffer(restoreFocus = true) {

    if (withdrawOfferModal.hidden) {

        return;

    }


    withdrawOfferModal.hidden = true;

    document.body.style.overflow =
        previousWithdrawOverflow;

    selectedWithdrawOfferId = null;


    if (restoreFocus && previousWithdrawFocus) {

        previousWithdrawFocus.focus();

    }

}


cancelWithdrawOfferBtn.addEventListener("click", function () {

    closeWithdrawOffer();

});


withdrawOfferModal.addEventListener("click", function (event) {

    if (event.target === withdrawOfferModal) {

        closeWithdrawOffer();

    }

});


// =====================================
// 11. İŞLEM MESAJLARI
// =====================================

function showMyOfferMessage(message, type) {

    myOfferMessage.classList.remove("success", "error");

    myOfferMessage.classList.add(type);

    myOfferMessage.textContent = message;

}


// =====================================
// 12. TEKLİFİ GERİ ÇEKME
// =====================================

function withdrawMyOffer(offerId) {

    const offer = findMyOffer(offerId);


    if (!offer || offer.status !== "pending") {

        return false;

    }


    // Teklif Durumunu Değiştir

    offer.status = "withdrawn";


    // Geri Çekilme Tarihi

    offer.withdrawnDate = new Date().toISOString();


    // Gelen Talepler Bölümünü Güncelle

    const requestCard = findIncomingRequest(offer.requestId);


    if (requestCard) {

        requestCard.dataset.status = "offered";


        const offerButton = requestCard.querySelector(
            ".send-offer-btn"
        );


        offerButton.disabled = true;

        offerButton.innerHTML = `

            <i class="fa-solid fa-circle-check"></i>

            Teklif Geri Çekildi

        `;

    }


    // İstatistikleri Güncelle

    updateIncomingStats();

    filterIncomingRequests();


    return true;

}


// Geri Çekme İşlemini Onaylama

confirmWithdrawOfferBtn.addEventListener("click", function () {

    const offerId = selectedWithdrawOfferId;


    if (!withdrawMyOffer(offerId)) {

        closeWithdrawOffer(false);

        showMyOfferMessage(

            "Bu teklif geri çekilemez.",

            "error"

        );

        myOfferSearch.focus();

        return;

    }


    closeWithdrawOffer(false);

    renderMyOffers();


    showMyOfferMessage(

        "#" + offerId +
        " numaralı örnek teklif başarıyla geri çekildi.",

        "success"

    );


    myOfferSearch.focus();

});


// =====================================
// 13. DİNAMİK KART BUTONLARI
// =====================================

myOfferList.addEventListener("click", function (event) {

    const detailButton = event.target.closest(
        ".my-offer-detail-btn"
    );

    const withdrawButton = event.target.closest(
        ".withdraw-my-offer-btn"
    );


    if (detailButton) {

        openMyOfferDetail(
            detailButton.dataset.offerId
        );

    } else if (withdrawButton) {

        openWithdrawOffer(
            withdrawButton.dataset.offerId
        );

    }

});


// Detay Penceresinden Teklifi Geri Çekme

myOfferDetailWithdraw.addEventListener("click", function () {

    const offerId = selectedMyOfferId;

    const offer = findMyOffer(offerId);


    if (!offer || offer.status !== "pending") {

        return;

    }


    closeMyOfferDetail();

    openWithdrawOffer(offerId);

});


// =====================================
// 14. KLAVYE KONTROLLERİ
// =====================================

document.addEventListener("keydown", function (event) {

    let activeModal = null;


    if (!withdrawOfferModal.hidden) {

        activeModal = withdrawOfferModal;

    } else if (!myOfferDetailModal.hidden) {

        activeModal = myOfferDetailModal;

    }


    if (!activeModal) {

        return;

    }


    // ESC Tuşu

    if (event.key === "Escape") {

        if (activeModal === withdrawOfferModal) {

            closeWithdrawOffer();

        } else {

            closeMyOfferDetail();

        }

    }


    // Tab Tuşu

    if (event.key === "Tab") {

        trapIncomingModalFocus(event, activeModal);

    }

});


// =====================================
// 15. BAŞLANGIÇ İŞLEMLERİ
// =====================================

setMyOfferFilter("all");

renderMyOffers();


// =====================================
// USTA PANELİ - RANDEVULARIM
// =====================================


// =====================================
// 1. ÖRNEK RANDEVU VERİLERİ
// =====================================

const technicianAppointments = [

    {
        id: "RN001",
        requestId: "TL001",
        service: "Su Kaçağı Tamiri",
        customer: "Mehmet Kaya",
        date: "2026-12-02T10:00:00",
        time: "10:00 - 12:00",
        amount: 850,
        duration: "1-2 saat",
        location: "Karabük / Merkez",
        address: "Örnek hizmet adresi",
        description: "Mutfak lavabosunun altındaki su kaçağının giderilmesi.",
        status: "upcoming"
    },

    {
        id: "RN002",
        requestId: "TL004",
        service: "Banyo Tesisatı",
        customer: "Ali Yıldız",
        date: "2026-12-04T14:00:00",
        time: "14:00 - 16:00",
        amount: 950,
        duration: "2-4 saat",
        location: "Karabük / Safranbolu",
        address: "Örnek hizmet adresi",
        description: "Banyo tesisatının kontrol edilmesi ve gerekli bağlantıların yenilenmesi.",
        status: "upcoming"
    },

    {
        id: "RN003",
        requestId: "TL007",
        service: "Mutfak Tesisatı",
        customer: "Ayşe Demir",
        date: "2026-12-01T09:00:00",
        time: "09:00 - 12:00",
        amount: 1250,
        duration: "2-4 saat",
        location: "Karabük / Merkez",
        address: "Örnek hizmet adresi",
        description: "Mutfak tesisatının yenilenmesi.",
        status: "in-progress"
    },

    {
        id: "RN004",
        requestId: "TL008",
        service: "Tıkanıklık Açma",
        customer: "Örnek Müşteri",
        date: "2026-11-28T11:00:00",
        time: "11:00 - 12:00",
        amount: 600,
        duration: "1 saat",
        location: "Karabük / Merkez",
        address: "Örnek hizmet adresi",
        description: "Banyo giderindeki tıkanıklığın giderilmesi.",
        status: "completed"
    },

    {
        id: "RN005",
        requestId: "TL009",
        service: "Isıtma Sistemleri",
        customer: "Örnek Müşteri",
        date: "2026-11-25T14:00:00",
        time: "14:00 - 16:00",
        amount: 1500,
        duration: "2-4 saat",
        location: "Karabük / Safranbolu",
        address: "",
        description: "Isıtma sisteminin kontrol edilmesi.",
        status: "cancelled"
    }

];


// =====================================
// 2. HTML ELEMANLARININ SEÇİLMESİ
// =====================================

const technicianAppointmentList = document.querySelector(
    "#technicianAppointmentList"
);

const technicianAppointmentSearch = document.querySelector(
    "#technicianAppointmentSearch"
);

const technicianAppointmentSort = document.querySelector(
    "#technicianAppointmentSort"
);

const technicianAppointmentFilterButtons = document.querySelectorAll(
    ".technician-appointment-filter-btn"
);

const technicianAppointmentResultCount = document.querySelector(
    "#technicianAppointmentResultCount"
);

const emptyTechnicianAppointments = document.querySelector(
    "#emptyTechnicianAppointments"
);

const emptyTechnicianAppointmentsText = document.querySelector(
    "#emptyTechnicianAppointmentsText"
);

const resetTechnicianAppointmentBtn = document.querySelector(
    "#resetTechnicianAppointmentBtn"
);

const technicianAppointmentMessage = document.querySelector(
    "#technicianAppointmentMessage"
);


let currentTechnicianAppointmentFilter = "all";


// =====================================
// 3. RANDEVU DURUMLARI
// =====================================

const technicianAppointmentStatusLabels = {

    upcoming: "Onaylandı",

    "in-progress": "Devam Ediyor",

    completed: "Tamamlandı",

    cancelled: "İptal Edildi"

};


const technicianAppointmentStatusNotices = {

    upcoming: "Hizmet henüz başlamadı. Hizmete başladığınızda durumu güncelleyebilirsiniz.",

    "in-progress": "Hizmet devam ediyor. İşiniz bittiğinde hizmeti tamamlayabilirsiniz.",

    completed: "Hizmet başarıyla tamamlandı.",

    cancelled: "Bu randevu iptal edilmiştir."

};


// =====================================
// 4. TARİH BİÇİMLENDİRME
// =====================================

function getTechnicianAppointmentDateParts(dateValue) {

    const date = new Date(dateValue);


    return {

        day: String(date.getDate()).padStart(2, "0"),

        month: date.toLocaleDateString("tr-TR", {

            month: "long"

        }).toLocaleUpperCase("tr-TR"),

        year: date.getFullYear()

    };

}


// =====================================
// 5. İSTATİSTİKLERİ GÜNCELLEME
// =====================================

function updateTechnicianAppointmentStats() {

    const total = technicianAppointments.length;


    const upcoming = technicianAppointments.filter(
        function (appointment) {

            return appointment.status === "upcoming";

        }
    ).length;


    const inProgress = technicianAppointments.filter(
        function (appointment) {

            return appointment.status === "in-progress";

        }
    ).length;


    const completed = technicianAppointments.filter(
        function (appointment) {

            return appointment.status === "completed";

        }
    ).length;


    document.querySelector(
        "#technicianTotalAppointmentCount"
    ).textContent = total;


    document.querySelector(
        "#technicianUpcomingCount"
    ).textContent = upcoming;


    document.querySelector(
        "#technicianInProgressCount"
    ).textContent = inProgress;


    document.querySelector(
        "#technicianCompletedCount"
    ).textContent = completed;


    // Genel Bakış Sayaçlarını Güncelle

    document.querySelector(
        "#activeAppointmentCount"
    ).textContent = upcoming + inProgress;


    document.querySelector(
        "#completedJobCount"
    ).textContent = completed;

}


// =====================================
// 6. DİNAMİK RANDEVU KARTI OLUŞTURMA
// =====================================

function createTechnicianAppointmentCard(appointment) {

    const card = document.createElement("article");

    card.className = "technician-appointment-card";

    card.dataset.appointmentId = appointment.id;

    card.dataset.status = appointment.status;


    const dateParts = getTechnicianAppointmentDateParts(
        appointment.date
    );


    // Kartın HTML Yapısı

    card.innerHTML = `

        <div class="technician-appointment-card-top">

            <span class="technician-appointment-id">

                <i class="fa-solid fa-calendar-days"></i>

                <span class="appointment-number"></span>

            </span>

            <span class="technician-appointment-status"></span>

        </div>


        <div class="technician-appointment-card-header">

            <div class="technician-appointment-date-box">

                <strong></strong>

                <span></span>

                <small></small>

            </div>


            <div class="technician-appointment-service-info">

                <h3></h3>

                <span class="technician-appointment-request-id"></span>

                <p>

                    <i class="fa-solid fa-user"></i>

                    <span class="appointment-customer"></span>

                </p>

                <p>

                    <i class="fa-solid fa-clock"></i>

                    <span class="appointment-time"></span>

                </p>

            </div>


            <div class="technician-appointment-price">

                <small>Hizmet Tutarı</small>

                <h3></h3>

            </div>

        </div>


        <div class="technician-appointment-meta">

            <span>

                <i class="fa-solid fa-location-dot"></i>

                <span class="appointment-location"></span>

            </span>

            <span>

                <i class="fa-solid fa-hourglass-half"></i>

                <span class="appointment-duration"></span>

            </span>

        </div>


        <div class="technician-appointment-card-description">

            <h4>Hizmet Açıklaması</h4>

            <p></p>

        </div>


        <div class="technician-appointment-card-actions">

            <button type="button"
                    class="technician-appointment-detail-btn">

                <i class="fa-solid fa-eye"></i>

                Detayları Gör

            </button>


            <button type="button"
                    class="technician-start-service-btn">

                <i class="fa-solid fa-play"></i>

                Hizmeti Başlat

            </button>


            <button type="button"
                    class="technician-complete-service-btn">

                <i class="fa-solid fa-circle-check"></i>

                Hizmeti Tamamla

            </button>

        </div>

    `;


    // Randevu Numarası

    card.querySelector(".appointment-number").textContent =
        "#" + appointment.id;


    // Durum Etiketi

    const statusBadge = card.querySelector(
        ".technician-appointment-status"
    );

    statusBadge.classList.add(appointment.status);

    statusBadge.textContent =
        technicianAppointmentStatusLabels[appointment.status];


    // Tarih Kutusu

    card.querySelector(
        ".technician-appointment-date-box strong"
    ).textContent = dateParts.day;


    card.querySelector(
        ".technician-appointment-date-box span"
    ).textContent = dateParts.month;


    card.querySelector(
        ".technician-appointment-date-box small"
    ).textContent = dateParts.year;


    // Hizmet Bilgileri

    card.querySelector(
        ".technician-appointment-service-info h3"
    ).textContent = appointment.service;


    card.querySelector(
        ".technician-appointment-request-id"
    ).textContent = "Talep No: #" + appointment.requestId;


    card.querySelector(
        ".appointment-customer"
    ).textContent = appointment.customer;


    card.querySelector(
        ".appointment-time"
    ).textContent = appointment.time;


    // Hizmet Tutarı

    card.querySelector(
        ".technician-appointment-price h3"
    ).textContent = formatMyOfferPrice(appointment.amount);


    if (appointment.status === "cancelled") {

        card.querySelector(
            ".technician-appointment-price small"
        ).textContent = "Teklif Tutarı";

    }


    // Ek Bilgiler

    card.querySelector(
        ".appointment-location"
    ).textContent = appointment.location;


    card.querySelector(
        ".appointment-duration"
    ).textContent = "Tahmini süre: " + appointment.duration;


    card.querySelector(
        ".technician-appointment-card-description p"
    ).textContent = appointment.description;


    // İşlem Butonları

    const detailButton = card.querySelector(
        ".technician-appointment-detail-btn"
    );

    const startButton = card.querySelector(
        ".technician-start-service-btn"
    );

    const completeButton = card.querySelector(
        ".technician-complete-service-btn"
    );


    detailButton.dataset.appointmentId = appointment.id;

    startButton.dataset.appointmentId = appointment.id;

    completeButton.dataset.appointmentId = appointment.id;


    // Duruma Göre Butonları Göster

    startButton.hidden = appointment.status !== "upcoming";

    completeButton.hidden = appointment.status !== "in-progress";


    return card;

}


// =====================================
// 7. RANDEVULARI LİSTELEME
// =====================================

function renderTechnicianAppointments() {

    const searchText = technicianAppointmentSearch.value
        .trim()
        .toLocaleLowerCase("tr-TR");


    // Arama ve Filtreleme

    const filteredAppointments = technicianAppointments.filter(
        function (appointment) {

            const searchableText = [

                appointment.id,

                "#" + appointment.id,

                appointment.requestId,

                "#" + appointment.requestId,

                appointment.service,

                appointment.customer,

                appointment.location

            ].join(" ").toLocaleLowerCase("tr-TR");


            const matchesSearch =
                searchableText.includes(searchText);


            const matchesFilter =

                currentTechnicianAppointmentFilter === "all" ||

                appointment.status === currentTechnicianAppointmentFilter;


            return matchesSearch && matchesFilter;

        }
    );


    // Sıralama İşlemleri

    filteredAppointments.sort(function (a, b) {

        const dateA = new Date(a.date);

        const dateB = new Date(b.date);


        switch (technicianAppointmentSort.value) {

            case "oldest":

                return dateA - dateB;


            case "newest":

                return dateB - dateA;


            case "price-low":

                return a.amount - b.amount;


            case "price-high":

                return b.amount - a.amount;


            default:

                // Yaklaşan Randevuları Önce Göster

                const aUpcoming = a.status === "upcoming";

                const bUpcoming = b.status === "upcoming";


                if (aUpcoming !== bUpcoming) {

                    return aUpcoming ? -1 : 1;

                }


                if (aUpcoming && bUpcoming) {

                    return dateA - dateB;

                }


                return dateB - dateA;

        }

    });


    // Önceki Kartları Temizle

    technicianAppointmentList.replaceChildren();


    // Yeni Kartları Oluştur

    filteredAppointments.forEach(function (appointment) {

        const card = createTechnicianAppointmentCard(
            appointment
        );

        technicianAppointmentList.appendChild(card);

    });


    // Sonuç Sayısını Güncelle

    technicianAppointmentResultCount.textContent =
        filteredAppointments.length + " randevu bulundu";


    // Boş Sonuç Kontrolü

    emptyTechnicianAppointments.hidden =
        filteredAppointments.length !== 0;


    if (technicianAppointments.length === 0) {

        emptyTechnicianAppointmentsText.textContent =
            "Henüz herhangi bir randevunuz bulunmuyor.";

        resetTechnicianAppointmentBtn.hidden = true;

    } else {

        emptyTechnicianAppointmentsText.textContent =
            "Arama kriterlerinize uygun randevu bulunamadı.";

        resetTechnicianAppointmentBtn.hidden = false;

    }


    updateTechnicianAppointmentStats();

    updateUpcomingAppointmentOverview();

}


// =====================================
// 8. ARAMA VE FİLTRELEME İŞLEMLERİ
// =====================================

technicianAppointmentSearch.addEventListener(
    "input",
    renderTechnicianAppointments
);


technicianAppointmentSort.addEventListener(
    "change",
    renderTechnicianAppointments
);


function setTechnicianAppointmentFilter(filter) {

    currentTechnicianAppointmentFilter = filter;


    technicianAppointmentFilterButtons.forEach(
        function (button) {

            const isActive =
                button.dataset.appointmentFilter === filter;


            button.classList.toggle("active", isActive);

            button.setAttribute("aria-pressed", isActive);

        }
    );

}


technicianAppointmentFilterButtons.forEach(
    function (button) {

        button.addEventListener("click", function () {

            setTechnicianAppointmentFilter(
                button.dataset.appointmentFilter
            );

            renderTechnicianAppointments();

        });

    }
);


// Filtreleri Temizleme

resetTechnicianAppointmentBtn.addEventListener(
    "click",
    function () {

        technicianAppointmentSearch.value = "";

        technicianAppointmentSort.value = "nearest";

        setTechnicianAppointmentFilter("all");

        renderTechnicianAppointments();

    }
);


// =====================================
// 9. RANDEVU BULMA
// =====================================

function findTechnicianAppointment(appointmentId) {

    return technicianAppointments.find(
        function (appointment) {

            return appointment.id === appointmentId;

        }
    );

}


// =====================================
// 10. RANDEVU DETAY PENCERESİ
// =====================================

const technicianAppointmentDetailModal = document.querySelector(
    "#technicianAppointmentDetailModal"
);

const closeTechnicianAppointmentDetail = document.querySelector(
    "#closeTechnicianAppointmentDetail"
);

const technicianDetailCloseBtn = document.querySelector(
    "#technicianDetailCloseBtn"
);

const technicianDetailStartBtn = document.querySelector(
    "#technicianDetailStartBtn"
);

const technicianDetailCompleteBtn = document.querySelector(
    "#technicianDetailCompleteBtn"
);


let selectedTechnicianDetailId = null;

let previousTechnicianDetailFocus = null;

let previousTechnicianDetailOverflow = "";


// Randevu Detaylarını Açma

function openTechnicianAppointmentDetail(appointmentId) {

    const appointment = findTechnicianAppointment(
        appointmentId
    );


    if (!appointment) {

        return;

    }


    selectedTechnicianDetailId = appointmentId;


    document.querySelector(
        "#technicianDetailAppointmentId"
    ).textContent = "#" + appointment.id;


    document.querySelector(
        "#technicianAppointmentDetailTitle"
    ).textContent = appointment.service;


    document.querySelector(
        "#technicianDetailRequestId"
    ).textContent = "#" + appointment.requestId;


    document.querySelector(
        "#technicianDetailCustomer"
    ).textContent = appointment.customer;


    document.querySelector(
        "#technicianDetailDate"
    ).textContent = formatMyOfferDate(appointment.date);


    document.querySelector(
        "#technicianDetailTime"
    ).textContent = appointment.time;


    document.querySelector(
        "#technicianDetailPrice"
    ).textContent = formatMyOfferPrice(appointment.amount);


    document.querySelector(
        "#technicianDetailStatus"
    ).textContent =
        technicianAppointmentStatusLabels[appointment.status];


    document.querySelector(
        "#technicianDetailDescription"
    ).textContent = appointment.description;


    document.querySelector(
        "#technicianDetailAddress"
    ).textContent = appointment.address || "Adres bilgisi gösterilemiyor.";


    document.querySelector(
        "#technicianAppointmentDetailNotice"
    ).textContent =
        technicianAppointmentStatusNotices[appointment.status];


    // Duruma Göre Butonlar

    technicianDetailStartBtn.hidden =
        appointment.status !== "upcoming";


    technicianDetailCompleteBtn.hidden =
        appointment.status !== "in-progress";


    previousTechnicianDetailFocus = document.activeElement;

    previousTechnicianDetailOverflow =
        document.body.style.overflow;


    technicianAppointmentDetailModal.hidden = false;

    document.body.style.overflow = "hidden";

    closeTechnicianAppointmentDetail.focus();

}


// Randevu Detaylarını Kapatma

function closeTechnicianAppointmentModal(restoreFocus = true) {

    if (technicianAppointmentDetailModal.hidden) {

        return;

    }


    technicianAppointmentDetailModal.hidden = true;

    document.body.style.overflow =
        previousTechnicianDetailOverflow;


    selectedTechnicianDetailId = null;


    if (restoreFocus && previousTechnicianDetailFocus) {

        previousTechnicianDetailFocus.focus();

    }

}


closeTechnicianAppointmentDetail.addEventListener(
    "click",
    function () {

        closeTechnicianAppointmentModal();

    }
);


technicianDetailCloseBtn.addEventListener(
    "click",
    function () {

        closeTechnicianAppointmentModal();

    }
);


technicianAppointmentDetailModal.addEventListener(
    "click",
    function (event) {

        if (event.target === technicianAppointmentDetailModal) {

            closeTechnicianAppointmentModal();

        }

    }
);


// =====================================
// 11. HİZMET İŞLEMİ ONAY PENCERESİ
// =====================================

const technicianServiceConfirmModal = document.querySelector(
    "#technicianServiceConfirmModal"
);

const technicianServiceConfirmIcon = document.querySelector(
    "#technicianServiceConfirmIcon"
);

const technicianServiceConfirmTitle = document.querySelector(
    "#technicianServiceConfirmTitle"
);

const technicianServiceConfirmText = document.querySelector(
    "#technicianServiceConfirmText"
);

const technicianServiceConfirmNotice = document.querySelector(
    "#technicianServiceConfirmNotice"
);

const cancelTechnicianServiceBtn = document.querySelector(
    "#cancelTechnicianServiceBtn"
);

const confirmTechnicianServiceBtn = document.querySelector(
    "#confirmTechnicianServiceBtn"
);


let selectedTechnicianServiceId = null;

let selectedTechnicianServiceAction = null;

let previousTechnicianServiceFocus = null;

let previousTechnicianServiceOverflow = "";


// Onay Penceresini Açma

function openTechnicianServiceConfirmation(appointmentId, action) {

    const appointment = findTechnicianAppointment(
        appointmentId
    );


    if (!appointment) {

        return;

    }


    // İşlem Durumunu Kontrol Et

    if (
        action !== "start" &&
        action !== "complete"
    ) {

        return;

    }


    if (
        action === "start" &&
        appointment.status !== "upcoming"
    ) {

        return;

    }


    if (
        action === "complete" &&
        appointment.status !== "in-progress"
    ) {

        return;

    }


    selectedTechnicianServiceId = appointmentId;

    selectedTechnicianServiceAction = action;


    // Hizmet Özeti

    document.querySelector(
        "#technicianConfirmAppointmentId"
    ).textContent = "#" + appointment.id;


    document.querySelector(
        "#technicianConfirmService"
    ).textContent = appointment.service;


    document.querySelector(
        "#technicianConfirmCustomer"
    ).textContent = appointment.customer;


    document.querySelector(
        "#technicianConfirmPrice"
    ).textContent = formatMyOfferPrice(appointment.amount);


    // Hizmeti Başlatma Modu

    if (action === "start") {

        technicianServiceConfirmModal.classList.remove(
            "complete-mode"
        );


        technicianServiceConfirmIcon.innerHTML = `
            <i class="fa-solid fa-play"></i>
        `;


        technicianServiceConfirmTitle.textContent =
            "Hizmeti Başlat";


        technicianServiceConfirmText.textContent =
            "Hizmeti başlatmak istediğinizden emin misiniz?";


        technicianServiceConfirmNotice.textContent =
            "Randevu durumu Devam Ediyor olarak güncellenecektir.";


        confirmTechnicianServiceBtn.textContent =
            "Hizmeti Başlat";

    } else {


        // Hizmeti Tamamlama Modu

        technicianServiceConfirmModal.classList.add(
            "complete-mode"
        );


        technicianServiceConfirmIcon.innerHTML = `
            <i class="fa-solid fa-circle-check"></i>
        `;


        technicianServiceConfirmTitle.textContent =
            "Hizmeti Tamamla";


        technicianServiceConfirmText.textContent =
            "Hizmeti tamamladığınızı onaylıyor musunuz?";


        technicianServiceConfirmNotice.textContent =
            "Randevu Tamamlandı olarak işaretlenecektir.";


        confirmTechnicianServiceBtn.textContent =
            "Hizmeti Tamamla";

    }


    previousTechnicianServiceFocus =
        document.activeElement;

    previousTechnicianServiceOverflow =
        document.body.style.overflow;


    technicianServiceConfirmModal.hidden = false;

    document.body.style.overflow = "hidden";

    cancelTechnicianServiceBtn.focus();

}


// Onay Penceresini Kapatma

function closeTechnicianServiceConfirmation(restoreFocus = true) {

    if (technicianServiceConfirmModal.hidden) {

        return;

    }


    technicianServiceConfirmModal.hidden = true;

    document.body.style.overflow =
        previousTechnicianServiceOverflow;


    selectedTechnicianServiceId = null;

    selectedTechnicianServiceAction = null;


    if (restoreFocus && previousTechnicianServiceFocus) {

        previousTechnicianServiceFocus.focus();

    }

}


cancelTechnicianServiceBtn.addEventListener(
    "click",
    function () {

        closeTechnicianServiceConfirmation();

    }
);


technicianServiceConfirmModal.addEventListener(
    "click",
    function (event) {

        if (event.target === technicianServiceConfirmModal) {

            closeTechnicianServiceConfirmation();

        }

    }
);


// =====================================
// 12. İŞLEM MESAJLARI
// =====================================

function showTechnicianAppointmentMessage(message, type) {

    technicianAppointmentMessage.classList.remove(
        "success",
        "error"
    );


    technicianAppointmentMessage.classList.add(type);

    technicianAppointmentMessage.textContent = message;

}


// =====================================
// 13. HİZMETİ BAŞLATMA
// =====================================

function startTechnicianService(appointmentId) {

    const appointment = findTechnicianAppointment(
        appointmentId
    );


    if (!appointment || appointment.status !== "upcoming") {

        return false;

    }


    appointment.status = "in-progress";

    appointment.startedAt = new Date().toISOString();


    return true;

}


// =====================================
// 14. HİZMETİ TAMAMLAMA
// =====================================


function completeTechnicianService(appointmentId) {

    const appointment = findTechnicianAppointment(
        appointmentId
    );


    if (!appointment || appointment.status !== "in-progress") {

        return false;

    }


    appointment.status = "completed";

    appointment.completedAt = new Date().toISOString();


    // Profil İstatistiklerini Güncelle

    updateTechnicianProfileStats();


    return true;

}



// =====================================
// 15. HİZMET İŞLEMİNİ ONAYLAMA
// =====================================

confirmTechnicianServiceBtn.addEventListener(
    "click",
    function () {

        const appointmentId = selectedTechnicianServiceId;

        const action = selectedTechnicianServiceAction;

        let success = false;

        let message = "";


        if (action === "start") {

            success = startTechnicianService(
                appointmentId
            );

            message = "Örnek hizmet başarıyla başlatıldı.";

        } else if (action === "complete") {

            success = completeTechnicianService(
                appointmentId
            );

            message = "Örnek hizmet başarıyla tamamlandı.";

        }


        closeTechnicianServiceConfirmation(false);


        if (!success) {

            showTechnicianAppointmentMessage(

                "Bu işlem mevcut randevu durumunda gerçekleştirilemez.",

                "error"

            );

            technicianAppointmentSearch.focus();

            return;

        }


        // Filtreleri Sıfırla

        technicianAppointmentSearch.value = "";

        setTechnicianAppointmentFilter("all");


        // Kartları ve Sayaçları Güncelle

        renderTechnicianAppointments();


        showTechnicianAppointmentMessage(

            "#" + appointmentId + " - " + message,

            "success"

        );


        technicianAppointmentSearch.focus();

    }
);


// =====================================
// 16. DİNAMİK KART BUTONLARI
// =====================================

technicianAppointmentList.addEventListener(
    "click",
    function (event) {

        const detailButton = event.target.closest(
            ".technician-appointment-detail-btn"
        );


        const startButton = event.target.closest(
            ".technician-start-service-btn"
        );


        const completeButton = event.target.closest(
            ".technician-complete-service-btn"
        );


        if (detailButton) {

            openTechnicianAppointmentDetail(
                detailButton.dataset.appointmentId
            );

        } else if (startButton && !startButton.hidden) {

            openTechnicianServiceConfirmation(

                startButton.dataset.appointmentId,

                "start"

            );

        } else if (completeButton && !completeButton.hidden) {

            openTechnicianServiceConfirmation(

                completeButton.dataset.appointmentId,

                "complete"

            );

        }

    }
);


// =====================================
// 17. DETAY PENCERESİNDEN İŞLEM YAPMA
// =====================================

technicianDetailStartBtn.addEventListener(
    "click",
    function () {

        const appointmentId = selectedTechnicianDetailId;


        if (!appointmentId) {

            return;

        }


        closeTechnicianAppointmentModal();

        openTechnicianServiceConfirmation(

            appointmentId,

            "start"

        );

    }
);


technicianDetailCompleteBtn.addEventListener(
    "click",
    function () {

        const appointmentId = selectedTechnicianDetailId;


        if (!appointmentId) {

            return;

        }


        closeTechnicianAppointmentModal();

        openTechnicianServiceConfirmation(

            appointmentId,

            "complete"

        );

    }
);


// =====================================
// 18. GENEL BAKIŞ - YAKLAŞAN RANDEVU
// =====================================

function updateUpcomingAppointmentOverview() {

    const overviewCard = document.querySelector(
        "#overview .upcoming-appointment-card"
    );


    if (!overviewCard) {

        return;

    }


    // En Yakın Randevuyu Bul

    const upcomingAppointments = technicianAppointments.filter(
        function (appointment) {

            return appointment.status === "upcoming";

        }
    );


    upcomingAppointments.sort(function (a, b) {

        return new Date(a.date) - new Date(b.date);

    });


    const appointment = upcomingAppointments[0];


    // Yaklaşan Randevu Yoksa

    if (!appointment) {

        overviewCard.hidden = true;

    } else {

        overviewCard.hidden = false;

    }


    // Boş Randevu Mesajı

    const overviewContainer = overviewCard.parentElement;

    let emptyMessage = overviewContainer.querySelector(
        ".empty-upcoming-message"
    );


    if (!emptyMessage) {

        emptyMessage = document.createElement("p");

        emptyMessage.className = "empty-upcoming-message";

        emptyMessage.textContent =
            "Şu anda bekleyen randevunuz bulunmuyor.";


        overviewContainer.appendChild(emptyMessage);

    }


    emptyMessage.hidden = Boolean(appointment);


    if (!appointment) {

        return;

    }


    const dateParts = getTechnicianAppointmentDateParts(
        appointment.date
    );


    overviewCard.querySelector(
        ".upcoming-date-box strong"
    ).textContent = dateParts.day;


    overviewCard.querySelector(
        ".upcoming-date-box span"
    ).textContent = dateParts.month;


    overviewCard.querySelector(
        ".upcoming-date-box small"
    ).textContent = dateParts.year;


    overviewCard.querySelector(
        ".upcoming-appointment-info h3"
    ).textContent = appointment.service;


    const infoParagraphs = overviewCard.querySelectorAll(
        ".upcoming-appointment-info p"
    );


    // Müşteri Bilgisi

    infoParagraphs[0].innerHTML = `
        <i class="fa-solid fa-user"></i>
    `;


    infoParagraphs[0].append(

        document.createTextNode(appointment.customer)

    );


    // Saat Bilgisi

    infoParagraphs[1].innerHTML = `
        <i class="fa-solid fa-clock"></i>
    `;


    infoParagraphs[1].append(

        document.createTextNode(appointment.time)

    );


    // Hizmet Tutarı

    overviewCard.querySelector(
        ".upcoming-appointment-price h3"
    ).textContent = formatMyOfferPrice(appointment.amount);


    overviewCard.querySelector(
        ".status-badge"
    ).textContent = "Onaylandı";

}


// =====================================
// 19. MODAL KLAVYE KONTROLLERİ
// =====================================

document.addEventListener("keydown", function (event) {

    let activeModal = null;


    if (!technicianServiceConfirmModal.hidden) {

        activeModal = technicianServiceConfirmModal;

    } else if (!technicianAppointmentDetailModal.hidden) {

        activeModal = technicianAppointmentDetailModal;

    }


    if (!activeModal) {

        return;

    }


    // ESC Tuşu

    if (event.key === "Escape") {

        if (activeModal === technicianServiceConfirmModal) {

            closeTechnicianServiceConfirmation();

        } else {

            closeTechnicianAppointmentModal();

        }

    }


    // Tab Tuşu

    if (event.key === "Tab") {

        trapIncomingModalFocus(event, activeModal);

    }

});


// =====================================
// 20. BAŞLANGIÇ İŞLEMLERİ
// =====================================

setTechnicianAppointmentFilter("all");

renderTechnicianAppointments();


// =====================================
// USTA PANELİ - DEĞERLENDİRMELER
// =====================================


// =====================================
// 1. ÖRNEK DEĞERLENDİRME VERİLERİ
// =====================================

const technicianReviews = [

    {
        id: "DG001",
        appointmentId: "RN010",
        customerName: "Mehmet K.",
        initials: "MK",
        service: "Su Kaçağı Tamiri",
        rating: 5,
        comment: "Çok hızlı ve profesyonel bir hizmet aldım. Sorunu kısa sürede çözdü. Kesinlikle tavsiye ederim.",
        date: "2026-11-28T14:00:00",
        verified: true
    },

    {
        id: "DG002",
        appointmentId: "RN011",
        customerName: "Ayşe D.",
        initials: "AD",
        service: "Mutfak Tesisatı",
        rating: 4,
        comment: "İşini temiz ve düzgün yaptı. Hizmetten memnun kaldım.",
        date: "2026-11-25T12:00:00",
        verified: true
    },

    {
        id: "DG003",
        appointmentId: "RN012",
        customerName: "Mustafa Ç.",
        initials: "MÇ",
        service: "Tıkanıklık Açma",
        rating: 5,
        comment: "Zamanında geldi ve sorunu tamamen çözdü. Teşekkür ederim.",
        date: "2026-11-22T16:00:00",
        verified: true
    },

    {
        id: "DG004",
        appointmentId: "RN013",
        customerName: "Ali Y.",
        initials: "AY",
        service: "Banyo Tesisatı",
        rating: 5,
        comment: "Güler yüzlü ve işinde başarılı bir usta. Verdiği hizmetten çok memnun kaldım.",
        date: "2026-11-19T10:00:00",
        verified: true
    },

    {
        id: "DG005",
        appointmentId: "RN014",
        customerName: "Fatma A.",
        initials: "FA",
        service: "Isıtma Sistemleri",
        rating: 4,
        comment: "Hizmet kalitesi güzeldi. Sorunum çözüldü.",
        date: "2026-11-15T15:00:00",
        verified: true
    }

];


// =====================================
// 2. HTML ELEMANLARININ SEÇİLMESİ
// =====================================

const technicianAverageRating = document.querySelector(
    "#technicianAverageRating"
);

const technicianAverageStars = document.querySelector(
    "#technicianAverageStars"
);

const technicianReviewTotal = document.querySelector(
    "#technicianReviewTotal"
);

const technicianRatingLabel = document.querySelector(
    "#technicianRatingLabel"
);

const technicianReviewList = document.querySelector(
    "#technicianReviewList"
);

const technicianReviewFilterButtons = document.querySelectorAll(
    ".technician-review-filter-btn"
);

const technicianReviewSort = document.querySelector(
    "#technicianReviewSort"
);

const technicianReviewResultCount = document.querySelector(
    "#technicianReviewResultCount"
);

const emptyTechnicianReviews = document.querySelector(
    "#emptyTechnicianReviews"
);

const emptyTechnicianReviewsText = document.querySelector(
    "#emptyTechnicianReviewsText"
);

const resetTechnicianReviewBtn = document.querySelector(
    "#resetTechnicianReviewBtn"
);


let currentTechnicianReviewFilter = "all";


// =====================================
// 3. YILDIZ OLUŞTURMA FONKSİYONU
// =====================================

function createTechnicianReviewStars(rating) {

    const fragment = document.createDocumentFragment();

    // Puanı En Yakın Yarım Yıldıza Yuvarla

    const roundedRating = Math.round(rating * 2) / 2;


    for (let i = 1; i <= 5; i++) {

        const star = document.createElement("i");


        // Dolu Yıldız

        if (roundedRating >= i) {

            star.className = "fa-solid fa-star";


        // Yarım Yıldız

        } else if (roundedRating >= i - 0.5) {

            star.className = "fa-solid fa-star-half-stroke";


        // Boş Yıldız

        } else {

            star.className = "fa-regular fa-star";

        }


        star.setAttribute("aria-hidden", "true");

        fragment.appendChild(star);

    }


    return fragment;

}


// =====================================
// 4. ORTALAMA PUAN HESAPLAMA
// =====================================

function calculateTechnicianAverageRating() {

    if (technicianReviews.length === 0) {

        return 0;

    }


    const totalRating = technicianReviews.reduce(
        function (total, review) {

            return total + review.rating;

        },
        0
    );


    return totalRating / technicianReviews.length;

}


// =====================================
// 5. PUAN BİÇİMLENDİRME
// =====================================

function formatTechnicianReviewRating(rating) {

    return rating.toLocaleString("tr-TR", {

        minimumFractionDigits: 1,

        maximumFractionDigits: 1

    });

}


// =====================================
// 6. ORTALAMA PUAN ETİKETİ
// =====================================

function updateTechnicianRatingLabel(average) {

    technicianRatingLabel.classList.remove(

        "excellent",

        "good",

        "average",

        "poor"

    );


    // Henüz Değerlendirme Yok

    if (technicianReviews.length === 0) {

        technicianRatingLabel.textContent =
            "Henüz değerlendirme yok";

        return;

    }


    // Çok İyi

    if (average >= 4.5) {

        technicianRatingLabel.textContent = "Çok İyi";

        technicianRatingLabel.classList.add("excellent");


    // İyi

    } else if (average >= 3.5) {

        technicianRatingLabel.textContent = "İyi";

        technicianRatingLabel.classList.add("good");


    // Orta

    } else if (average >= 2.5) {

        technicianRatingLabel.textContent = "Orta";

        technicianRatingLabel.classList.add("average");


    // Geliştirilmeli

    } else {

        technicianRatingLabel.textContent = "Geliştirilmeli";

        technicianRatingLabel.classList.add("poor");

    }

}


// =====================================
// 7. YILDIZ PUANI DAĞILIMI
// =====================================

function updateTechnicianRatingDistribution() {

    const totalReviews = technicianReviews.length;


    for (let rating = 1; rating <= 5; rating++) {


        // İlgili Yıldızın Sayısını Hesapla

        const count = technicianReviews.filter(
            function (review) {

                return review.rating === rating;

            }
        ).length;


        // Yüzdelik Değeri Hesapla

        const percentage = totalReviews === 0
            ? 0
            : (count / totalReviews) * 100;


        // HTML Elemanları

        const ratingBar = document.querySelector(
            "#technicianRatingBar" + rating
        );

        const ratingPercent = document.querySelector(
            "#technicianRatingPercent" + rating
        );

        const ratingCount = document.querySelector(
            "#technicianRatingCount" + rating
        );


        // Grafik Genişliğini Güncelle

        ratingBar.style.width = percentage + "%";


        // Yüzdelik Değer

        ratingPercent.textContent =
            "%" + Math.round(percentage);


        // Değerlendirme Sayısı

        ratingCount.textContent =
            "(" + count + ")";


        // Erişilebilirlik

        ratingBar.parentElement.setAttribute(

            "aria-valuenow",

            Math.round(percentage)

        );

    }

}


// =====================================
// 8. DEĞERLENDİRME ÖZETİNİ GÜNCELLE
// =====================================

function updateTechnicianReviewSummary() {

    const average = calculateTechnicianAverageRating();


    // Ortalama Puan

    technicianAverageRating.textContent =
        formatTechnicianReviewRating(average);


    // Toplam Değerlendirme

    technicianReviewTotal.textContent =
        technicianReviews.length + " değerlendirme";


    // Ortalama Yıldızlar

    technicianAverageStars.replaceChildren(

        createTechnicianReviewStars(average)

    );


    technicianAverageStars.setAttribute(

        "role",

        "img"

    );


    technicianAverageStars.setAttribute(

        "aria-label",

        "5 üzerinden " +
        formatTechnicianReviewRating(average) +
        " yıldız"

    );


    // Ortalama Puan Etiketi

    updateTechnicianRatingLabel(average);


    // Yıldız Dağılımı

    updateTechnicianRatingDistribution();

}


// =====================================
// 9. AVATAR RENKLERİ
// =====================================

const technicianReviewAvatarColors = [

    "",

    "purple",

    "green",

    "orange"

];


function getTechnicianReviewAvatarColor(reviewId) {

    const index = technicianReviews.findIndex(
        function (review) {

            return review.id === reviewId;

        }
    );


    return technicianReviewAvatarColors[
        Math.max(index, 0) %
        technicianReviewAvatarColors.length
    ];

}


// =====================================
// 10. DİNAMİK DEĞERLENDİRME KARTI
// =====================================

function createTechnicianReviewCard(review) {

    const card = document.createElement("article");

    card.className = "technician-review-card";

    card.dataset.reviewId = review.id;

    card.dataset.rating = review.rating;


    // Kartın HTML Yapısı

    card.innerHTML = `

        <div class="technician-review-card-header">


            <div class="technician-review-avatar"></div>


            <div class="technician-review-customer-info">

                <h3></h3>

                <p></p>

            </div>


            <div class="technician-review-date">

                <i class="fa-solid fa-calendar-days"></i>

                <span></span>

            </div>

        </div>


        <div class="technician-review-card-rating">

            <div class="technician-review-stars"></div>

            <span class="technician-review-score"></span>

        </div>


        <div class="technician-review-comment">

            <p></p>

        </div>


        <div class="technician-review-card-footer">


            <span class="technician-verified-review">

                <i class="fa-solid fa-shield-halved"></i>

                Doğrulanmış Hizmet

            </span>


            <span class="technician-review-appointment-id"></span>

        </div>

    `;


    // Müşteri Avatarı

    const avatar = card.querySelector(
        ".technician-review-avatar"
    );


    avatar.textContent = review.initials;


    const avatarColor = getTechnicianReviewAvatarColor(
        review.id
    );


    if (avatarColor) {

        avatar.classList.add(avatarColor);

    }


    // Müşteri Adı

    card.querySelector(
        ".technician-review-customer-info h3"
    ).textContent = review.customerName;


    // Hizmet Adı

    card.querySelector(
        ".technician-review-customer-info p"
    ).textContent = review.service;


    // Değerlendirme Tarihi

    card.querySelector(
        ".technician-review-date span"
    ).textContent = formatMyOfferDate(review.date);


    // Yıldızlar

    const reviewStars = card.querySelector(
        ".technician-review-stars"
    );


    reviewStars.appendChild(

        createTechnicianReviewStars(review.rating)

    );


    reviewStars.setAttribute("aria-hidden", "true");


    // Sayısal Puan

    const reviewScore = card.querySelector(
        ".technician-review-score"
    );


    reviewScore.textContent =
        formatTechnicianReviewRating(review.rating);


    reviewScore.setAttribute(

        "aria-label",

        "5 üzerinden " + review.rating + " yıldız"

    );


    // Müşteri Yorumu

    const commentContainer = card.querySelector(
        ".technician-review-comment"
    );

    const commentText = commentContainer.querySelector("p");


    if (review.comment && review.comment.trim()) {

        commentText.textContent = review.comment;

    } else {

        commentContainer.classList.add("no-comment");

        commentText.textContent =
            "Müşteri yalnızca yıldız puanı verdi.";

    }


    // Doğrulanmış Hizmet Kontrolü

    card.querySelector(
        ".technician-verified-review"
    ).hidden = !review.verified;


    // Randevu Numarası

    card.querySelector(
        ".technician-review-appointment-id"
    ).textContent =
        "Randevu No: #" + review.appointmentId;


    return card;

}


// =====================================
// 11. DEĞERLENDİRMELERİ LİSTELEME
// =====================================

function renderTechnicianReviews() {


    // Yıldız Filtresi

    const filteredReviews = technicianReviews.filter(
        function (review) {

            if (currentTechnicianReviewFilter === "all") {

                return true;

            }


            return review.rating ===
                Number(currentTechnicianReviewFilter);

        }
    );


    // Sıralama

    filteredReviews.sort(function (a, b) {

        switch (technicianReviewSort.value) {


            case "oldest":

                return new Date(a.date) - new Date(b.date);


            case "rating-high":

                return b.rating - a.rating ||
                    new Date(b.date) - new Date(a.date);


            case "rating-low":

                return a.rating - b.rating ||
                    new Date(b.date) - new Date(a.date);


            default:

                return new Date(b.date) - new Date(a.date);

        }

    });


    // Eski Kartları Temizle

    technicianReviewList.replaceChildren();


    // Yeni Kartları Oluştur

    filteredReviews.forEach(function (review) {

        const card = createTechnicianReviewCard(review);

        technicianReviewList.appendChild(card);

    });


    // Sonuç Sayısı

    technicianReviewResultCount.textContent =
        filteredReviews.length + " değerlendirme bulundu";


    // Boş Sonuç Kontrolü

    emptyTechnicianReviews.hidden =
        filteredReviews.length !== 0;


    if (technicianReviews.length === 0) {

        emptyTechnicianReviewsText.textContent =
            "Henüz herhangi bir müşteri değerlendirmesi bulunmuyor.";

        resetTechnicianReviewBtn.hidden = true;

    } else {

        emptyTechnicianReviewsText.textContent =
            "Seçtiğiniz filtreye uygun değerlendirme bulunamadı.";

        resetTechnicianReviewBtn.hidden = false;

    }

}


// =====================================
// 12. YILDIZ FİLTRELERİ
// =====================================

function setTechnicianReviewFilter(filter) {

    currentTechnicianReviewFilter = filter;


    technicianReviewFilterButtons.forEach(
        function (button) {

            const isActive =
                button.dataset.reviewFilter === filter;


            button.classList.toggle("active", isActive);

            button.setAttribute("aria-pressed", isActive);

        }
    );

}


technicianReviewFilterButtons.forEach(
    function (button) {

        button.addEventListener("click", function () {

            setTechnicianReviewFilter(
                button.dataset.reviewFilter
            );

            renderTechnicianReviews();

        });

    }
);


// =====================================
// 13. SIRALAMA İŞLEMİ
// =====================================

technicianReviewSort.addEventListener(

    "change",

    renderTechnicianReviews

);


// =====================================
// 14. FİLTRELERİ TEMİZLEME
// =====================================

resetTechnicianReviewBtn.addEventListener(
    "click",
    function () {

        technicianReviewSort.value = "newest";

        setTechnicianReviewFilter("all");

        renderTechnicianReviews();

        technicianReviewFilterButtons[0].focus();

    }
);


// =====================================
// 15. BAŞLANGIÇ İŞLEMLERİ
// =====================================

setTechnicianReviewFilter("all");

updateTechnicianReviewSummary();

renderTechnicianReviews();


// =====================================
// USTA PANELİ - PROFİLİM
// =====================================


// =====================================
// 1. KİŞİSEL BİLGİLER FORMU
// =====================================

const technicianPersonalForm = document.querySelector(
    "#technicianPersonalForm"
);

const technicianFirstName = document.querySelector(
    "#technicianFirstName"
);

const technicianLastName = document.querySelector(
    "#technicianLastName"
);

const technicianEmail = document.querySelector(
    "#technicianEmail"
);

const technicianPhone = document.querySelector(
    "#technicianPhone"
);

const technicianPersonalMessage = document.querySelector(
    "#technicianPersonalMessage"
);


// =====================================
// 2. MESLEKİ BİLGİLER FORMU
// =====================================

const technicianProfessionalForm = document.querySelector(
    "#technicianProfessionalForm"
);

const technicianSpecialty = document.querySelector(
    "#technicianSpecialty"
);

const technicianExperience = document.querySelector(
    "#technicianExperience"
);

const technicianServiceArea = document.querySelector(
    "#technicianServiceArea"
);

const technicianAbout = document.querySelector(
    "#technicianAbout"
);

const technicianAboutCount = document.querySelector(
    "#technicianAboutCount"
);

const technicianProfessionalMessage = document.querySelector(
    "#technicianProfessionalMessage"
);


// =====================================
// 3. PROFİL ÖZETİ ELEMANLARI
// =====================================

const technicianProfileAvatar = document.querySelector(
    "#technicianProfileAvatar"
);

const technicianProfileFullName = document.querySelector(
    "#technicianProfileFullName"
);

const technicianProfileSpecialty = document.querySelector(
    "#technicianProfileSpecialty"
);

const technicianProfileExperience = document.querySelector(
    "#technicianProfileExperience"
);

const technicianProfileRating = document.querySelector(
    "#technicianProfileRating"
);

const technicianProfileCompletedJobs = document.querySelector(
    "#technicianProfileCompletedJobs"
);


// =====================================
// 4. ÖRNEK PROFİL VERİLERİ
// =====================================

const technicianProfileData = {

    firstName: technicianFirstName.value.trim(),

    lastName: technicianLastName.value.trim(),

    email: technicianEmail.value.trim(),

    phone: technicianPhone.value.trim(),

    specialty: technicianSpecialty.value,

    experience: Number(technicianExperience.value),

    serviceArea: technicianServiceArea.value.trim(),

    about: technicianAbout.value.trim(),

    verificationStatus: "approved"

};


// =====================================
// 5. İŞLEM MESAJLARI
// =====================================

function showTechnicianProfileMessage(element, message, type) {

    element.classList.remove("success", "error");

    element.classList.add(type);

    element.textContent = message;

}


function clearTechnicianProfileMessage(element) {

    element.classList.remove("success", "error");

    element.textContent = "";

}


// =====================================
// 6. AVATAR HARFLERİNİ OLUŞTURMA
// =====================================

function getTechnicianProfileInitials(firstName, lastName) {

    const firstInitial = firstName.trim().charAt(0);

    const lastInitial = lastName.trim().charAt(0);


    return (
        firstInitial + lastInitial
    ).toLocaleUpperCase("tr-TR");

}


// =====================================
// 7. KİŞİSEL BİLGİLERİ EKRANA YANSITMA
// =====================================

function updateTechnicianPersonalDisplay() {

    const firstName = technicianProfileData.firstName;

    const lastName = technicianProfileData.lastName;


    const fullName = firstName + " " + lastName;


    const initials = getTechnicianProfileInitials(
        firstName,
        lastName
    );


    // Profilim Bölümü

    technicianProfileFullName.textContent = fullName;

    technicianProfileAvatar.textContent = initials;


    // Üst Menü Kullanıcı Adı

    const topbarUserName = document.querySelector(
        "#userName"
    );

    if (topbarUserName) {

        topbarUserName.textContent = fullName;

    }


    // Üst Menü Avatarı

    const topbarAvatar = document.querySelector(
        ".topbar .user-avatar"
    );

    if (topbarAvatar) {

        topbarAvatar.textContent = initials;

    }


    // Genel Bakış Karşılama Mesajı

    const welcomeUserName = document.querySelector(
        "#welcomeName"
    );

    if (welcomeUserName) {

        welcomeUserName.textContent = firstName;

    }

}


// =====================================
// 8. TELEFON NUMARASI DOĞRULAMA
// =====================================

function isValidTechnicianPhone(phone) {

    const cleanedPhone = phone.replace(
        /[\s()-]/g,
        ""
    );


    const phonePattern = /^(?:\+90|90|0)?5[0-9]{9}$/;


    return phonePattern.test(cleanedPhone);

}


// =====================================
// 9. KİŞİSEL BİLGİLERİ KAYDETME
// =====================================

technicianPersonalForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        const firstName = technicianFirstName.value.trim();

        const lastName = technicianLastName.value.trim();

        const email = technicianEmail.value.trim();

        const phone = technicianPhone.value.trim();


        // Ad Kontrolü

        if (
            firstName.length < 2 ||
            firstName.length > 50
        ) {

            showTechnicianProfileMessage(

                technicianPersonalMessage,

                "Lütfen geçerli bir ad giriniz.",

                "error"

            );

            technicianFirstName.focus();

            return;

        }


        // Soyad Kontrolü

        if (
            lastName.length < 2 ||
            lastName.length > 50
        ) {

            showTechnicianProfileMessage(

                technicianPersonalMessage,

                "Lütfen geçerli bir soyad giriniz.",

                "error"

            );

            technicianLastName.focus();

            return;

        }


        // E-posta Kontrolü

        if (
            !email ||
            !technicianEmail.checkValidity()
        ) {

            showTechnicianProfileMessage(

                technicianPersonalMessage,

                "Lütfen geçerli bir e-posta adresi giriniz.",

                "error"

            );

            technicianEmail.focus();

            return;

        }


        // Telefon Kontrolü

        if (!isValidTechnicianPhone(phone)) {

            showTechnicianProfileMessage(

                technicianPersonalMessage,

                "Lütfen geçerli bir Türkiye cep telefonu numarası giriniz.",

                "error"

            );

            technicianPhone.focus();

            return;

        }


        // Profil Verilerini Güncelle

        technicianProfileData.firstName = firstName;

        technicianProfileData.lastName = lastName;

        technicianProfileData.email = email;

        technicianProfileData.phone = phone;


        // Formdaki Boşlukları Temizle

        technicianFirstName.value = firstName;

        technicianLastName.value = lastName;

        technicianEmail.value = email;

        technicianPhone.value = phone;


        // Diğer Bölümleri Güncelle

        updateTechnicianPersonalDisplay();


        // Başarı Mesajı

        showTechnicianProfileMessage(

            technicianPersonalMessage,

            "Örnek kişisel bilgileriniz başarıyla güncellendi.",

            "success"

        );

    }
);


// Form Değiştiğinde Mesajı Temizle

technicianPersonalForm.addEventListener(
    "input",
    function () {

        clearTechnicianProfileMessage(
            technicianPersonalMessage
        );

    }
);


// =====================================
// 10. UZMANLIK ALANLARI
// =====================================

const technicianSpecialtyLabels = {

    water: "Su Tesisatı Uzmanı",

    drain: "Tıkanıklık Açma Uzmanı",

    heating: "Isıtma Sistemleri Uzmanı",

    bathroom: "Banyo Tesisatı Uzmanı",

    kitchen: "Mutfak Tesisatı Uzmanı",

    emergency: "Acil Tesisat Hizmetleri Uzmanı"

};


// =====================================
// 11. MESLEKİ BİLGİLERİ EKRANA YANSITMA
// =====================================

function updateTechnicianProfessionalDisplay() {

    technicianProfileSpecialty.textContent =

        technicianSpecialtyLabels[
            technicianProfileData.specialty
        ] || "Tesisat Uzmanı";


    technicianProfileExperience.textContent =

        technicianProfileData.experience + " yıl";

}


// =====================================
// 12. HAKKIMDA KARAKTER SAYACI
// =====================================

function updateTechnicianAboutCounter() {

    technicianAboutCount.textContent =

        technicianAbout.value.length + " / 500";

}


technicianAbout.addEventListener(

    "input",

    updateTechnicianAboutCounter

);


// =====================================
// 13. MESLEKİ BİLGİLERİ KAYDETME
// =====================================

technicianProfessionalForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        const specialty = technicianSpecialty.value;

        const experience = Number(
            technicianExperience.value
        );

        const serviceArea =
            technicianServiceArea.value.trim();

        const about = technicianAbout.value.trim();


        // Uzmanlık Alanı Kontrolü

        if (
            !specialty ||
            !Object.hasOwn(
                technicianSpecialtyLabels,
                specialty
            )
        ) {

            showTechnicianProfileMessage(

                technicianProfessionalMessage,

                "Lütfen geçerli bir uzmanlık alanı seçiniz.",

                "error"

            );

            technicianSpecialty.focus();

            return;

        }


        // Deneyim Yılı Kontrolü

        if (

            technicianExperience.value.trim() === "" ||

            !Number.isInteger(experience) ||

            experience < 0 ||

            experience > 70

        ) {

            showTechnicianProfileMessage(

                technicianProfessionalMessage,

                "Deneyim yılı 0 ile 70 arasında bir tam sayı olmalıdır.",

                "error"

            );

            technicianExperience.focus();

            return;

        }


        // Hizmet Bölgesi Kontrolü

        if (
            serviceArea.length < 3 ||
            serviceArea.length > 150
        ) {

            showTechnicianProfileMessage(

                technicianProfessionalMessage,

                "Lütfen geçerli bir hizmet bölgesi giriniz.",

                "error"

            );

            technicianServiceArea.focus();

            return;

        }


        // Hakkımda Alanı Kontrolü

        if (about.length > 500) {

            showTechnicianProfileMessage(

                technicianProfessionalMessage,

                "Hakkımda alanı en fazla 500 karakter olabilir.",

                "error"

            );

            technicianAbout.focus();

            return;

        }


        // Mesleki Verileri Güncelle

        technicianProfileData.specialty = specialty;

        technicianProfileData.experience = experience;

        technicianProfileData.serviceArea = serviceArea;

        technicianProfileData.about = about;


        technicianServiceArea.value = serviceArea;

        technicianAbout.value = about;


        // Profil Özetini Güncelle

        updateTechnicianProfessionalDisplay();

        updateTechnicianAboutCounter();


        // Başarı Mesajı

        showTechnicianProfileMessage(

            technicianProfessionalMessage,

            "Örnek mesleki bilgileriniz başarıyla güncellendi.",

            "success"

        );

    }
);


technicianProfessionalForm.addEventListener(
    "input",
    function () {

        clearTechnicianProfileMessage(
            technicianProfessionalMessage
        );

    }
);


// =====================================
// 14. PROFİL İSTATİSTİKLERİNİ GÜNCELLEME
// =====================================

function updateTechnicianProfileStats() {


    // Ortalama Değerlendirme Puanı

    const averageRating =
        calculateTechnicianAverageRating();


    technicianProfileRating.textContent =

        technicianReviews.length > 0

        ? formatTechnicianReviewRating(averageRating) + " / 5"

        : "Henüz puan yok";


    // Tamamlanan İş Sayısı

    const completedJobs = technicianAppointments.filter(

        function (appointment) {

            return appointment.status === "completed";

        }

    ).length;


    technicianProfileCompletedJobs.textContent =
        completedJobs;

}


// =====================================
// 15. USTA ONAY DURUMU
// =====================================

function updateTechnicianVerificationDisplay() {

    const verificationBadge = document.querySelector(
        ".technician-profile-verified"
    );

    const overviewVerificationBadge = document.querySelector(
        "#overview .verification-badge"
    );


    const status = technicianProfileData.verificationStatus;


    const verificationLabels = {

        approved: "Onaylı Usta",

        pending: "Onay Bekliyor",

        rejected: "Reddedildi"

    };


    const verificationIcons = {

        approved: "fa-shield-halved",

        pending: "fa-clock",

        rejected: "fa-circle-xmark"

    };


    const safeStatus = Object.hasOwn(
        verificationLabels,
        status
    ) ? status : "pending";


    const badges = [
        verificationBadge,
        overviewVerificationBadge
    ];


    badges.forEach(function (badge) {

        if (!badge) {

            return;

        }


        badge.classList.remove("pending", "rejected");


        if (safeStatus !== "approved") {

            badge.classList.add(safeStatus);

        }


        const icon = document.createElement("i");

        icon.className =
            "fa-solid " + verificationIcons[safeStatus];

        icon.setAttribute("aria-hidden", "true");


        badge.replaceChildren(

            icon,

            document.createTextNode(
                " " + verificationLabels[safeStatus]
            )

        );

    });

}


// =====================================
// 16. ŞİFRE DEĞİŞTİRME FORMU
// =====================================

const technicianPasswordForm = document.querySelector(
    "#technicianPasswordForm"
);

const technicianCurrentPassword = document.querySelector(
    "#technicianCurrentPassword"
);

const technicianNewPassword = document.querySelector(
    "#technicianNewPassword"
);

const technicianConfirmPassword = document.querySelector(
    "#technicianConfirmPassword"
);

const technicianPasswordMessage = document.querySelector(
    "#technicianPasswordMessage"
);

const technicianPasswordToggleButtons = document.querySelectorAll(
    ".technician-password-toggle"
);


// =====================================
// 17. ŞİFRE GÖSTERME VE GİZLEME
// =====================================

function setTechnicianPasswordVisibility(button, isVisible) {

    const targetId = button.dataset.target;

    const passwordInput = document.getElementById(
        targetId
    );


    if (!passwordInput) {

        return;

    }


    passwordInput.type = isVisible
        ? "text"
        : "password";


    const icon = button.querySelector("i");


    icon.classList.toggle(
        "fa-eye",
        !isVisible
    );

    icon.classList.toggle(
        "fa-eye-slash",
        isVisible
    );


    button.setAttribute(
        "aria-pressed",
        String(isVisible)
    );


    button.setAttribute(

        "aria-label",

        isVisible
            ? "Şifreyi gizle"
            : "Şifreyi göster"

    );

}


technicianPasswordToggleButtons.forEach(
    function (button) {

        button.addEventListener("click", function () {

            const passwordInput = document.getElementById(
                button.dataset.target
            );


            if (!passwordInput) {

                return;

            }


            const isVisible =
                passwordInput.type === "password";


            setTechnicianPasswordVisibility(
                button,
                isVisible
            );

        });

    }
);


// =====================================
// 18. ŞİFRE GÖRÜNÜMLERİNİ SIFIRLAMA
// =====================================

function resetTechnicianPasswordVisibility() {

    technicianPasswordToggleButtons.forEach(
        function (button) {

            setTechnicianPasswordVisibility(
                button,
                false
            );

        }
    );

}


// =====================================
// 19. ŞİFRE DEĞİŞTİRME DOĞRULAMASI
// =====================================

technicianPasswordForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        const currentPassword =
            technicianCurrentPassword.value;

        const newPassword =
            technicianNewPassword.value;

        const confirmPassword =
            technicianConfirmPassword.value;


        // Boş Alan Kontrolü

        if (

            !currentPassword ||

            !newPassword ||

            !confirmPassword

        ) {

            showTechnicianProfileMessage(

                technicianPasswordMessage,

                "Lütfen bütün şifre alanlarını doldurunuz.",

                "error"

            );

            return;

        }


        // Minimum Karakter Kontrolü

        if (

            newPassword.length < 8 ||

            !newPassword.trim()

        ) {

            showTechnicianProfileMessage(

                technicianPasswordMessage,

                "Yeni şifreniz en az 8 karakter olmalıdır.",

                "error"

            );

            technicianNewPassword.focus();

            return;

        }


        // Yeni Şifrelerin Eşleşme Kontrolü

        if (newPassword !== confirmPassword) {

            showTechnicianProfileMessage(

                technicianPasswordMessage,

                "Yeni şifreler birbiriyle eşleşmiyor.",

                "error"

            );

            technicianConfirmPassword.focus();

            return;

        }


        // Eski ve Yeni Şifre Kontrolü

        if (currentPassword === newPassword) {

            showTechnicianProfileMessage(

                technicianPasswordMessage,

                "Yeni şifreniz mevcut şifrenizden farklı olmalıdır.",

                "error"

            );

            technicianNewPassword.focus();

            return;

        }


        // DEMO:
        // Gerçek şifre değiştirme işlemi yapılmaz.
        // Mevcut şifrenin doğrulanması backend görevidir.


        technicianPasswordForm.reset();

        resetTechnicianPasswordVisibility();


        showTechnicianProfileMessage(

            technicianPasswordMessage,

            "Şifre formu doğrulandı. Gerçek şifre değiştirme işlemi backend bağlantısından sonra yapılacaktır.",

            "success"

        );

    }
);


technicianPasswordForm.addEventListener(
    "input",
    function () {

        clearTechnicianProfileMessage(
            technicianPasswordMessage
        );

    }
);


// =====================================
// 20. BAŞLANGIÇ İŞLEMLERİ
// =====================================

updateTechnicianPersonalDisplay();

updateTechnicianProfessionalDisplay();

updateTechnicianAboutCounter();

updateTechnicianProfileStats();

updateTechnicianVerificationDisplay();

resetTechnicianPasswordVisibility();
