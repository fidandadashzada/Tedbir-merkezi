
const eventsList = [
    {
        id: 1,
        title: "Gənc Proqramçılar Konfransı 2026",
        category: "Texnologiya",
        date: "18 Dekabr 2026, 10:00",
        location: "ADA Universiteti, Əsas Zal",
        price: "Pulsuz",
        speaker: "Rəşad Əliyev (Senior Web Developer)",
        image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80",
        description: "Müasir veb texnologiyaları, süni intellekt alətləri və karyera planlaması mövzusunda tələbələr və gənc mütəxəssislər üçün praktiki konfrans.",
        schedule: [
            "10:00 - 10:30: Qeydiyyat və açılış nitqi",
            "10:30 - 12:00: Müasir Front-End və Back-End trendləri",
            "12:30 - 14:00: Sual-cavab və təcrübə mübadiləsi"
        ]
    },
    {
        id: 2,
        title: "Startap və Sahibkarlıq Seminarı",
        category: "Biznes",
        date: "22 Dekabr 2026, 14:00",
        location: "Bakı Konqres Mərkəzi",
        price: "15 AZN",
        speaker: "Leyla Həsənova (Biznes Məsləhətçi)",
        image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=600&q=80",
        description: "İdeyadan uğurlu biznes modelinə keçid, komanda quruculuğu və ilkin investisiya cəlb etməyin yolları barədə seminar.",
        schedule: [
            "14:00 - 15:00: Biznes planın düzgün hazırlanması",
            "15:15 - 16:30: Rəqəmsal marketinq və satış strategiyası",
            "16:30 - 17:30: İştirakçılarla müzakirə"
        ]
    },
    {
        id: 3,
        title: "Azərbaycan Kino və Teatr Axşamı",
        category: "Mədəniyyət",
        date: "27 Dekabr 2026, 19:00",
        location: "Nizami Kino Mərkəzi",
        price: "10 AZN",
        speaker: "Orxan Quliyev (Kinorejissor)",
        image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=600&q=80",
        description: "Müasir Azərbaycan kinosunun inkişafı, qısametrajlı filmlərin nümayişi və yaradıcı heyətlə açıq söhbət gecəsi.",
        schedule: [
            "19:00 - 20:15: Qısametrajlı filmlərin nümayişi",
            "20:15 - 21:15: Rejissor və aktyorlarla müzakirə"
        ]
    },
    {
        id: 4,
        title: "Kibertəhlükəsizlik və Məlumatların Qorunması",
        category: "Texnologiya",
        date: "12 Yanvar 2027, 11:00",
        location: "Bakı Mühəndislik Universiteti",
        price: "Pulsuz",
        speaker: "Tural Məmmədov (İnformasiya Təhlükəsizliyi Mütəxəssisi)",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80",
        description: "Şəxsi məlumatların internetdə qorunması, şəbəkə təhlükəsizliyi əsasları və kiber hücumlardan müdafiə üsulları.",
        schedule: [
            "11:00 - 12:15: Əsas kiber təhdidlər və qorunma yolları",
            "12:30 - 13:45: Praktiki nümunələr üzərində izah"
        ]
    },
    {
        id: 5,
        title: "Rəqəmsal Marketinq və Brendinq Forumu",
        category: "Biznes",
        date: "19 Yanvar 2027, 15:00",
        location: "Landmark Biznes Mərkəzi",
        price: "25 AZN",
        speaker: "Nigar Əliyeva (Marketinq Direktoru)",
        image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=600&q=80",
        description: "Sosial şəbəkələrdə brendin tanıdılması, kontent strategiyası və müştəri auditoriyasının genişləndirilməsi mövzusunda forum.",
        schedule: [
            "15:00 - 16:15: Sosial media alqoritmləri və kontent",
            "16:30 - 18:00: Uğurlu yerli brendlərin təcrübəsi"
        ]
    },
    {
        id: 6,
        title: "Klassik Musiqi və Poeziya Gecəsi",
        category: "Mədəniyyət",
        date: "25 Yanvar 2027, 18:30",
        location: "Beynəlxalq Muğam Mərkəzi",
        price: "15 AZN",
        speaker: "Aygün Səmədova (Musiqişünas)",
        image: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=600&q=80",
        description: "Milli musiqi nümunələri və klassik Azərbaycan poeziyasından seçmələrin təqdim olunacağı ədəbi-bədii gecə.",
        schedule: [
            "18:30 - 19:30: Kamera orkestrinin ifası",
            "19:45 - 20:45: Poeziya qiraəti və muğam parçaları"
        ]
    }
];
let activeCategory = "Hamısı";
const eventsGrid = document.getElementById("events-grid");
const eventSelect = document.getElementById("event-select");


function renderEvents() {
    const filteredEvents = activeCategory === "Hamısı" 
        ? eventsList 
        : eventsList.filter(item => item.category === activeCategory);

    eventsGrid.innerHTML = filteredEvents.map(event => {
        const isFree = event.price === "Pulsuz";
        const priceBadgeClass = isFree 
            ? "bg-green-100 text-green-700" 
            : "bg-slate-100 text-slate-800";

        return `
        <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow">
            <div>
                <div class="relative h-44 bg-slate-200">
                    <img src="${event.image}" 
                         onerror="this.src='https://placehold.co/600x350/e2e8f0/1e293b?text=${encodeURIComponent(event.category)}'" 
                         alt="${event.title}" class="w-full h-full object-cover">
                    <span class="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-blue-600 text-white text-xs font-medium">
                        ${event.category}
                    </span>
                    <span class="absolute top-3 right-3 px-2.5 py-1 rounded-md ${priceBadgeClass} text-xs font-semibold shadow-sm">
                        ${event.price}
                    </span>
                </div>

                <div class="p-5">
                    <h3 class="font-bold text-lg text-slate-800 leading-snug mb-3">${event.title}</h3>
                    <div class="space-y-1.5 text-xs text-slate-500">
                        <p><i class="fa-regular fa-calendar text-blue-600 w-4"></i> ${event.date}</p>
                        <p><i class="fa-solid fa-location-dot text-blue-600 w-4"></i> ${event.location}</p>
                    </div>
                </div>
            </div>

            <div class="px-5 pb-5 pt-2 flex gap-2">
                <button onclick="openDetailsModal(${event.id})" class="w-1/2 py-2 px-3 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-medium transition-colors">
                    Ətraflı məlumat
                </button>
                <button onclick="selectEventForRegistration(${event.id})" class="w-1/2 py-2 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium transition-colors">
                    Seç və Qeydiyyatdan Keç
                </button>
            </div>
        </div>
        `;
    }).join("");
}

function populateSelectOptions() {
    eventSelect.innerHTML = eventsList.map(event => 
        `<option value="${event.id}">${event.title} (${event.date} - ${event.price})</option>`
    ).join("");
}

function selectEventForRegistration(eventId) {
    eventSelect.value = eventId;
    closeDetailsModal();

  
    document.getElementById("confirmation-box").classList.add("hidden");
    document.getElementById("registration-form").classList.remove("hidden");

    document.getElementById("qeydiyyat").scrollIntoView({ behavior: "smooth" });
}


function openDetailsModal(eventId) {
    const event = eventsList.find(item => item.id === eventId);
    if (!event) return;

    document.getElementById("modal-category").textContent = event.category;
    document.getElementById("modal-title").textContent = event.title;
    document.getElementById("modal-date").textContent = event.date;
    document.getElementById("modal-location").textContent = event.location;
    document.getElementById("modal-speaker").textContent = event.speaker;
    document.getElementById("modal-desc").textContent = event.description;
    document.getElementById("modal-price").textContent = "İştirak haqqı: " + event.price;

    const scheduleList = document.getElementById("modal-schedule");
    scheduleList.innerHTML = event.schedule.map(item => `<li>• ${item}</li>`).join("");

    document.getElementById("modal-select-btn").onclick = () => selectEventForRegistration(event.id);

    const modal = document.getElementById("details-modal");
    modal.classList.remove("hidden");
    modal.classList.add("flex");
}

function closeDetailsModal() {
    const modal = document.getElementById("details-modal");
    modal.classList.add("hidden");
    modal.classList.remove("flex");
}


document.addEventListener("DOMContentLoaded", () => {
    renderEvents();
    populateSelectOptions();

   
    const mobileBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");
    mobileBtn.addEventListener("click", () => {
        mobileMenu.classList.toggle("hidden");
    });

   
    const filterBtns = document.querySelectorAll(".filter-btn");
    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            activeCategory = btn.dataset.category;

            filterBtns.forEach(b => {
                b.className = "filter-btn px-4 py-2 rounded-lg text-sm font-medium bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 transition-colors";
            });
            btn.className = "filter-btn px-4 py-2 rounded-lg text-sm font-medium bg-blue-600 text-white transition-colors";

            renderEvents();
        });
    });


    document.getElementById("close-modal-btn").addEventListener("click", closeDetailsModal);
    document.getElementById("details-modal").addEventListener("click", (e) => {
        if (e.target.id === "details-modal") closeDetailsModal();
    });

   
    const regForm = document.getElementById("registration-form");
    const formError = document.getElementById("form-error");
    const formErrorText = document.getElementById("form-error-text");

    regForm.addEventListener("submit", (e) => {
        e.preventDefault();
        formError.classList.add("hidden");

        const fullName = document.getElementById("full-name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const selectedEventId = parseInt(eventSelect.value);
        const participantType = document.querySelector('input[name="participantType"]:checked').value;

   
        if (fullName.length < 3) {
            formErrorText.textContent = "Zəhmət olmasa ad və soyadınızı düzgün daxil edin.";
            formError.classList.remove("hidden");
            return;
        }
        if (!email.includes("@") || !email.includes(".")) {
            formErrorText.textContent = "Zəhmət olmasa düzgün e-poçt ünvanı daxil edin.";
            formError.classList.remove("hidden");
            return;
        }
        if (phone.length < 7) {
            formErrorText.textContent = "Zəhmət olmasa telefon nömrənizi tam daxil edin.";
            formError.classList.remove("hidden");
            return;
        }


        const selectedEvent = eventsList.find(ev => ev.id === selectedEventId);
        const randomCode = "#TM-" + Math.floor(10000 + Math.random() * 90000);

      
        document.getElementById("conf-code").textContent = randomCode;
        document.getElementById("conf-event").textContent = selectedEvent ? selectedEvent.title : "";
        document.getElementById("conf-name").textContent = fullName;
        document.getElementById("conf-contact").textContent = `${email} | ${phone}`;
        document.getElementById("conf-type").textContent = participantType;

       
        regForm.classList.add("hidden");
        document.getElementById("confirmation-box").classList.remove("hidden");
    });

   
    document.getElementById("new-reg-btn").addEventListener("click", () => {
        regForm.reset();
        document.getElementById("confirmation-box").classList.add("hidden");
        regForm.classList.remove("hidden");
    });
});
