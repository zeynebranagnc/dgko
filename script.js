// Yıldızlı Gece Gökyüzü Efekti
const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');

let width, height, stars = [], shootingStars = [];

function initCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    stars = [];
    
    // Ekran boyutuna göre yıldız sayısı
    const starCount = Math.floor((width * height) / 4500);
    const colors = ['#ffffff', '#e2d4ff', '#c8b6ff', '#f3e8ff'];

    for (let i = 0; i < starCount; i++) {
        stars.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 1.6 + 0.3,
            color: colors[Math.floor(Math.random() * colors.length)],
            alpha: Math.random(),
            speed: Math.random() * 0.015 + 0.005
        });
    }
}

function createShootingStar() {
    if (Math.random() < 0.015 && shootingStars.length < 2) { // Nadiren kayan yıldız
        shootingStars.push({
            x: Math.random() * width,
            y: Math.random() * (height / 2),
            length: Math.random() * 80 + 40,
            speed: Math.random() * 8 + 6,
            angle: Math.PI / 4,
            opacity: 1
        });
    }
}

function animateStars() {
    ctx.clearRect(0, 0, width, height);

    // Sabit parıldayan yıldızlar
    stars.forEach(star => {
        star.alpha += star.speed;
        if (star.alpha > 1 || star.alpha < 0.1) {
            star.speed = -star.speed;
        }
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = star.color;
        ctx.globalAlpha = Math.max(0, Math.min(1, star.alpha));
        ctx.fill();
    });

    // Kayan yıldızlar
    createShootingStar();
    for (let i = shootingStars.length - 1; i >= 0; i--) {
        let s = shootingStars[i];
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(
            s.x - s.length * Math.cos(s.angle),
            s.y - s.length * Math.sin(s.angle)
        );
        ctx.strokeStyle = `rgba(226, 212, 255, ${s.opacity})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        s.x += s.speed * Math.cos(s.angle);
        s.y += s.speed * Math.sin(s.angle);
        s.opacity -= 0.02;

        if (s.opacity <= 0) {
            shootingStars.splice(i, 1);
        }
    }

    ctx.globalAlpha = 1;
    requestAnimationFrame(animateStars);
}

window.addEventListener('resize', initCanvas);
initCanvas();
animateStars();

// Keşfet butonuna tıklayınca aşağı kaydırma
document.getElementById('enter-btn').addEventListener('click', () => {
    document.getElementById('universe-content').scrollIntoView({ behavior: 'smooth' });
});
// Takımyıldız Haritası Etkileşimi
const constellationSteps = [
    {
        badge: '01 · BAŞLANGIÇ',
        title: 'Bir Kadınlar Günü Mesajı',
        text: 'Daha önce mentleştiğimiz o kısa sohbet sayesinde hesabın DM kutumda duruyordu. Ben de hesabını görünce Kadınlar Günü mesajı atmak istemiştim. Sonrasında senin "arkadaşlık" teklifinle her şey başladı. İçimde bir yerlerde arkadaş olacağımızı biliyor gibiydim ama bu kadar yakınlaşacağımızı tahmin etmemiştim açıkçası :)'
    },
    {
        badge: '02 · YAPIŞKAN BAĞLANMAK',
        title: 'İlişkimiz',
        text: 'Birbirimizi tanıdıkça her gün anlatacak bir şeyler biriktirdik. Bazen en saçma şeylere güldük, bazen canımızı sıkan konuları açtık. Psikolojik olarak zor geçen dönemlerimde yanımda durman, bana verdiğin ilgi ve sevgi için sana hep minnettarım. Gerçekten birbirimizin vazgeçilmezi olduk diyebiliriz.'
    },
    {
        badge: '03 · YILDIZLAR',
        title: 'Yıldızların Metaforu',
        text: 'Sohbetlerimiz arasında ikimizin de yıldızlara ve gece gökyüzüne ilgi duyduğunu fark etmemiz bu evrenin temelini attı. Gökyüzü ve yıldızlar zamanla aramızdaki sevgiyi anlatan ortak bir dile, küçük bir metafora dönüştü. Yıldızlara dokunmak benim için her zaman sana dokunmak oldu. Umarım bir gün dokunabilirim.'
    },
    {
        badge: '04 · KEDİ VE KÖPEK',
        title: 'Her Şeye Rağmen...',
        text: 'Birbirimize genelde "ömrüm" diye seslenmemiz ve senin arada söylediğiniz o "bebeğim"ler (hoşuna giden şeyleri belli etmeyen kızlar bal olsaymış) içimi ısıtan en tatlı ayrıntılardan. Zaman zaman tartışsak da aramızdaki bağ sayesinde her seferinde orta yolu bulabiliyoruz; en sevdiğim özelliklerimizden biri de bu.'
    }
];

const starNodes = document.querySelectorAll('.star-node');
const detailBadge = document.getElementById('detail-badge');
const detailTitle = document.getElementById('detail-title');
const detailText = document.getElementById('detail-text');

starNodes.forEach((node) => {
    node.addEventListener('click', () => {
        const index = Number(node.dataset.step);
        const item = constellationSteps[index];
        if (!item) return;

        starNodes.forEach((n) => n.classList.remove('active'));
        node.classList.add('active');

        detailBadge.textContent = item.badge;
        detailTitle.textContent = item.title;
        detailText.textContent = item.text;
    });
});
function selectConstellationStep(index) {
    const item = constellationSteps[index];
    if (!item) return;

    const nodes = document.querySelectorAll('.star-node');
    const badge = document.getElementById('detail-badge');
    const title = document.getElementById('detail-title');
    const text = document.getElementById('detail-text');

    nodes.forEach((n) => n.classList.remove('active'));
    if (nodes[index]) {
        nodes[index].classList.add('active');
    }

    if (badge) badge.textContent = item.badge;
    if (title) title.textContent = item.title;
    if (text) text.textContent = item.text;
}
// 03. Open When Zarf Mektupları
const openWhenLetters = [
    {
        tag: 'OPEN WHEN · MORALLERİN BOZUKSA',
        title: 'Tek Başına Değilsin',
        paragraphs: [
            'Bazen günün hiç istediğin gibi gitmediğini ya da içine sığmayan bir ağırlık hissettiğini biliyorum. Benim zor zamanlarımda yanımda nasıl durduysan, ben de hep buradayım.',
            'Şu an derin bir nefes al ve unutma; her fırtınadan sonra gökyüzü yeniden açılıyor. Senin yanında olduğumu bilmen bile yeter. Seni çok seviyorum.'
        ]
    },
    {
        tag: 'OPEN WHEN · GÖKYÜZÜNE BAKTIĞINDA',
        title: 'Aynı Gökyüzünün Altında',
        paragraphs: [
            'Yıldızlara ve gece gökyüzüne bakmak ikimiz için hiçbir zaman sıradan bir şey olmadı; aramızdaki sevginin en sessiz ama en güçlü metaforuna dönüştü.',
            'Ne zaman gökyüzünde bir yıldız görsen, aklına bu evreni ve ikimizin kurduğu o özel bağı getir :)'
        ]
    },
    {
        tag: 'OPEN WHEN · BENİ ÖZLEDİĞİNDE',
        title: 'Bir Mesaj Uzağındayım',
        paragraphs: [
            'Gün kritiklerimiz, saçma sapan sohbetlerimiz ve o içten anlarımız aklına düştüğünde bu zarfı açmış olabilirsin.',
            'Ben de tam şu an belki de (muhtemelen) seninle konuşmanın ya da sana bir şeyler anlatmanın hayalini kuruyorum. Özlemek güzel, çünkü sevgimizi gösteriyor...'
        ]
    },
    {
        tag: 'OPEN WHEN · GÜLÜMSEMEK İSTEDİĞİNDE',
        title: 'Küçük Bir Tebessüm İçin',
        paragraphs: [
            'Aramızda geçen o tatlı hitapları ve gün içinde birbirimizle takıldığımız o anları düşün.',
            'En ufak bir gülümseme bile gününü güzelleştirmeye yeter. İyi ki varsın, iyi ki hayatımdasın.'
        ]
    }
];

function openEnvelope(index) {
    const letter = openWhenLetters[index];
    const modal = document.getElementById('letter-modal');
    const tagEl = document.getElementById('letter-tag');
    const titleEl = document.getElementById('letter-title');
    const bodyEl = document.getElementById('letter-body');

    if (!letter || !modal || !tagEl || !titleEl || !bodyEl) return;

    tagEl.textContent = letter.tag;
    titleEl.textContent = letter.title;
    bodyEl.innerHTML = letter.paragraphs.map((p) => `<p>${p}</p>`).join('');

    modal.classList.add('open');
}

function closeEnvelope() {
    const modal = document.getElementById('letter-modal');
    if (modal) {
        modal.classList.remove('open');
    }
}

function closeEnvelopeOnBackdrop(event) {
    if (event.target && event.target.id === 'letter-modal') {
        closeEnvelope();
    }
}