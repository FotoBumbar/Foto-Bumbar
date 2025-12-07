# Foto-Bumbar
<!DOCTYPE html>
<html lang="sr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Foto Bumbar</title>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;700;900&display=swap" rel="stylesheet">
<style>
body {
    margin:0;
    font-family:'Poppins', sans-serif;
    background: linear-gradient(135deg,#0d0d12,#1a1a2e,#1a0d20);
    background-size:400% 400%;
    animation: gradientMove 20s ease infinite;
    color:#fff;
}
@keyframes gradientMove {
    0% {background-position:0% 50%;}
    50% {background-position:100% 50%;}
    100% {background-position:0% 50%;}
}
header{text-align:center;padding:50px 20px;}
header img{width:200px;height:200px;border-radius:20px;border:5px solid #ffd700;box-shadow:0 0 30px #ffdd55,0 0 50px #ffee77;object-fit:cover;}
h1{font-size:64px;font-weight:900;letter-spacing:3px;margin:10px 0 0 0;text-shadow:0 0 25px #ffd700,0 0 35px #ffee77;}
h2{font-size:28px;margin-top:5px;opacity:0.9;}
.section{padding:40px 20px;max-width:1200px;margin:auto;}
.title{font-size:38px;font-weight:700;margin-bottom:15px;text-align:center;text-shadow:0 0 15px #ffd700,0 0 25px #ffee77;}
.text{font-size:20px;max-width:900px;margin:0 auto 40px auto;opacity:0.9;line-height:1.6;text-align:center;}

/* Horizontal scroll galerija */
.gallery-scroll{
    display:flex;
    overflow-x:auto;
    scroll-snap-type:x mandatory;
    gap:15px;
    padding-bottom:15px;
}
.gallery-scroll::-webkit-scrollbar{height:8px;}
.gallery-scroll::-webkit-scrollbar-thumb{background:#ffd700;border-radius:4px;}
.gallery-scroll img{
    flex:0 0 auto;
    width:220px;
    height:220px;
    border-radius:12px;
    object-fit:cover;
    scroll-snap-align:start;
    cursor:pointer;
    transition:transform .3s, box-shadow .3s;
    box-shadow:0 0 10px #000;
}
.gallery-scroll img:hover{transform:scale(1.05);box-shadow:0 0 25px #ffd700;}

.final-photo{text-align:center;margin:60px 0;}
.final-photo img{width:250px;height:250px;border-radius:20px;box-shadow:0 0 40px #ffd700,0 0 60px #ffee77;object-fit:cover;margin-bottom:15px;}
.final-photo h2{font-size:28px;margin:0;}
.contact-links{display:flex;flex-direction:column;align-items:center;gap:15px;margin-top:20px;}
.contact-links a{padding:12px 25px;border-radius:20px;text-decoration:none;font-weight:700;color:#fff;background:linear-gradient(135deg,#ffdd55,#ffee77);transition:transform .3s, box-shadow .3s;}
.contact-links a:hover{transform:scale(1.05);box-shadow:0 0 25px #ffd700;}
footer{padding:40px 20px;text-align:center;font-size:16px;opacity:0.85;}

/* Lightbox sa strelicama */
.lightbox{
    display:none;
    position:fixed;
    z-index:9999;
    top:0;
    left:0;
    width:100%;
    height:100%;
    background:rgba(0,0,0,0.95);
    justify-content:center;
    align-items:center;
    flex-direction:column;
    color:#fff;
}
.lightbox img{
    max-width:90%;
    max-height:70%;
    border-radius:12px;
    box-shadow:0 0 25px #ffd700;
    margin:0 auto;
}
.lightbox .category-title{
    font-size:28px;
    font-weight:700;
    margin-bottom:20px;
}
.lightbox .nav-arrow{
    position:absolute;
    top:50%;
    font-size:50px;
    color:#ffd700;
    cursor:pointer;
    user-select:none;
    padding:10px;
    transform:translateY(-50%);
    transition:color .3s;
}
.lightbox .nav-arrow:hover{color:#ffee77;}
.lightbox .left{left:20px;}
.lightbox .right{right:20px;}
.lightbox .close-btn{
    position:absolute;
    top:20px;
    right:30px;
    font-size:40px;
    cursor:pointer;
    color:#fff;
    transition:color .3s;
}
.lightbox .close-btn:hover{color:#ffd700;}
</style>
</head>
<body>

<header>
    <img id="main-avatar" src="images/file_00000000f558624381210100055d0e9f.png" alt="Foto Bumbar">
    <h1>FOTO BUMBAR</h1>
    <h2>David Vlajić</h2>
</header>

<section class="section">
    <div class="title">O stranici</div>
    <div class="text">
        🎞️ Svaka fotka priča vašu priču.<br>
        🎉 Događaji, mature, proslave i sve što život pretvara u uspomenu.<br>
        📍 Zaječar.<br>
        📩 Dostupan za saradnje i dogovor uvek, kontakt linkovi su na dnu stranice.
    </div>
</section>

<section class="section">
    <div class="title">Galerija</div>
    <div id="galleries"></div>
</section>

<section class="final-photo">
    <img src="images/IMG_20250820_231526_217.webp" alt="David Vlajić">
    <h2>David Vlajić</h2>
</section>

<section class="section">
    <div class="title">Prati me / Kontakti</div>
    <div class="contact-links">
        <a href="https://www.facebook.com/share/1CvXZQf6mX/" target="_blank">Facebook</a>
        <a href="mailto:foto.d.bumbar@gmail.com">Email</a>
        <a href="https://www.instagram.com/foto.bumbar?igsh=ZWVzc3NnNzhkczRv" target="_blank">Instagram</a>
    </div>
</section>

<footer>© Foto Bumbar</footer>

<!-- Lightbox -->
<div id="lightbox" class="lightbox">
    <span class="close-btn" onclick="closeLightbox()">&times;</span>
    <div class="category-title" id="lightbox-category"></div>
    <img id="lightbox-img" src="" alt="">
    <span class="nav-arrow left" onclick="prevImage()">&#10094;</span>
    <span class="nav-arrow right" onclick="nextImage()">&#10095;</span>
</div>

<script>
const galleriesData = {
    "Krstenja i Mature": ["DSC06528.jpg","DSC06592.jpg","DSC06613.jpg","DSC06694.jpg","DSC06712.jpg","DSC06763 (1).jpg","DSC06766 (1).jpg",,"DSC06769.jpg"],
    "Koncerti i Žurke": ["8 TURISTI9.jpg","DSC07241.jpg","_DSC8064.jpg","_DSC7707.jpg","_DSC7597.jpg","_DSC7486.jpg","_DSC7370.jpg","_DSC7713.jpg","DSC06139.jpg","DSC06040.jpg","DSC07537.jpg","DSC07550.jpg","DSC07556.jpg","DSC07624.jpg","DSC07652.jpg","4 KIKA7.jpg","8 TURISTI2.jpg"],
    "Sport i Rekreacija": ["DSC09711.jpg","DSC09288.jpg","DSC09072.jpg","DSC06811.jpg","DSC06819.jpg","DSC07045.jpg"],
    "Ostalo": ["7 BIOSKOP1.jpg","DSC08973.jpg","DSC07967.jpg","20251121_160419(1)(1).jpg","Screenshot_20251116_233302_Instagram.png","DSC04944.jpg","6 BAZAR62.jpg"]
};

const galleriesContainer = document.getElementById("galleries");
for(const category in galleriesData){
    const section = document.createElement("div");
    section.classList.add("gallery-category");

    const title = document.createElement("div");
    title.classList.add("title");
    title.textContent = category;
    section.appendChild(title);

    const scroll = document.createElement("div");
    scroll.classList.add("gallery-scroll");

    const images = galleriesData[category];
    images.forEach((img,index)=>{
        const imgEl = document.createElement("img");
        imgEl.src="images/"+img;
        imgEl.dataset.category=category;
        imgEl.dataset.index=index;
        imgEl.addEventListener("click",()=>openLightbox(images,index,category));
        scroll.appendChild(imgEl);
    });

    section.appendChild(scroll);
    galleriesContainer.appendChild(section);
}

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCategory = document.getElementById("lightbox-category");
let currentImages = [];
let currentIndex = 0;

function openLightbox(imagesArray,index,category){
    currentImages = imagesArray;
    currentIndex = index;
    lightboxCategory.textContent = category;
    lightboxImg.src="images/"+currentImages[currentIndex];
    lightbox.style.display="flex";
}

function closeLightbox(){
    lightbox.style.display="none";
}

function nextImage(){
    currentIndex = (currentIndex + 1) % currentImages.length;
    lightboxImg.src="images/"+currentImages[currentIndex];
}

function prevImage(){
    currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
    lightboxImg.src="images/"+currentImages[currentIndex];
}

// Strelice tastature
document.onkeydown=function(e){
    if(lightbox.style.display==="flex"){
        if(e.key==="ArrowRight") nextImage();
        if(e.key==="ArrowLeft") prevImage();
        if(e.key==="Escape") closeLightbox();
    }
}
</script>
</body>
</html>