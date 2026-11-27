// Efeito de digitação no hero
const cargos = ["Informática para Internet", "Desenvolvimento Web", "Programação Mobile"];
const alvo = document.getElementById("typed");
let c = 0, l = 0, apagando = false;

function digitar() {
    const texto = cargos[c];
    alvo.textContent = texto.slice(0, l);

    if (!apagando && l < texto.length) {
        l++;
        setTimeout(digitar, 80);
    } else if (!apagando) {
        apagando = true;
        setTimeout(digitar, 1500);
    } else if (l > 0) {
        l--;
        setTimeout(digitar, 40);
    } else {
        apagando = false;
        c = (c + 1) % cargos.length;
        setTimeout(digitar, 300);
    }
}
digitar();

// Menu mobile
const toggle = document.querySelector(".nav-toggle");
const menu = document.querySelector(".nav-center");

toggle.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");
    toggle.setAttribute("aria-expanded", aberto);
});

menu.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
        menu.classList.remove("aberto");
        toggle.setAttribute("aria-expanded", "false");
    }
});

// Brilho que segue o mouse nos cards
document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", e.clientX - r.left + "px");
        card.style.setProperty("--my", e.clientY - r.top + "px");
    });
});

// Barras de skill e contadores animam quando aparecem na tela
const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        const el = entrada.target;

        if (el.dataset.nivel) {
            el.style.width = el.dataset.nivel + "%";
        } else if (el.dataset.count) {
            const total = +el.dataset.count;
            let n = 0;
            const passo = setInterval(() => {
                el.textContent = ++n;
                if (n >= total) clearInterval(passo);
            }, 250);
        }
        observador.unobserve(el);
    });
}, { threshold: 0.4 });

document.querySelectorAll("[data-nivel], [data-count]").forEach((el) => observador.observe(el));

// Link ativo no menu conforme a seção visível
const links = document.querySelectorAll(".nav-links a");
const secoes = document.querySelectorAll("main section");

const observaSecao = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            links.forEach((a) => a.classList.toggle("ativo", a.getAttribute("href") === "#" + entrada.target.id));
        }
    });
}, { rootMargin: "-40% 0px -55% 0px" });

secoes.forEach((s) => observaSecao.observe(s));

// WhatsApp: mensagem automática
const numero = "5511950744025";

function linkWhatsapp(texto) {
    return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
}

document.querySelectorAll("[data-whatsapp]").forEach((a) => {
    a.href = linkWhatsapp("Olá, Pedro! Vi seu portfólio e gostaria de conversar com você.");
});

// Formulário: valida e abre o WhatsApp com a mensagem pronta
const form = document.getElementById("form-contato");
const aviso = document.getElementById("erro");

function mostrarAviso(texto, ok) {
    aviso.textContent = texto;
    aviso.classList.toggle("sucesso", ok);
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nome = form.nome.value.trim();
    const email = form.email.value.trim();
    const msg = form.msg.value.trim();

    if (!nome || !email || !msg) {
        mostrarAviso("Preencha nome, e-mail e mensagem.", false);
        return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
        mostrarAviso("Digite um e-mail válido, como nome@email.com.", false);
        return;
    }

    mostrarAviso(`Obrigado, ${nome}! Abrindo o WhatsApp com a sua mensagem.`, true);

    const texto = `Olá, Pedro! Meu nome é ${nome} (${email}).\n\n${msg}`;
    setTimeout(() => {
        window.location.href = linkWhatsapp(texto);
        form.reset();
    }, 1200);
});

// Ano do rodapé
document.getElementById("ano").textContent = new Date().getFullYear();