function supportsWebPSync() {
    const canvas = document.createElement("canvas");
    if (!canvas.getContext) return false;
    const supported =  canvas.toDataURL("image/webp").indexOf("data:image/webp") === 0;

    if(supported) {
        document.body.classList.add("webp");
    } else {
        document.body.classList.add("no-webp");
    }
}

console.log("WebP supported:", supportsWebPSync());

window.addEventListener("DOMContentLoaded", function () {
    new Swiper('.swiper', {
        slidesPerView: 4,
        spaceBetween: 12,
        pagination: {
            el: '.swiper-pagination',
        },
        breakpoints: {
            0: {
                slidesPerView: 1,
            },
            991: {
                slidesPerView: 4,
            }
        }
    });

    const header = document.getElementById("header");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    document.querySelectorAll("[data-section]").forEach(link => {
        link.addEventListener("click", function (e) {
            // Only handle clicks from nav (avoid conflict with sections)
            if (this.tagName.toLowerCase() !== "a") return;

            e.preventDefault();

            const targetName = this.getAttribute("data-section");
            const target = document.querySelector(`section[data-section="${targetName}"]`);

            if (target) {
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });
});