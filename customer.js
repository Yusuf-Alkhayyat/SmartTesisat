// Mobil Sidebar Kontrolü
const sidebar = document.querySelector(".sidebar");

const sidebarToggle = document.querySelector("#sidebarToggle");

const sidebarOverlay = document.querySelector("#sidebarOverlay");

function openSidebar() {

    sidebar.classList.add("active");

    sidebarOverlay.classList.add("active");

    sidebarToggle.setAttribute("aria-expanded", "true");

    sidebarToggle.setAttribute("aria-label", "Menüyü kapat");

}

function closeSidebar() {

    sidebar.classList.remove("active");

    sidebarOverlay.classList.remove("active");

    sidebarToggle.setAttribute("aria-expanded", "false");

    sidebarToggle.setAttribute("aria-label", "Menüyü aç");

}

sidebarToggle.addEventListener("click", function () {

    if (sidebar.classList.contains("active")) {

        closeSidebar();

    } else {

        openSidebar();

    }

});

sidebarOverlay.addEventListener("click", closeSidebar);

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        closeSidebar();

    }

});

// Dinamik Menü Geçişleri
const navItems = document.querySelectorAll(
    ".nav-item[data-section]"
);

const dashboardSections = document.querySelectorAll(
    ".dashboard-section"
);

const pageTitle = document.querySelector("#pageTitle");

const sectionButtons = document.querySelectorAll(
    "[data-section]"
);

const sectionTitles = {
    "overview": "Genel Bakış",
    "create-request": "Talep Oluştur",
    "requests": "Taleplerim",
    "offers": "Gelen Teklifler",
    "appointments": "Randevularım",
    "reviews": "Değerlendirmeler",
    "profile": "Profilim"
};

function showSection(sectionId) {

    const targetSection = document.getElementById(sectionId);

    if (!targetSection) {
        return;
    }

    dashboardSections.forEach(function (section) {

        section.classList.remove("active");

    });

    navItems.forEach(function (item) {

        item.classList.remove("active");

    });

    targetSection.classList.add("active");

    const activeNav = document.querySelector(
        `.nav-item[data-section="${sectionId}"]`
    );

    if (activeNav) {

        activeNav.classList.add("active");

    }

    pageTitle.textContent = sectionTitles[sectionId];

    closeSidebar();

    window.scrollTo(0, 0);

}

sectionButtons.forEach(function (button) {

    button.addEventListener("click", function (event) {

        event.preventDefault();

        const sectionId = button.dataset.section;

        showSection(sectionId);

    });

});


// Bildirim Paneli Kontrolü
const notificationBtn = document.querySelector("#notificationBtn");

const notificationPanel = document.querySelector("#notificationPanel");

const markReadBtn = document.querySelector("#markReadBtn");

const notificationCount = document.querySelector(".notification-count");

const notificationItems = document.querySelectorAll(".notification-item");

notificationBtn.setAttribute("aria-expanded", "false");

notificationBtn.addEventListener("click", function () {

    notificationPanel.classList.toggle("active");

    notificationBtn.setAttribute(
        "aria-expanded",
        notificationPanel.classList.contains("active")
    );

});

document.addEventListener("click", function (event) {

    if (!notificationPanel.contains(event.target) &&
        !notificationBtn.contains(event.target)) {

        notificationPanel.classList.remove("active");

        notificationBtn.setAttribute("aria-expanded", "false");

    }

});

markReadBtn.addEventListener("click", function () {

    notificationItems.forEach(function (item) {

        item.classList.remove("unread");

    });

    notificationCount.textContent = "0";

    notificationCount.style.display = "none";

});

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        notificationPanel.classList.remove("active");

        notificationBtn.setAttribute("aria-expanded", "false");

    }

});


// Çıkış İşlemleri
const logoutBtn = document.querySelector("#logoutBtn");

const logoutModal = document.querySelector("#logoutModal");

const cancelLogoutBtn = document.querySelector("#cancelLogoutBtn");

const confirmLogoutBtn = document.querySelector("#confirmLogoutBtn");

logoutBtn.addEventListener("click", function () {

    closeSidebar();

    logoutModal.classList.add("active");

    cancelLogoutBtn.focus();

});

cancelLogoutBtn.addEventListener("click", function () {

    logoutModal.classList.remove("active");

});

confirmLogoutBtn.addEventListener("click", function () {

    window.location.replace("login.html");

});

logoutModal.addEventListener("click", function (event) {

    if (event.target === logoutModal) {

        logoutModal.classList.remove("active");

    }

});

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        logoutModal.classList.remove("active");

    }

});



// =====================================
// TALEP OLUŞTUR - JAVASCRIPT İŞLEMLERİ
// =====================================


// 1. HTML Elemanlarının Seçilmesi

const requestForm = document.querySelector("#requestForm");
const serviceCategory = document.querySelector("#serviceCategory");
const requestTitle = document.querySelector("#requestTitle");
const requestDescription = document.querySelector("#requestDescription");
const serviceAddress = document.querySelector("#serviceAddress");

const descriptionCount = document.querySelector("#descriptionCount");

const requestPhoto = document.querySelector("#requestPhoto");
const photoPreview = document.querySelector("#photoPreview");
const previewImage = document.querySelector("#previewImage");
const removePhotoBtn = document.querySelector("#removePhotoBtn");
const uploadError = document.querySelector("#uploadError");

let photoUrl = null;


// 2. Karakter Sayacı

function updateCharacterCount() {

    const characterLength = requestDescription.value.length;

    descriptionCount.textContent = characterLength + " / 1000";

    if (characterLength >= 20) {

        descriptionCount.style.color = "#16a34a";

    } else {

        descriptionCount.style.color = "#64748b";

    }

}

requestDescription.addEventListener("input", updateCharacterCount);


// 3. Fotoğraf Önizlemesini Temizleme

function clearPhoto() {

    requestPhoto.value = "";

    previewImage.removeAttribute("src");

    photoPreview.classList.remove("active");

    uploadError.textContent = "";

    if (photoUrl) {

        URL.revokeObjectURL(photoUrl);

        photoUrl = null;

    }

}


// 4. Fotoğraf Seçme ve Kontrol Etme

requestPhoto.addEventListener("change", function () {

    const file = requestPhoto.files[0];

    uploadError.textContent = "";

    if (!file) {

        clearPhoto();

        return;

    }

    const allowedTypes = ["image/jpeg", "image/png"];

    const maxSize = 5 * 1024 * 1024;


    // Dosya türü kontrolü

    if (!allowedTypes.includes(file.type)) {

        clearPhoto();

        uploadError.textContent =
            "Lütfen JPG, JPEG veya PNG formatında bir fotoğraf seçiniz.";

        return;

    }


    // Dosya boyutu kontrolü

    if (file.size > maxSize) {

        clearPhoto();

        uploadError.textContent =
            "Fotoğraf boyutu 5 MB'dan büyük olamaz.";

        return;

    }


    // Önceki fotoğrafın URL adresini temizleme

    if (photoUrl) {

        URL.revokeObjectURL(photoUrl);

    }


    // Fotoğraf önizlemesi

    photoUrl = URL.createObjectURL(file);

    previewImage.src = photoUrl;

    photoPreview.classList.add("active");

});


// 5. Fotoğrafı Kaldırma

removePhotoBtn.addEventListener("click", function () {

    clearPhoto();

});


// 6. Formu Temizleme

requestForm.addEventListener("reset", function () {

    clearPhoto();

    descriptionCount.textContent = "0 / 1000";

    descriptionCount.style.color = "#64748b";

});


// 7. Form Gönderme İşlemi

requestForm.addEventListener("submit", function (event) {

    event.preventDefault();


    // Form verilerinin alınması

    const category = serviceCategory.value;

    const title = requestTitle.value.trim();

    const description = requestDescription.value.trim();

    const address = serviceAddress.value.trim();


    // Hizmet kategorisi kontrolü

    if (category === "") {

        alert("Lütfen hizmet kategorisini seçiniz.");

        serviceCategory.focus();

        return;

    }


    // Talep başlığı kontrolü

    if (title.length < 5) {

        alert("Talep başlığı en az 5 karakter olmalıdır.");

        requestTitle.focus();

        return;

    }


    // Talep açıklaması kontrolü

    if (description.length < 20) {

        alert("Talep açıklaması en az 20 karakter olmalıdır.");

        requestDescription.focus();

        return;

    }


    // Hizmet adresi kontrolü

    if (address.length < 10) {

        alert("Hizmet adresi en az 10 karakter olmalıdır.");

        serviceAddress.focus();

        return;

    }


    // Genel form kontrolü

    if (!requestForm.reportValidity()) {

        return;

    }


    // Backend bağlantısı kurulana kadar örnek işlem

    alert(
        "Form kontrolü başarılı! Talep gönderme sistemi henüz aktif değil."
    );

});


// 8. Başlangıç Durumu

updateCharacterCount();



// =====================================
// TALEPLERİM - JAVASCRIPT İŞLEMLERİ
// =====================================


// 1. HTML Elemanlarının Seçilmesi

const requestList = document.querySelector("#requestList");
const requestSearch = document.querySelector("#requestSearch");
const requestSort = document.querySelector("#requestSort");

const filterButtons = document.querySelectorAll(".filter-btn");

const requestResultCount = document.querySelector("#requestResultCount");
const emptyRequests = document.querySelector("#emptyRequests");
const resetFilterBtn = document.querySelector("#resetFilterBtn");

let currentFilter = "all";


// 2. Arama, Filtreleme ve Sıralama

function filterRequests() {

    const searchText = requestSearch.value
        .trim()
        .toLocaleLowerCase("tr-TR");

    const requestCards = Array.from(
        requestList.querySelectorAll(".request-card")
    );

    let visibleCount = 0;


    requestCards.forEach(function (card) {

        const title = card.querySelector("h3")
            .textContent.toLocaleLowerCase("tr-TR");

        const requestId = card.dataset.id
            .toLocaleLowerCase("tr-TR");

        const status = card.dataset.status;


        const matchesSearch =
            title.includes(searchText) ||
            requestId.includes(searchText) ||
            ("#" + requestId).includes(searchText);


        const matchesFilter =
            currentFilter === "all" ||
            status === currentFilter;


        const isVisible =
            matchesSearch && matchesFilter;


        card.hidden = !isVisible;


        if (isVisible) {

            visibleCount++;

        }

    });


    // Tarihe göre sıralama

    requestCards.sort(function (a, b) {

        const dateA = new Date(a.dataset.date);
        const dateB = new Date(b.dataset.date);

        if (requestSort.value === "oldest") {

            return dateA - dateB;

        }

        return dateB - dateA;

    });


    requestCards.forEach(function (card) {

        requestList.insertBefore(card, emptyRequests);

    });


    // Sonuç sayısını güncelleme

    requestResultCount.textContent =
        visibleCount + " talep bulundu";


    // Talep bulunamadı alanı

    emptyRequests.hidden = visibleCount !== 0;

}


// 3. Arama İşlemi

requestSearch.addEventListener("input", filterRequests);


// 4. Filtre Butonları

filterButtons.forEach(function (button) {

    button.setAttribute(
        "aria-pressed",
        button.dataset.filter === currentFilter
    );

    button.addEventListener("click", function () {

        currentFilter = button.dataset.filter;

        filterButtons.forEach(function (item) {

            item.classList.remove("active");
            item.setAttribute("aria-pressed", "false");

        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        filterRequests();

    });

});


// 5. Sıralama İşlemi

requestSort.addEventListener("change", filterRequests);


// 6. Filtreleri Temizleme

resetFilterBtn.addEventListener("click", function () {

    requestSearch.value = "";

    requestSort.value = "newest";

    currentFilter = "all";


    filterButtons.forEach(function (button) {

        const isActive = button.dataset.filter === "all";

        button.classList.toggle("active", isActive);

        button.setAttribute("aria-pressed", isActive);

    });


    filterRequests();

});


// =====================================
// TALEP DETAY PENCERESİ
// =====================================


// 7. Modal Elemanlarının Seçilmesi

const requestDetailModal =
    document.querySelector("#requestDetailModal");

const closeDetailBtn =
    document.querySelector("#closeDetailBtn");

const detailCloseBtn =
    document.querySelector("#detailCloseBtn");

const viewOffersBtn =
    document.querySelector("#viewOffersBtn");

const detailRequestId =
    document.querySelector("#detailRequestId");

const detailModalTitle =
    document.querySelector("#detailModalTitle");

const detailCategory =
    document.querySelector("#detailCategory");

const detailDate =
    document.querySelector("#detailDate");

const detailStatus =
    document.querySelector("#detailStatus");

const detailOffers =
    document.querySelector("#detailOffers");

const detailDescription =
    document.querySelector("#detailDescription");

const detailAddress =
    document.querySelector("#detailAddress");

const detailPhotoArea =
    document.querySelector("#detailPhotoArea");

const detailPhoto =
    document.querySelector("#detailPhoto");

let selectedRequestId = null;

let previousDetailFocus = null;

let previousBodyOverflow = "";


// 8. Detay Penceresini Açma

function openRequestDetail(requestId) {

    const cards = Array.from(
        requestList.querySelectorAll(".request-card")
    );

    const card = cards.find(function (item) {

        return item.dataset.id === requestId;

    });


    if (!card) {

        return;

    }


    selectedRequestId = requestId;


    // Kart içerisindeki bilgileri alma

    const title = card.querySelector("h3").textContent;

    const category = card.querySelector(
        ".request-card-info p"
    ).textContent;

    const description = card.querySelector(
        ".request-card-description p"
    ).textContent.trim();

    const status = card.querySelector(
        ".status-badge"
    ).textContent.trim();

    const metaItems = card.querySelectorAll(
        ".request-meta span"
    );


    // Modal bilgilerini güncelleme

    detailRequestId.textContent = "#" + requestId;

    detailModalTitle.textContent = title;

    detailCategory.textContent = category;

    detailDate.textContent =
        metaItems[0].textContent.trim();

    detailOffers.textContent =
        metaItems[1].textContent.trim();

    detailStatus.textContent = status;

    detailDescription.textContent = description;


    // Backend bağlantısı kurulana kadar örnek adres

    detailAddress.textContent =
        card.dataset.address || "Örnek hizmet adresi";


    // Fotoğraf kontrolü

    if (card.dataset.photo) {

        detailPhoto.src = card.dataset.photo;

        detailPhotoArea.hidden = false;

    } else {

        detailPhoto.removeAttribute("src");

        detailPhotoArea.hidden = true;

    }


    // Önceki odaklanan elemanı kaydetme

    previousDetailFocus = document.activeElement;


    // Modalı gösterme

    previousBodyOverflow = document.body.style.overflow;

    requestDetailModal.classList.add("active");

    document.body.style.overflow = "hidden";

    closeDetailBtn.focus();

}


// 9. Detay Penceresini Kapatma

function closeRequestDetail(restoreFocus = true) {

    if (!requestDetailModal.classList.contains("active")) {

        return;

    }

    requestDetailModal.classList.remove("active");

    document.body.style.overflow = previousBodyOverflow;

    selectedRequestId = null;


    if (restoreFocus && previousDetailFocus) {

        previousDetailFocus.focus();

    }

}


// 10. Detay Butonlarına Tıklama

requestList.addEventListener("click", function (event) {

    const button = event.target.closest(
        ".request-detail-btn"
    );


    if (!button) {

        return;

    }


    const requestId = button.dataset.requestId;

    openRequestDetail(requestId);

});


// 11. Kapatma Butonları

closeDetailBtn.addEventListener("click", function () {

    closeRequestDetail();

});

detailCloseBtn.addEventListener("click", function () {

    closeRequestDetail();

});


// 12. Modal Dışına Tıklama

requestDetailModal.addEventListener("click", function (event) {

    if (event.target === requestDetailModal) {

        closeRequestDetail();

    }

});


// 13. Klavye Kontrolleri

document.addEventListener("keydown", function (event) {

    if (!requestDetailModal.classList.contains("active")) {

        return;

    }


    if (event.key === "Escape") {

        closeRequestDetail();

    }


    // Tab tuşuyla modal dışına çıkılmasını engelleme

    if (event.key === "Tab") {

        const modalButtons = Array.from(
            requestDetailModal.querySelectorAll(
                "button:not([disabled])"
            )
        );

        const firstButton = modalButtons[0];

        const lastButton =
            modalButtons[modalButtons.length - 1];


        if (event.shiftKey &&
            document.activeElement === firstButton) {

            event.preventDefault();

            lastButton.focus();

        } else if (!event.shiftKey &&
                   document.activeElement === lastButton) {

            event.preventDefault();

            firstButton.focus();

        }

    }

});




// 15. Başlangıç Durumu

filterRequests();


// =====================================
// GELEN TEKLİFLER - JAVASCRIPT İŞLEMLERİ
// =====================================


// 1. HTML Elemanlarının Seçilmesi

const offerList = document.querySelector("#offerList");
const offerSearch = document.querySelector("#offerSearch");
const offerRequestFilter = document.querySelector("#offerRequestFilter");
const offerSort = document.querySelector("#offerSort");

const offerFilterButtons = document.querySelectorAll(".offer-filter-btn");

const offerResultCount = document.querySelector("#offerResultCount");
const emptyOffers = document.querySelector("#emptyOffers");
const resetOfferFilterBtn = document.querySelector("#resetOfferFilterBtn");

let currentOfferFilter = "all";


// =====================================
// TEKLİF İSTATİSTİKLERİ
// =====================================

const totalOfferCount = document.querySelector("#totalOfferCount");
const pendingOfferCount = document.querySelector("#pendingOfferCount");
const acceptedOfferCount = document.querySelector("#acceptedOfferCount");
const rejectedOfferCount = document.querySelector("#rejectedOfferCount");


// 2. İstatistikleri Güncelleme

function updateOfferStats() {

    const cards = Array.from(
        offerList.querySelectorAll(".offer-card")
    );

    totalOfferCount.textContent = cards.length;

    pendingOfferCount.textContent = cards.filter(function (card) {

        return card.dataset.status === "pending";

    }).length;

    acceptedOfferCount.textContent = cards.filter(function (card) {

        return card.dataset.status === "accepted";

    }).length;

    rejectedOfferCount.textContent = cards.filter(function (card) {

        return card.dataset.status === "rejected";

    }).length;

}


// =====================================
// ARAMA, FİLTRELEME VE SIRALAMA
// =====================================


// 3. Teklifleri Filtreleme

function filterOffers() {

    const searchText = offerSearch.value
        .trim()
        .toLocaleLowerCase("tr-TR");

    const selectedRequest = offerRequestFilter.value;

    const cards = Array.from(
        offerList.querySelectorAll(".offer-card")
    );

    let visibleCount = 0;


    cards.forEach(function (card) {

        const technicianName = card.querySelector(
            ".technician-info h3"
        ).textContent.trim().toLocaleLowerCase("tr-TR");

        const requestId = card.dataset.requestId;

        const offerId = card.dataset.offerId;

        const status = card.dataset.status;

        const requestName = card.querySelector(
            ".offer-request-id"
        ).textContent.toLocaleLowerCase("tr-TR");


        // Arama Kontrolü

        const matchesSearch =
            technicianName.includes(searchText) ||
            requestName.includes(searchText) ||
            requestId.toLocaleLowerCase("tr-TR").includes(searchText) ||
            offerId.toLocaleLowerCase("tr-TR").includes(searchText);


        // Hizmet Talebi Kontrolü

        const matchesRequest =
            selectedRequest === "all" ||
            requestId === selectedRequest;


        // Teklif Durumu Kontrolü

        const matchesStatus =
            currentOfferFilter === "all" ||
            status === currentOfferFilter;


        const isVisible =
            matchesSearch &&
            matchesRequest &&
            matchesStatus;


        card.hidden = !isVisible;


        if (isVisible) {

            visibleCount++;

        }

    });


    // Sıralama İşlemleri

    cards.sort(function (a, b) {

        const priceA = Number(a.dataset.price);
        const priceB = Number(b.dataset.price);

        const ratingA = Number(a.dataset.rating);
        const ratingB = Number(b.dataset.rating);

        const dateA = new Date(a.dataset.date);
        const dateB = new Date(b.dataset.date);


        switch (offerSort.value) {

            case "price-low":

                return priceA - priceB;

            case "price-high":

                return priceB - priceA;

            case "rating-high":

                return ratingB - ratingA;

            case "oldest":

                return dateA - dateB;

            default:

                return dateB - dateA;

        }

    });


    cards.forEach(function (card) {

        offerList.insertBefore(card, emptyOffers);

    });


    // Sonuç Sayacı

    offerResultCount.textContent =
        visibleCount + " teklif bulundu";


    // Teklif Bulunamadı Alanı

    emptyOffers.hidden = visibleCount !== 0;

}


// 4. Arama İşlemi

offerSearch.addEventListener("input", filterOffers);


// 5. Hizmet Talebi Filtresi

offerRequestFilter.addEventListener("change", filterOffers);


// 6. Durum Filtresini Güncelleme

function setOfferFilter(filter) {

    currentOfferFilter = filter;

    offerFilterButtons.forEach(function (button) {

        const isActive =
            button.dataset.offerFilter === filter;

        button.classList.toggle("active", isActive);

        button.setAttribute("aria-pressed", isActive);

    });

}


// 7. Filtre Butonları

offerFilterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        setOfferFilter(button.dataset.offerFilter);

        filterOffers();

    });

});


// 8. Sıralama İşlemi

offerSort.addEventListener("change", filterOffers);


// 9. Filtreleri Temizleme

resetOfferFilterBtn.addEventListener("click", function () {

    offerSearch.value = "";

    offerRequestFilter.value = "all";

    offerSort.value = "newest";

    setOfferFilter("all");

    filterOffers();

});


// =====================================
// TEKLİF ONAY PENCERESİ
// =====================================


// 10. Modal Elemanlarının Seçilmesi

const offerConfirmModal = document.querySelector("#offerConfirmModal");
const closeOfferModal = document.querySelector("#closeOfferModal");

const offerConfirmIcon = document.querySelector("#offerConfirmIcon");
const offerConfirmTitle = document.querySelector("#offerConfirmTitle");
const offerConfirmMessage = document.querySelector("#offerConfirmMessage");

const confirmRequestName = document.querySelector("#confirmRequestName");
const confirmTechnicianName = document.querySelector("#confirmTechnicianName");
const confirmOfferPrice = document.querySelector("#confirmOfferPrice");

const offerConfirmNoticeText = document.querySelector(
    "#offerConfirmNoticeText"
);

const cancelOfferAction = document.querySelector("#cancelOfferAction");
const confirmOfferAction = document.querySelector("#confirmOfferAction");

let selectedOfferId = null;

let selectedOfferAction = null;

let previousOfferFocus = null;

let previousOfferOverflow = "";


// 11. Teklif Kartını Bulma

function findOfferCard(offerId) {

    const cards = Array.from(
        offerList.querySelectorAll(".offer-card")
    );

    return cards.find(function (card) {

        return card.dataset.offerId === offerId;

    });

}


// 12. Onay Penceresini Açma

function openOfferConfirmation(offerId, action) {

    const card = findOfferCard(offerId);

    if (!card || card.dataset.status !== "pending") {

        return;

    }

    selectedOfferId = offerId;

    selectedOfferAction = action;


    // Teklif Bilgileri

    confirmRequestName.textContent = card.querySelector(
        ".offer-request-id"
    ).textContent.trim();

    confirmTechnicianName.textContent = card.querySelector(
        ".technician-info h3"
    ).textContent.trim();

    confirmOfferPrice.textContent = card.querySelector(
        ".offer-price h3"
    ).textContent.trim();


    // Kabul Etme Modu

    if (action === "accept") {

        offerConfirmModal.classList.remove("reject-mode");

        offerConfirmIcon.innerHTML =
            '<i class="fa-solid fa-circle-check"></i>';

        offerConfirmTitle.textContent =
            "Teklifi Kabul Et";

        offerConfirmMessage.textContent =
            "Bu teklifi kabul etmek istediğinizden emin misiniz?";

        offerConfirmNoticeText.textContent =
            "Bu teklifi kabul ettiğinizde aynı talebe ait diğer bekleyen teklifler reddedilecektir.";

        confirmOfferAction.innerHTML =
            '<i class="fa-solid fa-check"></i> Kabul Et';

    }


    // Reddetme Modu

    else {

        offerConfirmModal.classList.add("reject-mode");

        offerConfirmIcon.innerHTML =
            '<i class="fa-solid fa-circle-xmark"></i>';

        offerConfirmTitle.textContent =
            "Teklifi Reddet";

        offerConfirmMessage.textContent =
            "Bu teklifi reddetmek istediğinizden emin misiniz?";

        offerConfirmNoticeText.textContent =
            "Bu teklif reddedilen teklifler arasına taşınacaktır.";

        confirmOfferAction.innerHTML =
            '<i class="fa-solid fa-xmark"></i> Reddet';

    }


    // Modalı Gösterme

    previousOfferFocus = document.activeElement;

    previousOfferOverflow = document.body.style.overflow;

    offerConfirmModal.hidden = false;

    document.body.style.overflow = "hidden";

    cancelOfferAction.focus();

}


// 13. Onay Penceresini Kapatma

function closeOfferConfirmation(restoreFocus = true) {

    if (offerConfirmModal.hidden) {

        return;

    }

    offerConfirmModal.hidden = true;

    document.body.style.overflow = previousOfferOverflow;

    selectedOfferId = null;

    selectedOfferAction = null;


    if (restoreFocus && previousOfferFocus) {

        previousOfferFocus.focus();

    }

}


// =====================================
// TEKLİF KABUL VE REDDETME İŞLEMLERİ
// =====================================


// 14. Teklif Durumunu Güncelleme

function updateOfferStatus(card, status) {

    card.dataset.status = status;

    const statusBadge = card.querySelector(".offer-status");

    statusBadge.classList.remove(
        "pending",
        "accepted",
        "rejected"
    );

    statusBadge.classList.add(status);


    const statusLabels = {

        pending: "Bekliyor",

        accepted: "Kabul Edildi",

        rejected: "Reddedildi"

    };

    statusBadge.textContent = statusLabels[status];

}


// 15. Teklifi Kabul Etme

function acceptOffer(offerId) {

    const card = findOfferCard(offerId);

    if (!card || card.dataset.status !== "pending") {

        return false;

    }


    const requestId = card.dataset.requestId;

    const cards = Array.from(
        offerList.querySelectorAll(".offer-card")
    );


    // Aynı Talep İçin Kabul Edilmiş Teklif Kontrolü

    const alreadyAccepted = cards.some(function (item) {

        return item.dataset.requestId === requestId &&
               item.dataset.status === "accepted";

    });

    if (alreadyAccepted) {

        alert("Bu hizmet talebi için zaten bir teklif kabul edilmiş.");

        return false;

    }


    // Seçilen Teklifi Kabul Et

    updateOfferStatus(card, "accepted");


    // Aynı Talebe Ait Diğer Bekleyen Teklifleri Reddet

    cards.forEach(function (item) {

        if (
            item.dataset.requestId === requestId &&
            item.dataset.offerId !== offerId &&
            item.dataset.status === "pending"
        ) {

            updateOfferStatus(item, "rejected");

        }

    });

    return true;

}


// 16. Teklifi Reddetme

function rejectOffer(offerId) {

    const card = findOfferCard(offerId);

    if (!card || card.dataset.status !== "pending") {

        return false;

    }

    updateOfferStatus(card, "rejected");

    return true;

}


// 17. Teklif Kartlarının Butonları

offerList.addEventListener("click", function (event) {

    const acceptButton = event.target.closest(".accept-offer-btn");

    const rejectButton = event.target.closest(".reject-offer-btn");


    if (acceptButton) {

        openOfferConfirmation(
            acceptButton.dataset.offerId,
            "accept"
        );

    }


    if (rejectButton) {

        openOfferConfirmation(
            rejectButton.dataset.offerId,
            "reject"
        );

    }

});


// 18. Modal Onay Butonu

confirmOfferAction.addEventListener("click", function () {

    if (!selectedOfferId || !selectedOfferAction) {

        return;

    }

    let success = false;


    if (selectedOfferAction === "accept") {

        success = acceptOffer(selectedOfferId);

    } else {

        success = rejectOffer(selectedOfferId);

    }


    if (success) {

        closeOfferConfirmation(false);

        updateOfferStats();

        filterOffers();

        offerSearch.focus();

    }

});


// 19. Modal Kapatma Butonları

closeOfferModal.addEventListener("click", function () {

    closeOfferConfirmation();

});

cancelOfferAction.addEventListener("click", function () {

    closeOfferConfirmation();

});


// 20. Modal Dışına Tıklama

offerConfirmModal.addEventListener("click", function (event) {

    if (event.target === offerConfirmModal) {

        closeOfferConfirmation();

    }

});


// 21. Klavye Kontrolleri

document.addEventListener("keydown", function (event) {

    if (offerConfirmModal.hidden) {

        return;

    }


    if (event.key === "Escape") {

        closeOfferConfirmation();

    }


    // Tab Tuşu Kontrolü

    if (event.key === "Tab") {

        const buttons = Array.from(
            offerConfirmModal.querySelectorAll(
                "button:not([disabled])"
            )
        );

        const firstButton = buttons[0];

        const lastButton = buttons[buttons.length - 1];


        if (event.shiftKey &&
            document.activeElement === firstButton) {

            event.preventDefault();

            lastButton.focus();

        } else if (!event.shiftKey &&
                   document.activeElement === lastButton) {

            event.preventDefault();

            firstButton.focus();

        }

    }

});


// 22. Başlangıç Durumu

setOfferFilter("all");

updateOfferStats();

filterOffers();



viewOffersBtn.addEventListener("click", function () {

    const requestId = selectedRequestId;

    closeRequestDetail(false);

    showSection("offers");

    offerSearch.value = "";

    offerRequestFilter.value = requestId;

    // Talep filtrede bulunmuyorsa tümünü göster

    if (offerRequestFilter.value === "") {

        offerRequestFilter.value = "all";

    }

    offerSort.value = "newest";

    setOfferFilter("all");

    filterOffers();

    pageTitle.setAttribute("tabindex", "-1");

    pageTitle.focus();

});



// =====================================
// RANDEVULARIM - JAVASCRIPT İŞLEMLERİ
// =====================================


// 1. HTML Elemanlarının Seçilmesi

const appointmentList = document.querySelector("#appointmentList");

const appointmentSearch = document.querySelector("#appointmentSearch");

const appointmentSort = document.querySelector("#appointmentSort");

const appointmentFilterButtons = document.querySelectorAll(
    ".appointment-filter-btn"
);

const appointmentResultCount = document.querySelector("#appointmentResultCount");

const emptyAppointments = document.querySelector("#emptyAppointments");

const resetAppointmentFilterBtn = document.querySelector(
    "#resetAppointmentFilterBtn"
);

let currentAppointmentFilter = "all";


// =====================================
// RANDEVU İSTATİSTİKLERİ
// =====================================

const totalAppointmentCount = document.querySelector("#totalAppointmentCount");

const upcomingAppointmentCount = document.querySelector("#upcomingAppointmentCount");

const completedAppointmentCount = document.querySelector("#completedAppointmentCount");

const cancelledAppointmentCount = document.querySelector("#cancelledAppointmentCount");


// 2. İstatistikleri Güncelleme

function updateAppointmentStats() {

    const cards = Array.from(
        appointmentList.querySelectorAll(".appointment-card")
    );

    totalAppointmentCount.textContent = cards.length;


    upcomingAppointmentCount.textContent = cards.filter(function (card) {

        return card.dataset.status === "upcoming";

    }).length;


    completedAppointmentCount.textContent = cards.filter(function (card) {

        return card.dataset.status === "completed";

    }).length;


    cancelledAppointmentCount.textContent = cards.filter(function (card) {

        return card.dataset.status === "cancelled";

    }).length;

}


// =====================================
// ARAMA, FİLTRELEME VE SIRALAMA
// =====================================


// 3. Randevuları Filtreleme

function filterAppointments() {

    const searchText = appointmentSearch.value
        .trim()
        .toLocaleLowerCase("tr-TR");

    const cards = Array.from(
        appointmentList.querySelectorAll(".appointment-card")
    );

    let visibleCount = 0;


    cards.forEach(function (card) {

        const serviceName = card.querySelector(
            ".appointment-service-info h3"
        ).textContent.trim().toLocaleLowerCase("tr-TR");


        const technicianName = card.querySelector(
            ".appointment-service-info p"
        ).textContent.trim().toLocaleLowerCase("tr-TR");


        const appointmentId = card.dataset.appointmentId
            .toLocaleLowerCase("tr-TR");

        const requestId = card.dataset.requestId
            .toLocaleLowerCase("tr-TR");

        const status = card.dataset.status;


        // Arama Kontrolü

        const matchesSearch =
            serviceName.includes(searchText) ||
            technicianName.includes(searchText) ||
            appointmentId.includes(searchText) ||
            ("#" + appointmentId).includes(searchText) ||
            requestId.includes(searchText) ||
            ("#" + requestId).includes(searchText);


        // Durum Filtresi Kontrolü

        const matchesFilter =
            currentAppointmentFilter === "all" ||
            status === currentAppointmentFilter;


        const isVisible = matchesSearch && matchesFilter;

        card.hidden = !isVisible;


        if (isVisible) {

            visibleCount++;

        }

    });


    // Sıralama İşlemleri

    cards.sort(function (a, b) {

        const dateA = new Date(a.dataset.date);

        const dateB = new Date(b.dataset.date);

        const priceA = Number(a.dataset.price);

        const priceB = Number(b.dataset.price);


        switch (appointmentSort.value) {

            case "oldest":

                return dateA - dateB;


            case "price-low":

                return priceA - priceB;


            case "price-high":

                return priceB - priceA;


            default:

                return dateB - dateA;

        }

    });


    // Randevu Kartlarını Yeniden Sıralama

    cards.forEach(function (card) {

        appointmentList.appendChild(card);

    });

    appointmentList.appendChild(emptyAppointments);


    // Sonuç Sayısını Güncelleme

    appointmentResultCount.textContent =
        visibleCount + " randevu bulundu";


    // Randevu Bulunamadı Alanı

    emptyAppointments.hidden = visibleCount !== 0;

}


// 4. Arama İşlemi

appointmentSearch.addEventListener("input", filterAppointments);


// 5. Durum Filtresini Güncelleme

function setAppointmentFilter(filter) {

    currentAppointmentFilter = filter;


    appointmentFilterButtons.forEach(function (button) {

        const isActive =
            button.dataset.appointmentFilter === filter;

        button.classList.toggle("active", isActive);

        button.setAttribute("aria-pressed", isActive);

    });

}


// 6. Filtre Butonları

appointmentFilterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        setAppointmentFilter(
            button.dataset.appointmentFilter
        );

        filterAppointments();

    });

});


// 7. Sıralama İşlemi

appointmentSort.addEventListener("change", filterAppointments);


// 8. Filtreleri Temizleme

resetAppointmentFilterBtn.addEventListener("click", function () {

    appointmentSearch.value = "";

    appointmentSort.value = "newest";

    setAppointmentFilter("all");

    filterAppointments();

});


// =====================================
// RANDEVU BİLGİLERİNİ ALMA
// =====================================


// 9. Randevu Kartını Bulma

function findAppointmentCard(appointmentId) {

    const cards = Array.from(
        appointmentList.querySelectorAll(".appointment-card")
    );

    return cards.find(function (card) {

        return card.dataset.appointmentId === appointmentId;

    });

}


// 10. Tarih Formatlama

function formatAppointmentDate(dateValue) {

    const date = new Date(dateValue);

    return date.toLocaleDateString("tr-TR", {

        day: "numeric",

        month: "long",

        year: "numeric"

    });

}


// 11. Randevu Bilgilerini Alma

function getAppointmentData(card) {

    return {

        id: card.dataset.appointmentId,

        requestId: card.dataset.requestId,

        status: card.dataset.status,

        service: card.querySelector(
            ".appointment-service-info h3"
        ).textContent.trim(),

        technician: card.querySelector(
            ".appointment-service-info p"
        ).textContent.trim(),

        date: formatAppointmentDate(card.dataset.date),

        time: card.querySelector(
            ".appointment-time"
        ).textContent.trim(),

        price: card.querySelector(
            ".appointment-price h3"
        ).textContent.trim(),

        description: card.querySelector(
            ".appointment-description p"
        ).textContent.trim(),

        statusText: card.querySelector(
            ".appointment-status"
        ).textContent.trim(),

        address: card.dataset.address || "Adres bilgisi bulunamadı.",

        cancelReason: card.dataset.cancelReason || ""

    };

}


// =====================================
// RANDEVU DETAY PENCERESİ
// =====================================


// 12. Modal Elemanlarının Seçilmesi

const appointmentDetailModal = document.querySelector(
    "#appointmentDetailModal"
);

const closeAppointmentDetailBtn = document.querySelector(
    "#closeAppointmentDetailBtn"
);

const detailAppointmentId = document.querySelector(
    "#detailAppointmentId"
);

const appointmentDetailTitle = document.querySelector(
    "#appointmentDetailTitle"
);

const appointmentDetailRequest = document.querySelector(
    "#appointmentDetailRequest"
);

const appointmentDetailTechnician = document.querySelector(
    "#appointmentDetailTechnician"
);

const appointmentDetailDate = document.querySelector(
    "#appointmentDetailDate"
);

const appointmentDetailTime = document.querySelector(
    "#appointmentDetailTime"
);

const appointmentDetailStatus = document.querySelector(
    "#appointmentDetailStatus"
);

const appointmentDetailPrice = document.querySelector(
    "#appointmentDetailPrice"
);

const appointmentDetailDescription = document.querySelector(
    "#appointmentDetailDescription"
);

const appointmentDetailAddress = document.querySelector(
    "#appointmentDetailAddress"
);

const appointmentDetailClose = document.querySelector(
    "#appointmentDetailClose"
);

const appointmentDetailCancel = document.querySelector(
    "#appointmentDetailCancel"
);

const appointmentDetailReview = document.querySelector(
    "#appointmentDetailReview"
);


let selectedDetailAppointmentId = null;

let previousAppointmentDetailFocus = null;

let previousAppointmentDetailOverflow = "";


// 13. Randevu Detay Penceresini Açma

function openAppointmentDetail(appointmentId) {

    const card = findAppointmentCard(appointmentId);

    if (!card) {

        return;

    }


    selectedDetailAppointmentId = appointmentId;

    const data = getAppointmentData(card);


    // Randevu Bilgilerini Güncelleme

    detailAppointmentId.textContent = "#" + data.id;

    appointmentDetailTitle.textContent = data.service;

    appointmentDetailRequest.textContent = "#" + data.requestId;

    appointmentDetailTechnician.textContent = data.technician;

    appointmentDetailDate.textContent = data.date;

    appointmentDetailTime.textContent = data.time;

    appointmentDetailStatus.textContent = data.statusText;

    appointmentDetailPrice.textContent = data.price;

    appointmentDetailDescription.textContent = data.description;

    appointmentDetailAddress.textContent = data.address;


    // İptal Nedeni Kontrolü

    if (data.status === "cancelled" && data.cancelReason) {

        appointmentDetailDescription.textContent +=
            "\nİptal nedeni: " + data.cancelReason;

    }


    // Duruma Göre Butonları Gösterme

    appointmentDetailCancel.hidden =
        data.status !== "upcoming";

    appointmentDetailReview.hidden =
    data.status !== "completed" ||
    card.dataset.reviewed === "true";


    // Modalı Gösterme

    previousAppointmentDetailFocus = document.activeElement;

    previousAppointmentDetailOverflow =
        document.body.style.overflow;

    appointmentDetailModal.hidden = false;

    document.body.style.overflow = "hidden";

    closeAppointmentDetailBtn.focus();

}


// 14. Detay Penceresini Kapatma

function closeAppointmentDetail(restoreFocus = true) {

    if (appointmentDetailModal.hidden) {

        return;

    }

    appointmentDetailModal.hidden = true;

    document.body.style.overflow =
        previousAppointmentDetailOverflow;

    selectedDetailAppointmentId = null;


    if (restoreFocus && previousAppointmentDetailFocus) {

        previousAppointmentDetailFocus.focus();

    }

}


// 15. Detay Penceresi Kapatma Butonları

closeAppointmentDetailBtn.addEventListener("click", function () {

    closeAppointmentDetail();

});


appointmentDetailClose.addEventListener("click", function () {

    closeAppointmentDetail();

});


// 16. Modal Dışına Tıklama

appointmentDetailModal.addEventListener("click", function (event) {

    if (event.target === appointmentDetailModal) {

        closeAppointmentDetail();

    }

});


// =====================================
// RANDEVU İPTAL ONAY PENCERESİ
// =====================================


// 17. Modal Elemanlarının Seçilmesi

const appointmentCancelModal = document.querySelector(
    "#appointmentCancelModal"
);

const closeAppointmentCancelBtn = document.querySelector(
    "#closeAppointmentCancelBtn"
);

const cancelAppointmentService = document.querySelector(
    "#cancelAppointmentService"
);

const cancelAppointmentTechnician = document.querySelector(
    "#cancelAppointmentTechnician"
);

const cancelAppointmentDate = document.querySelector(
    "#cancelAppointmentDate"
);

const appointmentCancelReason = document.querySelector(
    "#appointmentCancelReason"
);

const abortAppointmentCancel = document.querySelector(
    "#abortAppointmentCancel"
);

const confirmAppointmentCancel = document.querySelector(
    "#confirmAppointmentCancel"
);


let selectedCancelAppointmentId = null;

let previousAppointmentCancelFocus = null;

let previousAppointmentCancelOverflow = "";


// 18. İptal Onay Penceresini Açma

function openAppointmentCancellation(appointmentId) {

    const card = findAppointmentCard(appointmentId);

    if (!card || card.dataset.status !== "upcoming") {

        return;

    }


    selectedCancelAppointmentId = appointmentId;

    const data = getAppointmentData(card);


    // Randevu Özetini Güncelleme

    cancelAppointmentService.textContent = data.service;

    cancelAppointmentTechnician.textContent = data.technician;

    cancelAppointmentDate.textContent =
        data.date + " - " + data.time;


    // Önceki İptal Nedenini Temizleme

    appointmentCancelReason.value = "";


    // Modalı Gösterme

    previousAppointmentCancelFocus = document.activeElement;

    previousAppointmentCancelOverflow =
        document.body.style.overflow;

    appointmentCancelModal.hidden = false;

    document.body.style.overflow = "hidden";

    abortAppointmentCancel.focus();

}


// 19. İptal Onay Penceresini Kapatma

function closeAppointmentCancellation(restoreFocus = true) {

    if (appointmentCancelModal.hidden) {

        return;

    }

    appointmentCancelModal.hidden = true;

    document.body.style.overflow =
        previousAppointmentCancelOverflow;

    selectedCancelAppointmentId = null;


    if (restoreFocus && previousAppointmentCancelFocus) {

        previousAppointmentCancelFocus.focus();

    }

}


// =====================================
// RANDEVU İPTAL İŞLEMLERİ
// =====================================


// 20. Randevu Durumunu Güncelleme

function updateAppointmentStatus(card, status) {

    card.dataset.status = status;

    const statusBadge = card.querySelector(
        ".appointment-status"
    );

    statusBadge.classList.remove(

        "upcoming",

        "completed",

        "cancelled"

    );

    statusBadge.classList.add(status);


    const statusLabels = {

        upcoming: "Onaylandı",

        completed: "Tamamlandı",

        cancelled: "İptal Edildi"

    };

    statusBadge.textContent = statusLabels[status];

}


// 21. Randevuyu İptal Etme

function cancelAppointment(appointmentId, reason) {

    const card = findAppointmentCard(appointmentId);


    if (!card || card.dataset.status !== "upcoming") {

        return false;

    }


    // Randevu Durumunu Değiştirme

    updateAppointmentStatus(card, "cancelled");


    // İptal Nedenini Kaydetme

    card.dataset.cancelReason = reason;


    // Fiyat Başlığını Güncelleme

    card.querySelector(
        ".appointment-price small"
    ).textContent = "Teklif Tutarı";


    return true;

}


// 22. İptal İşlemini Onaylama

confirmAppointmentCancel.addEventListener("click", function () {

    if (!selectedCancelAppointmentId) {

        return;

    }


    const reason = appointmentCancelReason.value.trim();


    const success = cancelAppointment(

        selectedCancelAppointmentId,

        reason

    );


    if (success) {

        closeAppointmentCancellation(false);

        updateAppointmentStats();

        filterAppointments();

        appointmentSearch.focus();

    }

});


// 23. İptal Penceresi Kapatma Butonları

closeAppointmentCancelBtn.addEventListener("click", function () {

    closeAppointmentCancellation();

});


abortAppointmentCancel.addEventListener("click", function () {

    closeAppointmentCancellation();

});


// 24. İptal Penceresi Dışına Tıklama

appointmentCancelModal.addEventListener("click", function (event) {

    if (event.target === appointmentCancelModal) {

        closeAppointmentCancellation();

    }

});


// =====================================
// DEĞERLENDİRMELER BÖLÜMÜNE GEÇİŞ
// =====================================

let selectedReviewAppointmentId = null;


// 25. Randevuyu Değerlendirme


function goToAppointmentReview(appointmentId) {

    const card = findAppointmentCard(appointmentId);

    if (

        !card ||

        card.dataset.status !== "completed" ||

        card.dataset.reviewed === "true"

    ) {

        return;

    }

    selectedReviewAppointmentId = appointmentId;

    showSection("reviews");

    loadReviewAppointments();

    reviewAppointment.value = appointmentId;

    updateReviewButton();

    reviewFormMessage.textContent = "";

    pageTitle.setAttribute("tabindex", "-1");

    pageTitle.focus();

}



// =====================================
// RANDEVU KARTLARININ BUTONLARI
// =====================================


// 26. Kartlardaki Butonları Kontrol Etme

appointmentList.addEventListener("click", function (event) {

    const detailButton = event.target.closest(
        ".appointment-detail-btn"
    );

    const cancelButton = event.target.closest(
        ".cancel-appointment-btn"
    );

    const reviewButton = event.target.closest(
        ".appointment-review-btn"
    );


    // Detayları Gör

    if (detailButton) {

        openAppointmentDetail(
            detailButton.dataset.appointmentId
        );

    }


    // Randevuyu İptal Et

    else if (cancelButton) {

        openAppointmentCancellation(
            cancelButton.dataset.appointmentId
        );

    }


    // Değerlendir

    else if (reviewButton) {

        goToAppointmentReview(
            reviewButton.dataset.appointmentId
        );

    }

});


// 27. Detay Penceresinden Randevu İptal Etme

appointmentDetailCancel.addEventListener("click", function () {

    const appointmentId = selectedDetailAppointmentId;

    closeAppointmentDetail();

    openAppointmentCancellation(appointmentId);

});


// 28. Detay Penceresinden Değerlendirmeye Geçme

appointmentDetailReview.addEventListener("click", function () {

    const appointmentId = selectedDetailAppointmentId;

    closeAppointmentDetail(false);

    goToAppointmentReview(appointmentId);

});


// =====================================
// KLAVYE VE ERİŞİLEBİLİRLİK KONTROLLERİ
// =====================================


// 29. Modal İçerisinde Tab Kontrolü

function trapAppointmentFocus(event, modal) {

    const focusableElements = Array.from(

        modal.querySelectorAll(
            "button:not([disabled]), textarea:not([disabled])"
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


    if (event.shiftKey &&
        document.activeElement === firstElement) {

        event.preventDefault();

        lastElement.focus();

    } else if (!event.shiftKey &&
               document.activeElement === lastElement) {

        event.preventDefault();

        firstElement.focus();

    }

}


// 30. ESC ve Tab Tuşu Kontrolleri

document.addEventListener("keydown", function (event) {

    let activeAppointmentModal = null;


    if (!appointmentCancelModal.hidden) {

        activeAppointmentModal = appointmentCancelModal;

    } else if (!appointmentDetailModal.hidden) {

        activeAppointmentModal = appointmentDetailModal;

    }


    if (!activeAppointmentModal) {

        return;

    }


    // ESC Tuşu

    if (event.key === "Escape") {

        if (activeAppointmentModal === appointmentCancelModal) {

            closeAppointmentCancellation();

        } else {

            closeAppointmentDetail();

        }

    }


    // Tab Tuşu

    if (event.key === "Tab") {

        trapAppointmentFocus(

            event,

            activeAppointmentModal

        );

    }

});


// =====================================
// BAŞLANGIÇ DURUMU
// =====================================


// 31. Randevularım Bölümünü Başlatma

setAppointmentFilter("all");

updateAppointmentStats();

filterAppointments();


// =====================================
// DEĞERLENDİRMELER BÖLÜMÜ
// =====================================


// 1. HTML Elemanlarının Seçilmesi

const reviewForm = document.querySelector("#reviewForm");

const reviewAppointment = document.querySelector("#reviewAppointment");

const reviewStars = document.querySelectorAll(".review-star");

const reviewRatingText = document.querySelector("#reviewRatingText");

const reviewComment = document.querySelector("#reviewComment");

const reviewCommentCount = document.querySelector("#reviewCommentCount");

const submitReviewBtn = document.querySelector("#submitReviewBtn");

const reviewFormMessage = document.querySelector("#reviewFormMessage");

const reviewList = document.querySelector("#reviewList");

const emptyReviews = document.querySelector("#emptyReviews");


let selectedRating = 0;

const reviewedAppointments = new Set();


// =====================================
// 2. TAMAMLANAN HİZMETLERİ GETİRME
// =====================================

function loadReviewAppointments() {

    reviewAppointment.replaceChildren();

    const defaultOption = new Option("Hizmet seçiniz", "");

    reviewAppointment.add(defaultOption);


    const completedCards = appointmentList.querySelectorAll(
        '.appointment-card[data-status="completed"]'
    );


    completedCards.forEach(function (card) {

        const data = getAppointmentData(card);

        if (reviewedAppointments.has(data.id)) {

            return;

        }

        const option = new Option(

            data.service + " - " + data.technician,

            data.id

        );

        reviewAppointment.add(option);

    });


    // Değerlendirilecek hizmet kalmadıysa

    reviewAppointment.disabled =
        reviewAppointment.options.length === 1;

    if (reviewAppointment.disabled) {

        defaultOption.textContent =
            "Değerlendirilecek hizmet bulunmuyor";

    }

    updateReviewButton();

}


// =====================================
// 3. YILDIZ PUANLAMA
// =====================================

const reviewRatingLabels = [

    "Puanınızı seçiniz",

    "Çok kötü",

    "Kötü",

    "Orta",

    "İyi",

    "Çok iyi"

];


function setReviewRating(rating) {

    selectedRating = rating;


    reviewStars.forEach(function (star) {

        const starValue = Number(star.dataset.rating);

        star.classList.toggle(
            "active",
            starValue <= selectedRating
        );

        star.setAttribute(
            "aria-pressed",
            starValue === selectedRating
        );

    });


    reviewRatingText.textContent =
        reviewRatingLabels[selectedRating];

    updateReviewButton();

}


reviewStars.forEach(function (star) {

    star.addEventListener("click", function () {

        setReviewRating(Number(star.dataset.rating));

    });

});


// =====================================
// 4. GÖNDERME BUTONU KONTROLÜ
// =====================================

function updateReviewButton() {

    submitReviewBtn.disabled =

        reviewAppointment.value === "" ||

        selectedRating === 0 ||

        reviewedAppointments.has(reviewAppointment.value);

}


reviewAppointment.addEventListener("change", function () {

    updateReviewButton();

    reviewFormMessage.textContent = "";

});


// =====================================
// 5. YORUM KARAKTER SAYACI
// =====================================

reviewComment.addEventListener("input", function () {

    reviewCommentCount.textContent =
        reviewComment.value.length + " / 500";

});


// =====================================
// 6. DEĞERLENDİRME KARTI OLUŞTURMA
// =====================================

function createReviewCard(data, rating, comment) {

    const card = document.createElement("article");

    card.className = "review-card";


    card.innerHTML = `

        <div class="review-card-header">

            <div class="review-card-info">

                <h4></h4>

                <p></p>

            </div>

            <div class="review-card-stars"></div>

        </div>

        <p class="review-card-comment"></p>

        <small class="review-card-date"></small>

    `;


    card.querySelector("h4").textContent =
        data.service;

    card.querySelector(".review-card-info p").textContent =
        data.technician;

    card.querySelector(".review-card-stars").textContent =
        "★".repeat(rating) + "☆".repeat(5 - rating);

    card.querySelector(".review-card-stars").setAttribute(
        "aria-label",
        "5 üzerinden " + rating + " yıldız"
    );

    card.querySelector(".review-card-comment").textContent =
        comment || "Yorum eklenmedi.";

    card.querySelector(".review-card-date").textContent =
        new Date().toLocaleDateString("tr-TR");


    emptyReviews.hidden = true;

    reviewList.prepend(card);

}


// =====================================
// 7. DEĞERLENDİRME GÖNDERME
// =====================================

reviewForm.addEventListener("submit", function (event) {

    event.preventDefault();


    const appointmentId = reviewAppointment.value;

    const comment = reviewComment.value.trim();

    const card = findAppointmentCard(appointmentId);


    // Hizmet ve Puan Kontrolü

    if (

        !card ||

        card.dataset.status !== "completed" ||

        selectedRating < 1 ||

        selectedRating > 5 ||

        reviewedAppointments.has(appointmentId)

    ) {

        reviewFormMessage.className = "error";

        reviewFormMessage.textContent =
            "Lütfen geçerli bir hizmet ve puan seçiniz.";

        return;

    }


    // Değerlendirme Kartını Oluştur

    const data = getAppointmentData(card);

    createReviewCard(data, selectedRating, comment);


    // Aynı Hizmetin Tekrar Değerlendirilmesini Önle

    reviewedAppointments.add(appointmentId);

    card.dataset.reviewed = "true";


    const reviewButton = card.querySelector(
        ".appointment-review-btn"
    );

    if (reviewButton) {

        reviewButton.disabled = true;

        reviewButton.textContent = "Değerlendirildi";

    }


    // Formu Temizle

    reviewForm.reset();

    selectedReviewAppointmentId = null;

    setReviewRating(0);

    reviewCommentCount.textContent = "0 / 500";

    loadReviewAppointments();


    // Başarı Mesajı

    reviewFormMessage.className = "success";

    reviewFormMessage.textContent =
        "Örnek değerlendirmeniz başarıyla oluşturuldu.";

});


// =====================================
// 8. BAŞLANGIÇ İŞLEMLERİ
// =====================================

loadReviewAppointments();

setReviewRating(0);



// =====================================
// PROFİLİM - JAVASCRIPT İŞLEMLERİ
// =====================================


// 1. HTML Elemanlarının Seçilmesi

const profileForm = document.querySelector("#profileForm");

const profileFirstName = document.querySelector("#profileFirstName");

const profileLastName = document.querySelector("#profileLastName");

const profileEmail = document.querySelector("#profileEmail");

const profilePhone = document.querySelector("#profilePhone");

const profileAddress = document.querySelector("#profileAddress");

const profileAvatar = document.querySelector("#profileAvatar");

const profileFullName = document.querySelector("#profileFullName");

const profileFormMessage = document.querySelector("#profileFormMessage");


// Üst Menü ve Genel Bakış Elemanları

const profileTopbarName = document.querySelector("#userName");

const profileTopbarAvatar = document.querySelector(".user-avatar");

const profileWelcomeName = document.querySelector("#welcomeName");


// =====================================
// 2. İŞLEM MESAJLARI
// =====================================

function showProfileMessage(element, message, type) {

    element.classList.remove("success", "error");

    element.classList.add(type);

    element.textContent = message;

}


// =====================================
// 3. PROFİL GÖRÜNÜMÜNÜ GÜNCELLEME
// =====================================

function updateProfileDisplay(firstName, lastName) {

    const fullName = firstName + " " + lastName;


    // Ad ve Soyadın Baş Harflerini Alma

    const initials = (
        firstName.charAt(0) +
        lastName.charAt(0)
    ).toLocaleUpperCase("tr-TR");


    // Profil Kartını Güncelleme

    profileFullName.textContent = fullName;

    profileAvatar.textContent = initials;


    // Üst Menüyü Güncelleme

    if (profileTopbarName) {

        profileTopbarName.textContent = fullName;

    }

    if (profileTopbarAvatar) {

        profileTopbarAvatar.textContent = initials;

    }


    // Genel Bakış Bölümünü Güncelleme

    if (profileWelcomeName) {

        profileWelcomeName.textContent = firstName;

    }

}


// =====================================
// 4. PROFİL BİLGİLERİNİ GÜNCELLEME
// =====================================

profileForm.addEventListener("submit", function (event) {

    event.preventDefault();


    const firstName = profileFirstName.value.trim();

    const lastName = profileLastName.value.trim();

    const email = profileEmail.value.trim();

    const phone = profilePhone.value.trim();

    const address = profileAddress.value.trim();


    // Ad ve Soyad Kontrolü

    if (firstName.length < 2 || lastName.length < 2) {

        showProfileMessage(

            profileFormMessage,

            "Ad ve soyad en az 2 karakter olmalıdır.",

            "error"

        );

        return;

    }


    // E-posta Kontrolü

    if (!email || !profileEmail.checkValidity()) {

        showProfileMessage(

            profileFormMessage,

            "Lütfen geçerli bir e-posta adresi giriniz.",

            "error"

        );

        return;

    }


    // Telefon Numarası Kontrolü

    const cleanPhone = phone.replace(/[\s()-]/g, "");

    const phonePattern = /^(?:\+90|90|0)?5[0-9]{9}$/;


    if (!phonePattern.test(cleanPhone)) {

        showProfileMessage(

            profileFormMessage,

            "Lütfen geçerli bir cep telefonu numarası giriniz.",

            "error"

        );

        return;

    }


    // Form Alanlarını Düzenleme

    profileFirstName.value = firstName;

    profileLastName.value = lastName;

    profileEmail.value = email;

    profilePhone.value = phone;

    profileAddress.value = address;


    // Profil Görünümünü Güncelleme

    updateProfileDisplay(firstName, lastName);


    // Başarı Mesajı

    showProfileMessage(

        profileFormMessage,

        "Profil bilgileriniz örnek olarak güncellendi.",

        "success"

    );

});


// Form Değiştiğinde Mesajı Temizleme

profileForm.addEventListener("input", function () {

    profileFormMessage.textContent = "";

    profileFormMessage.classList.remove("success", "error");

});


// =====================================
// 5. ŞİFRE GÖSTERME VE GİZLEME
// =====================================

const profilePasswordToggles = document.querySelectorAll(
    ".profile-password-toggle"
);


profilePasswordToggles.forEach(function (button) {

    button.addEventListener("click", function () {

        const targetId = button.dataset.target;

        const passwordInput = document.getElementById(targetId);

        const passwordIcon = button.querySelector("i");


        if (!passwordInput) {

            return;

        }


        const isHidden = passwordInput.type === "password";


        passwordInput.type = isHidden ? "text" : "password";


        passwordIcon.classList.toggle("fa-eye", !isHidden);

        passwordIcon.classList.toggle("fa-eye-slash", isHidden);


        button.setAttribute(

            "aria-label",

            isHidden ? "Şifreyi gizle" : "Şifreyi göster"

        );

        button.setAttribute("aria-pressed", isHidden);

    });

});


// =====================================
// 6. ŞİFRE DEĞİŞTİRME FORMU
// =====================================

const profilePasswordForm = document.querySelector(
    "#profilePasswordForm"
);

const currentProfilePassword = document.querySelector(
    "#currentProfilePassword"
);

const newProfilePassword = document.querySelector(
    "#newProfilePassword"
);

const confirmProfilePassword = document.querySelector(
    "#confirmProfilePassword"
);

const profilePasswordMessage = document.querySelector(
    "#profilePasswordMessage"
);


// =====================================
// 7. ŞİFRE GÖRÜNÜMLERİNİ SIFIRLAMA
// =====================================

function resetProfilePasswordVisibility() {

    profilePasswordToggles.forEach(function (button) {

        const passwordInput = document.getElementById(
            button.dataset.target
        );

        const icon = button.querySelector("i");


        if (passwordInput) {

            passwordInput.type = "password";

        }

        icon.classList.remove("fa-eye-slash");

        icon.classList.add("fa-eye");

        button.setAttribute("aria-label", "Şifreyi göster");

        button.setAttribute("aria-pressed", "false");

    });

}


// =====================================
// 8. ŞİFRE FORMUNU KONTROL ETME
// =====================================

profilePasswordForm.addEventListener("submit", function (event) {

    event.preventDefault();


    const currentPassword = currentProfilePassword.value;

    const newPassword = newProfilePassword.value;

    const confirmPassword = confirmProfilePassword.value;


    // Boş Alan Kontrolü

    if (!currentPassword || !newPassword || !confirmPassword) {

        showProfileMessage(

            profilePasswordMessage,

            "Lütfen bütün alanları doldurunuz.",

            "error"

        );

        return;

    }


    // Şifre Uzunluğu Kontrolü

    if (newPassword.length < 8) {

        showProfileMessage(

            profilePasswordMessage,

            "Yeni şifreniz en az 8 karakter olmalıdır.",

            "error"

        );

        return;

    }


    // Şifre Eşleşme Kontrolü

    if (newPassword !== confirmPassword) {

        showProfileMessage(

            profilePasswordMessage,

            "Yeni şifreler birbiriyle eşleşmiyor.",

            "error"

        );

        return;

    }


    // Eski ve Yeni Şifre Kontrolü

    if (currentPassword === newPassword) {

        showProfileMessage(

            profilePasswordMessage,

            "Yeni şifreniz mevcut şifrenizden farklı olmalıdır.",

            "error"

        );

        return;

    }


    // Formu Temizleme

    profilePasswordForm.reset();

    resetProfilePasswordVisibility();


    // Frontend Test Mesajı

    showProfileMessage(

        profilePasswordMessage,

        "Form kontrolü başarılı. Gerçek şifre güncelleme işlemi henüz aktif değil.",

        "success"

    );

});


// Şifre Alanları Değiştiğinde Mesajı Temizleme

profilePasswordForm.addEventListener("input", function () {

    profilePasswordMessage.textContent = "";

    profilePasswordMessage.classList.remove("success", "error");

});

