//              переменные
let slides = document.querySelectorAll(".slide");
let prev = document.getElementById("slider_btn_prev");
let next = document.getElementById("slider_btn_next");
let index = 0;
const sec10_main_bot = document.getElementById("sec10_main_bot");
const sec6_main_bot_left_platforms = document.getElementById("sec6_main_bot_left_platforms");
const sec5_main_mid = document.getElementById("sec5_main_mid");
const sec4_main_breakdown_inside_bot = document.getElementById("sec4_main_breakdown_inside_bot");
//              массивы
sec4 = [
    {
        img: "images/sec4/img1.png",
        title: "Patreon",
        text: "Paid today",
        dollar: "$4270.05",
        breakdown: "45%",
        month: "$654.10"
    },
    {
        img: "images/sec4/img2.png",
        title: "Twitch",
        text: "Paid yesterday",
        dollar: "$300.23",
        breakdown: "3%",
        month: "$91.30"
    },
    {
        img: "images/sec4/img3.png",
        title: "YouTube",
        text: "Paid on April 21",
        dollar: "$3500.28",
        breakdown: "36%",
        month: "$700.23"
    },
    {
        img: "images/sec4/img4.png",
        title: "Shopify",
        text: "Paid on April 16",
        dollar: "$1125.13",
        breakdown: "12%",
        month: "$163.82"
    },
    {
        img: "images/sec4/img5.png",
        title: "Substack",
        text: "Paid on April 4",
        dollar: "$382.46",
        breakdown: "4%",
        month: "$56.39"
    },
]
sec5 = [
    {
        title: "Never pay a fee again",
        text: "Send and receive for free. Keep the 2.9% and reinvest it back into your business.",
        img: "images/sec5/image1.png"
    },
    {
        title: "Put your 1099's on autopilot",
        text: "We'll automate your paperwork so tax time is simple, like it should be.",
        img: "images/sec5/image2.png"
    },
    {
        title: "Bank-to-bank in literally seconds",
        text: "Stir deposits money instantly into your accounts. Never wait 3-5 business days again.",
        img: "images/sec5/image3.png"
    },
    {
        title: "Wherever you do business",
        text: "iMessage, Instagram, or even Discord - Pay meets you wherever you need it.",
        img: "images/sec5/image4.png"
    },
]
sec6 = [
    {
        img: "images/sec6/yt.png",
        text: "YouTube"
    },
    {
        img: "images/sec6/patreon.png",
        text: "Patreon"
    },
    {
        img: "images/sec6/shopify.png",
        text: "Shopify"
    },
    {
        img: "images/sec6/anchor.png",
        text: "Anchor"
    },
    {
        img: "images/sec6/stripe.png",
        text: "Stripe"
    },
    {
        img: "images/sec6/onlyfans.png",
        text: "OnlyFans"
    },
]
sec10 = [
    {
        img: "images/sec10/home.png",
        title: "Home",
        text: "Everything your creator neends collected in one ease-to-use place."
    },
    {
        img: "images/sec10/pay.png",
        title: "Pay",
        text: "Free, fast, and professional. Modern payments for your modern business."
    },
    {
        img: "images/sec10/splits.png",
        title: "Splits",
        text: "Compensate collaborators with three clicks. Creativity is better with aligned incentives."
    },
    {
        img: "images/sec10/collectives.png",
        title: "Collectives",
        text: "Spin up joint ventures in seconds. It's multiplayer mode for your business."
    }
]
sec5_main_mid.innerHTML = sec5.map(
    item => `<article>
                <div class="sec5_main_mid_art_inside">
                    <div>
                        <h2>${item.title}</h2>
                        <p>${item.text}</p>
                    </div>
                    <img src="${item.img}">
                </div>
            </article>`
).join('');
sec10_main_bot.innerHTML = sec10.map(
    item => `<article>
                <div>
                    <img src="${item.img}">
                    <h3>${item.title}</h3>
                    <p>${item.text}</p>
                </div>
            </article>`
).join('');
sec6_main_bot_left_platforms.innerHTML = sec6.map(
    item => `<div class="sec6_main_bot_left_platforms_panel">
                <div>
                    <img src='${item.img}'>
                    <p>${item.text}</p>
                </div>
            </div>`
).join('');
sec4_main_breakdown_inside_bot.innerHTML = sec4.map(
    item => `<div class="sec4_platform">
                <div class="sec4_platform_title">
                    <div class="sec4_platform1">
                        <img src="${item.img}">
                        <div>
                            <h3>${item.title}</h3>
                            <p>${item.text}</p>
                        </div>
                    </div>
                </div>
                <div class="sec4_platform2">
                    <h2>${item.dollar}</h2>
                </div>
                <div class="sec4_platform2">
                    <h2>${item.breakdown}</h2>
                </div>
                <div class="sec4_platform2">
                    <h2>${item.month}</h2>
                </div>
            </div>`
).join('');
//                  слайдер
function showSlide(i){
    slides.forEach(s => s.classList.remove('active', 'prev', 'next'));
    slides[i].classList.add('active');
    let prev = (i - 1 + slides.length) % slides.length;
    let next = (i + 1) % slides.length;
    // другие картинки
    slides[prev].classList.add('prev');
    slides[next].classList.add('next');
}
showSlide(index);
next.addEventListener('click', () => {
    index = (index + 1) % slides.length
    showSlide(index)
})
prev.addEventListener('click', () => {
    index = (index - 1 + slides.length) % slides.length
    showSlide(index)
})