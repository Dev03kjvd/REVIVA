// À PERSONNALISER
const WHATSAPP = "24165521272";
const SERVICES = [
 ["Voiture, intérieur et extérieur","Sièges et moquettes",20000],
 ["Siège de voiture","À l’unité",2500],
 ["Canapé 2 places","",8000],
 ["Canapé 3 places","",10000],
 ["Canapé 4 places ou d’angle","",14000],
 ["Matelas 1 place","",6500],
 ["Matelas 2 places","",8000],
 ["Chaise de table","À l’unité",2000],
 ["Tapis","",7000],
 ["Salon complet","Canapé, tapis et 4 chaises",30000]
];
const fcfa = n => n.toLocaleString("fr-FR") + " FCFA";
const HEURES = ["08:00","10:00","12:00","14:00","16:00"];
const $ = id => document.getElementById(id);
$("services").innerHTML = SERVICES.map(([n,d,p]) =>
 `<label class="s"><span><b>${n}</b><small>${d}</small></span><b>${fcfa(p)}</b><input type="number" min="0" max="50" step="1" value="0" inputmode="numeric" aria-label="Quantité : ${n}"></label>`).join("");
const qtes = () => [...document.querySelectorAll("#services input")].map(i => Math.max(0, parseInt(i.value) || 0));
const total = () => qtes().reduce((s, q, i) => s + q * SERVICES[i][2], 0);
$("services").addEventListener("input", () => $("total").textContent = "Total estimé : " + fcfa(total()));
$("heure").innerHTML = '<option value="">Choisir</option>' + HEURES.map(h => `<option>${h}</option>`).join("");
const t = new Date();
$("date").min = new Date(t - t.getTimezoneOffset()*6e4).toISOString().slice(0,10);
$("resa").addEventListener("submit", e => {
  e.preventDefault();
  const choix = qtes().map((q, i) => q ? `${q} x ${SERVICES[i][0]}` : "").filter(Boolean);
  if (!choix.length) return $("msg").textContent = "Indiquez une quantité pour au moins un service.";
  if (new Date($("date").value + "T" + $("heure").value) < new Date())
    return $("msg").textContent = "Ce créneau est déjà passé. Choisissez-en un autre.";
  const texte = `Bonjour, je souhaite réserver.\nServices : ${choix.join(", ")}\nTotal estimé : ${fcfa(total())}\nDate : ${$("date").value.split("-").reverse().join("/")} à ${$("heure").value}\nNom : ${$("nom").value}\nTéléphone : ${$("tel").value}\nAdresse : ${$("lieu").value}${$("desc").value.trim() ? "\nDescription : " + $("desc").value.trim() : ""}`;
  const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texte)}`;
  $("msg").innerHTML = `Demande prête. <a href="${url}" target="_blank" rel="noopener" style="color:var(--main)">Ouvrir WhatsApp</a> et appuyez sur Envoyer.`;
  window.open(url, "_blank", "noopener");
});
