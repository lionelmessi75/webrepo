/* ==========================================================================
   Zone Spor Salonu - Silivri
   JavaScript & jQuery Etkileşimleri
   ========================================================================== */

$(function () {
    "use strict";

    /* 1. Sticky Navbar & Yukarı Çık */
    const $navbar = $("#mainNavbar");
    const $backToTop = $("#backToTop");

    function handleScroll() {
        const top = $(window).scrollTop();
        $navbar.toggleClass("scrolled", top > 30);
        $backToTop.toggleClass("show", top > 320);
    }

    handleScroll();
    $(window).on("scroll", handleScroll);

    $backToTop.on("click", function () {
        $("html, body").animate({ scrollTop: 0 }, 380);
    });

    /* 2. Sayaç Animasyonu */
    const counters = document.querySelectorAll(".counter-value[data-target]");
    if (counters.length > 0 && "IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const el = entry.target;
                    const target = parseInt(el.dataset.target, 10) || 0;
                    const suffix = el.dataset.suffix || "";
                    const duration = 1000;
                    const start = performance.now();

                    function step(now) {
                        const p = Math.min((now - start) / duration, 1);
                        const eased = 1 - Math.pow(1 - p, 3);
                        el.textContent = Math.floor(eased * target).toLocaleString("tr-TR") + suffix;
                        if (p < 1) requestAnimationFrame(step);
                    }
                    requestAnimationFrame(step);
                    observer.unobserve(el);
                });
            },
            { threshold: 0.3 }
        );
        counters.forEach((c) => observer.observe(c));
    }

    /* 3. Galeri Filtre & Lightbox */
    $(".gallery-filter-btn").on("click", function () {
        const filter = $(this).data("filter");
        $(".gallery-filter-btn").removeClass("active");
        $(this).addClass("active");

        $(".gallery-item").each(function () {
            const cat = $(this).data("category");
            if (filter === "all" || cat === filter) {
                $(this).fadeIn(200);
            } else {
                $(this).fadeOut(160);
            }
        });
    });

    $(document).on("click", ".lightbox-trigger", function () {
        const src = $(this).data("img");
        const title = $(this).data("title") || "Zone Fotoğraf";
        $("#lightboxImage").attr("src", src).attr("alt", title);
        $("#lightboxTitle").text(title);
    });

    /* 4. DataTables.Net Haftalık Ders Programı */
    const $scheduleTable = $("#scheduleTable");
    if ($scheduleTable.length && $.fn.DataTable) {
        const table = $scheduleTable.DataTable({
            responsive: true,
            pageLength: 8,
            lengthMenu: [
                [5, 8, 12, -1],
                [5, 8, 12, "Tümü"]
            ],
            order: [[0, "asc"]],
            language: {
                search: "Ara:",
                searchPlaceholder: "Pilates, Serkan, Salı...",
                lengthMenu: "Sayfada _MENU_ ders",
                info: "_TOTAL_ dersten _START_–_END_ arası",
                infoEmpty: "Ders bulunamadı",
                infoFiltered: "(_MAX_ ders içinden)",
                zeroRecords: "Aramaya uygun ders bulunamadı.",
                paginate: {
                    first: "İlk",
                    last: "Son",
                    next: "Sonraki",
                    previous: "Önceki"
                }
            }
        });

        $(".schedule-filter-btn").on("click", function () {
            const cat = $(this).data("category");
            $(".schedule-filter-btn").removeClass("active");
            $(this).addClass("active");
            table.column(2).search(cat === "all" ? "" : cat, false, false).draw();
        });
    }

    /* 5. BMI & Günlük Kalori Hesaplayıcı */
    $("#bmiForm").on("submit", function (e) {
        e.preventDefault();
        const heightCm = parseFloat($("#bmiHeight").val());
        const weightKg = parseFloat($("#bmiWeight").val());
        const age = parseInt($("#bmiAge").val(), 10);
        const gender = $("#bmiGender").val();
        const activity = parseFloat($("#bmiActivity").val());

        if (!heightCm || !weightKg || !age || heightCm < 100 || heightCm > 250 || weightKg < 30 || weightKg > 250) {
            $("#bmiFeedback").removeClass("d-none").text("Geçerli boy (100-250 cm), kilo (30-250 kg) ve yaş değerleri girin.");
            return;
        }
        $("#bmiFeedback").addClass("d-none");

        const bmi = weightKg / Math.pow(heightCm / 100, 2);
        const bmr = gender === "erkek"
            ? 10 * weightKg + 6.25 * heightCm - 5 * age + 5
            : 10 * weightKg + 6.25 * heightCm - 5 * age - 161;
        const tdee = Math.round(bmr * activity);

        let category = "Normal";
        let advice = "Mevcut kilonu korumak için haftada 3 gün karma antrenman yeterli olur.";
        let badgeClass = "bg-success";

        if (bmi < 18.5) {
            category = "Zayıf";
            advice = "Kuvvet antrenmanı ve düzenli kalori fazlası önerilir.";
            badgeClass = "bg-info text-dark";
        } else if (bmi >= 25 && bmi < 30) {
            category = "Fazla Kilolu";
            advice = "Kuvvet + haftada 2 gün kondisyon çalışmasıyla dengeli ilerleyebilirsin.";
            badgeClass = "bg-warning text-dark";
        } else if (bmi >= 30) {
            category = "Yüksek";
            advice = "Eklem dostu başlangıç programı için eğitmenimizle görüşmeni öneririz.";
            badgeClass = "bg-danger";
        }

        $("#bmiScore").text(bmi.toFixed(1));
        $("#bmiCategory").removeClass("bg-success bg-info bg-warning bg-danger text-dark").addClass(badgeClass).text(category);
        $("#bmiAdvice").text(advice);
        $("#bmiCalories").text(tdee.toLocaleString("tr-TR") + " kcal / gün");
        $("#bmiResult").removeClass("d-none");
    });

    /* 6. Üyelik Fiyat Geçişi & Canlı Özet */
    let currentBilling = "aylik";
    const planPrices = {
        temel: { name: "Temel", aylik: 1250, yillik: 940 },
        plus: { name: "Standart Plus", aylik: 1850, yillik: 1390 },
        kocluk: { name: "Özel Koçluk", aylik: 3100, yillik: 2325 }
    };

    function updateSummary() {
        const key = $("#memberPlan").val();
        const period = $("#memberPeriod").val() || currentBilling;
        if (!key || !planPrices[key]) {
            $("#summaryPlanName").text("Seçilmedi");
            $("#summaryPeriod").text("-");
            $("#summaryPrice").text("0 ₺");
            return;
        }
        const plan = planPrices[key];
        const monthly = plan[period];
        const total = period === "yillik" ? monthly * 12 : monthly;

        $("#summaryPlanName").text(plan.name);
        $("#summaryPeriod").text(period === "yillik" ? "Yıllık (%25 İndirim)" : "Aylık");
        $("#summaryPrice").text(
            period === "yillik"
                ? monthly.toLocaleString("tr-TR") + " ₺ / ay (Toplam " + total.toLocaleString("tr-TR") + " ₺)"
                : monthly.toLocaleString("tr-TR") + " ₺ / ay"
        );
    }

    $(".billing-btn").on("click", function () {
        currentBilling = $(this).data("billing");
        $(".billing-btn").removeClass("active");
        $(this).addClass("active");

        $(".price-amount").each(function () {
            $(this).text(Number($(this).data(currentBilling)).toLocaleString("tr-TR"));
        });
        $(".price-note").text(
            currentBilling === "yillik"
                ? "Yıllık ödemede %25 indirimli aylık karşılık"
                : "Aylık ödeme, taahhüt yok"
        );

        if ($("#memberPeriod").length) {
            $("#memberPeriod").val(currentBilling);
            updateSummary();
        }
    });

    $(".select-plan-btn").on("click", function () {
        $("#memberPlan").val($(this).data("plan"));
        $("#memberPeriod").val(currentBilling);
        updateSummary();
        $("html, body").animate({ scrollTop: $("#basvuruFormu").offset().top - 80 }, 400);
    });

    $("#memberPlan, #memberPeriod").on("change", updateSummary);
    if ($("#memberPlan").length) updateSummary();

    /* 7. Üyelik Başvuru Formu Doğrulama */
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const phoneRegex = /^(0?5\d{9})$/;

    function setState($el, ok) {
        $el.removeClass("is-valid is-invalid").addClass(ok ? "is-valid" : "is-invalid");
        return ok;
    }

    $("#membershipForm").on("submit", function (e) {
        e.preventDefault();
        let valid = true;

        valid = setState($("#memberName"), $("#memberName").val().trim().length >= 3) && valid;
        valid = setState($("#memberEmail"), emailRegex.test($("#memberEmail").val().trim())) && valid;
        valid = setState($("#memberPhone"), phoneRegex.test($("#memberPhone").val().replace(/\D/g, ""))) && valid;

        let birthOk = Boolean($("#memberBirth").val());
        if (birthOk) {
            const age = (Date.now() - new Date($("#memberBirth").val()).getTime()) / (1000 * 60 * 60 * 24 * 365.25);
            birthOk = age >= 16 && age <= 90;
        }
        valid = setState($("#memberBirth"), birthOk) && valid;
        valid = setState($("#memberPlan"), Boolean($("#memberPlan").val())) && valid;
        valid = setState($("#memberPassword"), $("#memberPassword").val().length >= 8) && valid;
        valid = setState(
            $("#memberPasswordConfirm"),
            $("#memberPasswordConfirm").val().length >= 8 && $("#memberPasswordConfirm").val() === $("#memberPassword").val()
        ) && valid;

        const kvkkOk = $("#memberKvkk").is(":checked");
        $("#memberKvkk").toggleClass("is-invalid", !kvkkOk).toggleClass("is-valid", kvkkOk);
        valid = kvkkOk && valid;

        if (!valid) {
            showToast("Lütfen işaretli alanları kontrol edin.", "danger");
            return;
        }

        const name = escapeHtml($("#memberName").val().trim());
        const plan = planPrices[$("#memberPlan").val()].name;
        const period = $("#memberPeriod").val() === "yillik" ? "Yıllık (%25 indirim)" : "Aylık";

        $("#modalMemberSummary").html(
            `Teşekkürler <strong>${name}</strong>. <strong>${plan}</strong> (${period}) ön başvurunuz bize ulaştı. Gün içinde telefon veya e-posta yoluyla dönüş yapacağız.`
        );
        new bootstrap.Modal(document.getElementById("membershipSuccessModal")).show();

        this.reset();
        $(this).find(".is-valid, .is-invalid").removeClass("is-valid is-invalid");
        updateSummary();
    });

    /* 8. SummerNote Zengin Metin Editörü & İletişim Formu */
    const $editor = $("#contactEditor");
    if ($editor.length && $.fn.summernote) {
        $editor.summernote({
            placeholder: "Gelmek istediğin gün/saat aralığını veya antrenman hedefini yaz...",
            height: 200,
            toolbar: [
                ["style", ["style"]],
                ["font", ["bold", "italic", "underline", "clear"]],
                ["color", ["color"]],
                ["para", ["ul", "ol", "paragraph"]],
                ["table", ["table"]],
                ["insert", ["link"]],
                ["view", ["codeview"]]
            ]
        });
        renderNotes();
    }

    function getNotes() {
        try {
            return JSON.parse(localStorage.getItem("zone_silivri_notes") || "[]");
        } catch {
            return [];
        }
    }

    function renderNotes() {
        const $list = $("#savedNotesList");
        if (!$list.length) return;
        const notes = getNotes();
        if (!notes.length) {
            $list.html('<p class="small text-muted-z mb-0">Henüz gönderilmiş bir not yok.</p>');
            return;
        }
        $list.html(
            notes
                .slice()
                .reverse()
                .map(
                    (n) => `
                <div class="p-3 mb-2 rounded" style="background:#f1efe9; border:1px solid #d4d0c7;">
                    <div class="d-flex justify-content-between align-items-center mb-1">
                        <div><strong>${escapeHtml(n.name)}</strong> <span class="badge bg-dark ms-1">${escapeHtml(n.topic)}</span></div>
                        <small class="text-muted-z">${escapeHtml(n.date)}</small>
                    </div>
                    <div class="small">${n.html}</div>
                </div>`
                )
                .join("")
        );
    }

    $("#contactForm").on("submit", function (e) {
        e.preventDefault();
        let valid = true;
        valid = setState($("#contactName"), $("#contactName").val().trim().length >= 3) && valid;
        valid = setState($("#contactEmail"), emailRegex.test($("#contactEmail").val().trim())) && valid;
        valid = setState($("#contactTopic"), Boolean($("#contactTopic").val())) && valid;

        const rawHtml = $editor.length && $.fn.summernote ? $editor.summernote("code") : "";
        const plain = $("<div>").html(rawHtml).text().trim();
        if (plain.length < 15) {
            $("#editorError").removeClass("d-none");
            valid = false;
        } else {
            $("#editorError").addClass("d-none");
        }

        if (!valid) {
            showToast("Mesaj gönderilemedi. Eksik alanları tamamlayın.", "danger");
            return;
        }

        const notes = getNotes();
        notes.push({
            name: $("#contactName").val().trim(),
            topic: $("#contactTopic").val(),
            html: sanitizeHtml(rawHtml),
            date: new Date().toLocaleString("tr-TR")
        });
        localStorage.setItem("zone_silivri_notes", JSON.stringify(notes));
        renderNotes();

        this.reset();
        $(this).find(".is-valid, .is-invalid").removeClass("is-valid is-invalid");
        if ($editor.length && $.fn.summernote) $editor.summernote("reset");
        showToast("Mesajınız kaydedildi.", "success");
    });

    $("#clearNotesBtn").on("click", function () {
        localStorage.removeItem("zone_silivri_notes");
        renderNotes();
        showToast("Notlar temizlendi.", "info");
    });

    /* 9. Yardımcılar */
    function escapeHtml(s) {
        return String(s)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    function sanitizeHtml(html) {
        const tmp = document.createElement("div");
        tmp.innerHTML = html;
        tmp.querySelectorAll("script, iframe, object, embed, style").forEach((el) => el.remove());
        tmp.querySelectorAll("*").forEach((el) => {
            [...el.attributes].forEach((a) => {
                if (a.name.toLowerCase().startsWith("on")) el.removeAttribute(a.name);
            });
        });
        return tmp.innerHTML;
    }

    function showToast(msg, type) {
        const bg = { success: "bg-success", danger: "bg-danger", info: "bg-dark" }[type] || "bg-dark";
        let $wrap = $("#toastWrap");
        if (!$wrap.length) {
            $wrap = $('<div id="toastWrap" class="toast-container position-fixed bottom-0 end-0 p-3" style="z-index:1080;"></div>').appendTo("body");
        }
        const $t = $(`
            <div class="toast align-items-center text-white ${bg} border-0" role="alert">
                <div class="d-flex">
                    <div class="toast-body">${escapeHtml(msg)}</div>
                    <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
                </div>
            </div>
        `).appendTo($wrap);
        new bootstrap.Toast($t[0], { delay: 3200 }).show();
        $t.on("hidden.bs.toast", function () { $(this).remove(); });
    }
});
