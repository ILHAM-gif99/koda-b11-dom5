const item = [
  "Arsenal",
  "Man. City",
  "Brighton",
  "Liverpool",
  "Leeds United",
  "Brentford",
  "Aston Villa",
  "Newcastle",
  "Hull City",
  "Chelsea",
  "Bournemouth",
  "Tottenham",
  "Nottingham",
  "Everton",
  "Conventry",
  "Sunderland",
  "Fulham",
  "Crystal Palace",
  "Ipswich",
  "Manchester United",
  "Barnet",
  "Salfort",
  "Chesterfield",
  "Tranmere",
  "Grimsby",
];

const url = new URL(window.location.href);
const page = Number(url.searchParams.get("page")) || 1;
const search = url.searchParams.get("search") || "";
const limit = 5;
const filtered = item.filter((data) => {
  return data.toLowerCase().includes(search.toLowerCase());
});

const offset = (page - 1) * limit;
const end = offset + limit;
const final = filtered.slice(offset, end);
const totalPage = Math.ceil(filtered.length / limit);
const num = document.createElement("div");
document.body.prepend(num);
num.setAttribute("class", "no");

for (let i = 1; i <= totalPage; i++) {
  const no = document.createElement("a");
  num.append(no);
  no.setAttribute("class", "nomor");
  no.setAttribute("href", "index.html?page=" + i + "&search=" + search);
  no.textContent = i;
}

const isi = document.createElement("div");
document.body.prepend(isi);
isi.setAttribute("class", "isi");

for (let i = 0; i < final.length; i++) {
  const full = document.createElement("div");
  isi.append(full);
  if (i % 2 == 0) {
    full.setAttribute("class", "genap");
  } else {
    full.setAttribute("class", "ganjil");
  }
  full.textContent = final[i];
}

const head = document.createElement("div");
head.setAttribute("class", "head");
head.textContent = "Klasemen Liga Inggris";

document.body.prepend(head);
