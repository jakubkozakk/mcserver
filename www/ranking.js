async function aktualizujRanking() {
    const ranking = document.getElementById("ranking");
    if (!ranking) return;
    try {
        const odpowiedz = await fetch("baltop.json", { cache: "no-store" });
        if (!odpowiedz.ok) throw new Error("Błąd pobierania");
        const gracze = await odpowiedz.json();
        if (!Array.isArray(gracze)) throw new Error("Błąd formatu");
        gracze.sort((a, b) => b.balance - a.balance);
        ranking.replaceChildren();

        if (!gracze.length) {
            const info = document.createElement("p");
            info.style.gridColumn = "1 / -1";
            info.textContent = "Oczekiwanie na pierwszy ranking...";
            ranking.append(info);
            return;
        }

        gracze.slice(0, 3).forEach((gracz, i) => {
            const miejsce = document.createElement("div");
            miejsce.className = "ranking-gracz miejsce-" + (i + 1);
            const pozycja = document.createElement("strong");
            pozycja.textContent = "#" + (i + 1);
            const glowa = document.createElement("img");
            glowa.className = "ranking-glowa";
            glowa.alt = "Skin gracza " + gracz.nick;
            glowa.src = "https://mc-heads.net/avatar/" +
                encodeURIComponent(gracz.nick) + "/100";
            glowa.addEventListener("error", () => {
                glowa.src = "https://mc-heads.net/avatar/MHF_Steve/100";
            }, { once: true });
            const nick = document.createElement("span");
            nick.className = "ranking-nick";
            nick.textContent = gracz.nick;
            const balance = document.createElement("span");
            balance.className = "ranking-balance";
            balance.textContent = Number(gracz.balance).toLocaleString("pl-PL") + " $";
            miejsce.append(pozycja, glowa, nick, balance);
            ranking.appendChild(miejsce);
        });
    } catch (error) {
        if (!ranking.querySelector(".ranking-gracz")) {
            ranking.textContent = "Ranking chwilowo niedostępny";
        }
    }
}
aktualizujRanking();
setInterval(aktualizujRanking, 60000);
