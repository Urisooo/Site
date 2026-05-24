(function () {
    const translations = {
        "URAS UCKUN": { tr: "URAS UCKUN", en: "URAS UCKUN" },
        "Home": { tr: "Ana Sayfa", en: "Home" },
        "Ana Sayfa": { tr: "Ana Sayfa", en: "Home" },
        "Projects": { tr: "Projeler", en: "Projects" },
        "Projeler": { tr: "Projeler", en: "Projects" },
        "Contact": { tr: "Iletisim", en: "Contact" },
        "Iletisim": { tr: "Iletisim", en: "Contact" },
        "GitHub": { tr: "GitHub", en: "GitHub" },
        "Gizlilik Politikasi": { tr: "Gizlilik Politikasi", en: "Privacy Policy" },
        "Privacy Policy": { tr: "Gizlilik Politikasi", en: "Privacy Policy" },
        "SSS": { tr: "SSS", en: "FAQ" },
        "FAQ": { tr: "SSS", en: "FAQ" },
        "Cerez Politikasi": { tr: "Cerez Politikasi", en: "Cookie Policy" },
        "Cookie Policy": { tr: "Cerez Politikasi", en: "Cookie Policy" },
        "Tum haklari saklidir.": { tr: "Tum haklari saklidir.", en: "All rights reserved." },
        "All rights reserved.": { tr: "Tum haklari saklidir.", en: "All rights reserved." },

        "Necdet Uras Uckun": { tr: "Necdet Uras Uckun", en: "Necdet Uras Uckun" },
        "Front-End Developer & Web Designer": { tr: "Front-End Gelistirici ve Web Tasarimci", en: "Front-End Developer & Web Designer" },
        "Specializing in engineering high-fidelity interfaces, modular code architecture, and high-performance layout assets that optimize web experiences flawlessly across modern devices.": {
            tr: "Modern cihazlarda sorunsuz calisan, yuksek kaliteli arayuzler, moduler kod yapilari ve performansli web deneyimleri gelistiriyorum.",
            en: "Specializing in engineering high-fidelity interfaces, modular code architecture, and high-performance layout assets that optimize web experiences flawlessly across modern devices."
        },
        "Explore Project Suite": { tr: "Projeleri Incele", en: "Explore Project Suite" },
        "Request Collaboration": { tr: "Iletisime Gec", en: "Request Collaboration" },
        "Responsive Grid": { tr: "Responsive Izgara", en: "Responsive Grid" },
        "Pixel": { tr: "Pixel", en: "Pixel" },
        "Perfect Focus": { tr: "Kusursuz Odak", en: "Perfect Focus" },

        "Portfolio Projects": { tr: "Portfolyo Projeleri", en: "Portfolio Projects" },
        "An engineered collection of dynamic responsive applications and client interfaces.": {
            tr: "Dinamik, responsive uygulamalar ve kullanici arayuzlerinden olusan proje koleksiyonu.",
            en: "An engineered collection of dynamic responsive applications and client interfaces."
        },
        "Chronometer App": { tr: "Kronometre Uygulamasi", en: "Chronometer App" },
        "A hyper-accurate, event-driven processing script capturing split lap cycles over native device intervals.": {
            tr: "Tur zamanlarini kaydeden, hassas ve olay tabanli bir kronometre uygulamasi.",
            en: "A hyper-accurate, event-driven processing script capturing split lap cycles over native device intervals."
        },
        "Calculator App": { tr: "Hesap Makinesi", en: "Calculator App" },
        "A mathematical compilation runtime built with interactive operational input queues and clean typography blocks.": {
            tr: "Temiz tipografi ve etkilesimli giris yapisiyla hazirlanmis gelismis hesap makinesi.",
            en: "A mathematical compilation runtime built with interactive operational input queues and clean typography blocks."
        },
        "Color Change App": { tr: "Renk Degistirme Uygulamasi", en: "Color Change App" },
        "A production-optimized single-point directory running cleanly across desktop screens and standard mobile phones.": {
            tr: "Tek tiklamayla arka plan rengini degistiren sade ve responsive bir uygulama.",
            en: "A production-optimized single-point directory running cleanly across desktop screens and standard mobile phones."
        },
        "Blur Auto Clicker": { tr: "Blur Auto Clicker", en: "Blur Auto Clicker" },
        "A focused click engine with speed control, burst mode, counters, and soft blur hit effects.": {
            tr: "Hiz kontrolu, seri tiklama modu, sayaclar ve yumusak blur efekti olan tiklama uygulamasi.",
            en: "A focused click engine with speed control, burst mode, counters, and soft blur hit effects."
        },
        "Auto Clicker Downloader": { tr: "Auto Clicker Indirici", en: "Auto Clicker Downloader" },
        "A Windows desktop downloader that saves the Blur Auto Clicker app from a single button press.": {
            tr: "Blur Auto Clicker uygulamasini tek tusla indiren Windows masaustu araci.",
            en: "A Windows desktop downloader that saves the Blur Auto Clicker app from a single button press."
        },
        "Project Slot 6": { tr: "Proje Alani 6", en: "Project Slot 6" },
        "Add your next project preview, description, and live demo link here.": {
            tr: "Siradaki proje gorselini, aciklamasini ve demo baglantisini buraya ekleyebilirsin.",
            en: "Add your next project preview, description, and live demo link here."
        },
        "Live Demo": { tr: "Canli Demo", en: "Live Demo" },
        "Download EXE": { tr: "EXE Indir", en: "Download EXE" },
        "Coming Soon": { tr: "Yakinda", en: "Coming Soon" },

        "Get In Touch": { tr: "Iletisime Gec", en: "Get In Touch" },
        "Have an integration inquiry or general question? Drop a secure message module entry below.": {
            tr: "Bir proje fikrin veya genel sorun varsa asagidaki formdan mesaj gonderebilirsin.",
            en: "Have an integration inquiry or general question? Drop a secure message module entry below."
        },
        "Send Message": { tr: "Mesaj Gonder", en: "Send Message" },
        "Name": { tr: "Ad", en: "Name" },
        "Email Address": { tr: "E-posta Adresi", en: "Email Address" },
        "Message Body": { tr: "Mesaj", en: "Message Body" },
        "Send Inbound Message": { tr: "Mesaji Gonder", en: "Send Inbound Message" },
        "John Doe": { tr: "Ad Soyad", en: "John Doe" },
        "john@example.com": { tr: "ornek@mail.com", en: "john@example.com" },
        "Type your project overview parameters here...": {
            tr: "Proje fikrini veya mesajini buraya yaz...",
            en: "Type your project overview parameters here..."
        },

        "Sik Sorulan Sorular": { tr: "Sik Sorulan Sorular", en: "Frequently Asked Questions" },
        "Frequently Asked Questions": { tr: "Sik Sorulan Sorular", en: "Frequently Asked Questions" },
        "Projeler, iletisim ve site kullanimi hakkinda kisa cevaplar.": {
            tr: "Projeler, iletisim ve site kullanimi hakkinda kisa cevaplar.",
            en: "Short answers about projects, contact, and using the site."
        },
        "Bu site ne icin hazirlandi?": { tr: "Bu site ne icin hazirlandi?", en: "What is this site for?" },
        "Bu site, Necdet Uras Uckun'un front-end projelerini, kucuk web uygulamalarini ve iletisim bilgilerini tek bir yerde gostermek icin hazirlanmis bir portfolyo sitesidir.": {
            tr: "Bu site, Necdet Uras Uckun'un front-end projelerini, kucuk web uygulamalarini ve iletisim bilgilerini tek bir yerde gostermek icin hazirlanmis bir portfolyo sitesidir.",
            en: "This is a portfolio site built to show Necdet Uras Uckun's front-end projects, small web apps, and contact information in one place."
        },
        "Projeleri kullanabilir miyim?": { tr: "Projeleri kullanabilir miyim?", en: "Can I use the projects?" },
        "Evet. Projeler sayfasindaki demo baglantilarindan uygulamalari tarayicinizda deneyebilirsiniz. Auto Clicker gibi indirilebilir araclarda, indirme butonu ilgili dosyayi bilgisayariniza kaydetmek icin kullanilir.": {
            tr: "Evet. Projeler sayfasindaki demo baglantilarindan uygulamalari tarayicinizda deneyebilirsiniz. Auto Clicker gibi indirilebilir araclarda, indirme butonu ilgili dosyayi bilgisayariniza kaydetmek icin kullanilir.",
            en: "Yes. You can try the apps in your browser through the demo links on the Projects page. For downloadable tools like Auto Clicker, the download button saves the related file to your computer."
        },
        "Auto Clicker bilgisayarimdaki diger uygulamalara tiklar mi?": {
            tr: "Auto Clicker bilgisayarimdaki diger uygulamalara tiklar mi?",
            en: "Does Auto Clicker click other apps on my computer?"
        },
        "Hayir. Web demo surumu sadece kendi sayfasindaki hedef alanda calisir. Windows EXE indirici ise Auto Clicker HTML dosyasini indirir; masaustunuzdeki diger uygulamalari kontrol etmek icin tasarlanmamistir.": {
            tr: "Hayir. Web demo surumu sadece kendi sayfasindaki hedef alanda calisir. Windows EXE indirici ise Auto Clicker HTML dosyasini indirir; masaustunuzdeki diger uygulamalari kontrol etmek icin tasarlanmamistir.",
            en: "No. The web demo only works inside its own target area. The Windows EXE downloader saves the Auto Clicker HTML file; it is not designed to control other desktop apps."
        },
        "Iletisim formunda hangi bilgiler istenir?": { tr: "Iletisim formunda hangi bilgiler istenir?", en: "What information does the contact form ask for?" },
        "Form, size geri donebilmek icin ad, e-posta ve mesaj bilgisi ister. Bu bilgiler yalnizca iletisim talebinizi degerlendirmek ve cevaplamak amaciyla kullanilir.": {
            tr: "Form, size geri donebilmek icin ad, e-posta ve mesaj bilgisi ister. Bu bilgiler yalnizca iletisim talebinizi degerlendirmek ve cevaplamak amaciyla kullanilir.",
            en: "The form asks for your name, email, and message so you can receive a reply. This information is only used to review and answer your contact request."
        },
        "Bu site cerez kullaniyor mu?": { tr: "Bu site cerez kullaniyor mu?", en: "Does this site use cookies?" },
        "Kisisel verilerim nasil korunur?": { tr: "Kisisel verilerim nasil korunur?", en: "How is my personal data protected?" },
        "Yeni bir proje veya is birligi icin nasil ulasabilirim?": {
            tr: "Yeni bir proje veya is birligi icin nasil ulasabilirim?",
            en: "How can I reach out for a new project or collaboration?"
        },

        "Gizlilik Politikasi": { tr: "Gizlilik Politikasi", en: "Privacy Policy" },
        "Bu sayfa, portfolyo sitesini ziyaret ettiginizde hangi bilgilerin nasil ele alindigini aciklar.": {
            tr: "Bu sayfa, portfolyo sitesini ziyaret ettiginizde hangi bilgilerin nasil ele alindigini aciklar.",
            en: "This page explains how information is handled when you visit the portfolio site."
        },
        "Son guncelleme: 24 Mayis 2026": { tr: "Son guncelleme: 24 Mayis 2026", en: "Last updated: May 24, 2026" },
        "1. Genel Bilgilendirme": { tr: "1. Genel Bilgilendirme", en: "1. General Information" },
        "2. Toplanan Bilgiler": { tr: "2. Toplanan Bilgiler", en: "2. Information Collected" },
        "3. Verilerin Kullanilma Amaclari": { tr: "3. Verilerin Kullanilma Amaclari", en: "3. How Data Is Used" },
        "4. Verilerin Paylasilmasi": { tr: "4. Verilerin Paylasilmasi", en: "4. Data Sharing" },
        "5. Saklama Suresi": { tr: "5. Saklama Suresi", en: "5. Retention Period" },
        "6. Haklariniz": { tr: "6. Haklariniz", en: "6. Your Rights" },
        "7. Iletisim": { tr: "7. Iletisim", en: "7. Contact" },

        "Cerez Politikasi": { tr: "Cerez Politikasi", en: "Cookie Policy" },
        "Bu sayfa, web sitesinde cerezlerin ve benzer teknolojilerin nasil kullanilabilecegini aciklar.": {
            tr: "Bu sayfa, web sitesinde cerezlerin ve benzer teknolojilerin nasil kullanilabilecegini aciklar.",
            en: "This page explains how cookies and similar technologies may be used on the website."
        },
        "1. Cerez Nedir?": { tr: "1. Cerez Nedir?", en: "1. What Is a Cookie?" },
        "2. Bu Sitede Kullanilabilecek Cerezler": { tr: "2. Bu Sitede Kullanilabilecek Cerezler", en: "2. Cookies That May Be Used" },
        "3. Cerez Turleri": { tr: "3. Cerez Turleri", en: "3. Cookie Types" },
        "4. Cerezleri Yonetme": { tr: "4. Cerezleri Yonetme", en: "4. Managing Cookies" },
        "5. Ucuncu Taraf Servisleri": { tr: "5. Ucuncu Taraf Servisleri", en: "5. Third-Party Services" },
        "6. Degisiklikler": { tr: "6. Degisiklikler", en: "6. Changes" }
    };

    const textNodes = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
            const parent = node.parentElement;
            const text = node.nodeValue.trim();
            if (!text || !parent) return NodeFilter.FILTER_REJECT;
            if (["SCRIPT", "STYLE", "CODE", "TEXTAREA", "INPUT"].includes(parent.tagName)) {
                return NodeFilter.FILTER_REJECT;
            }
            if (!translations[text]) return NodeFilter.FILTER_REJECT;
            return NodeFilter.FILTER_ACCEPT;
        }
    });

    while (walker.nextNode()) {
        const node = walker.currentNode;
        textNodes.push({
            node,
            leading: node.nodeValue.match(/^\s*/)[0],
            trailing: node.nodeValue.match(/\s*$/)[0],
            key: node.nodeValue.trim()
        });
    }

    function translate(language) {
        document.documentElement.lang = language;

        textNodes.forEach(item => {
            const phrase = translations[item.key];
            if (phrase && phrase[language]) {
                item.node.nodeValue = item.leading + phrase[language] + item.trailing;
            }
        });

        document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
            const key = element.getAttribute("data-i18n-placeholder");
            if (translations[key] && translations[key][language]) {
                element.setAttribute("placeholder", translations[key][language]);
            }
        });

        const button = document.querySelector(".language-toggle");
        if (button) {
            button.textContent = language === "tr" ? "EN" : "TR";
            button.setAttribute("aria-label", language === "tr" ? "Switch to English" : "Turkceye gec");
        }

        localStorage.setItem("siteLanguage", language);
    }

    function createButton() {
        const button = document.createElement("button");
        button.className = "language-toggle";
        button.type = "button";
        button.addEventListener("click", () => {
            const current = localStorage.getItem("siteLanguage") || document.documentElement.lang || "en";
            translate(current === "tr" ? "en" : "tr");
        });
        document.body.appendChild(button);
    }

    document.addEventListener("DOMContentLoaded", () => {
        createButton();
        const savedLanguage = localStorage.getItem("siteLanguage");
        const initialLanguage = savedLanguage || (document.documentElement.lang === "tr" ? "tr" : "en");
        translate(initialLanguage);
    });
})();
