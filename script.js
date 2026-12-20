const mehsullar = [
  { id: 1, name: "Queen", nov: "Burger", etnovu: "Dana əti", q80: 185000, q160: 2021, q240: 92, pendir: "Chedar pendiri", sogan: "Karamelizə olunmuş soğan", sous: ["Queen", "BBQ"], acililiq: "Acısız", sekil:"https://cdn-2.clopos.com/meatadore/262be4e9-7b0b-4618-a953-c050f29b8f88/detail@2x.webp", },
  { id: 2, name: "Karma", nov: "Burger", etnovu: "Dana əti", q80: 185000, q160: 2021, q240: 92, pendir: "Edam pendiri", sogan: "Soğansız", sous: "Mayonez", acililiq: "Acısız", diger: "Basdırma", sekil: "https://cdn-2.clopos.com/meatadore/de349683-c3b6-4e6b-ac57-24b524e8e5d3/detail@2x.webp" },
  { id: 3, name: "Mary Jane 🌶️", nov: "Burger", etnovu: "Dana əti", q80: 185000, q160: 2021, q240: 92, pendir: "Edam pendiri", sogan: "Karamelizə olunmuş soğan", sous: ["Mary Jane 🌶️", "BBQ"], acililiq: "Acılı 🌶️", sekil: "https://cdn-2.clopos.com/meatadore/047d679d-638d-45bc-9c8a-b212835956a8/detail@2x.webp" },
  { id: 4, name: "Classic", nov: "Burger", etnovu: "Dana əti", q80: 185000, q160: 2021, q240: 92, pendir: "Pendirsiz", sogan: "Soğansız", sous: ["Fake Mac", "BBQ"], acililiq: "Acısız", sekil: "https://cdn-2.clopos.com/meatadore/c48d1b79-a346-40e3-8e12-71f3ef5eda7c/detail@2x.webp" },
  { id: 5, name: "Rokfor", nov: "Burger", etnovu: "Dana əti", q80: 185000, q160: 2021, q240: 92, pendir: ["Chedar pendiri","Rokfor pendiri"], sogan: "Soğansız", sous: "Soussuz", acililiq: "Acısız", sekil: "https://cdn-2.clopos.com/meatadore/535a99b0-0e81-4efa-b4a2-562858245808/detail@2x.webp" },
  { id: 6, name: "Primetime 🌶️", nov: "Burger", etnovu: "Yağsız Qovurma", q80: 185000, q160: 2021, q240: 92, pendir: "Chedar pendiri", sogan: "Karamelizə olunmuş soğan", sous: ["Mary Jane 🌶️", "BBQ"], acililiq: "Acılı 🌶️", sekil: "https://cdn-2.clopos.com/meatadore/8fb93764-d0f3-4c2c-b9c2-ea4a977d1768/detail@2x.webp" },
  { id: 7, name: "Lord Of The Rings 🌶️", nov: "Burger", etnovu: "Dana əti", q80: 185000, q160: 2021, q240: 92, pendir: "Edam pendiri", sogan: "Soğan Halqaları", sous: "BBQ", acililiq: "Acılı 🌶️", diger: "Jalapeno 🌶️", sekil: "https://cdn-2.clopos.com/meatadore/06424222-e36f-44ed-a299-b2884474bd0e/detail@2x.webp" },
  { id: 8, name: "Mushroom Burger", nov: "Burger", etnovu: "Dana əti", q80: 185000, q160: 2021, q240: 92, pendir: "Chedar pendiri", sogan: "Karamelizə olunmuş soğan", sous: ["Queen", "BBQ"], acililiq: "Acısız", diger: "Göbələk", sekil: "https://cdn-2.clopos.com/meatadore/bf14e27f-e6a6-47e2-bace-61e2b2f2c011/detail@2x.webp" },
  { id: 9, name: "Cheeseburger", nov: "Burger", etnovu: "Dana əti", q80: 185000, q160: 2021, q240: 92, pendir: "Chedar pendiri", sogan: "Soğansız", sous: ["Fake Mac", "BBQ"], acililiq: "Acısız", sekil: "https://cdn-2.clopos.com/meatadore/13e44d3b-7f77-4cc6-9b9a-514034dcce17/detail@2x.webp" },
  { id: 10, name: "Old Fashion", nov: "Burger", etnovu: "Dana əti", q80: 185000, q160: 2021, q240: 92, pendir: "Chedar pendiri", sogan: "Təzə Soğan", sous: ["Queen", "BBQ"], acililiq: "Acısız", diger: "Turşu Xiyar", sekil: "https://cdn-2.clopos.com/meatadore/7fe4a03c-3476-4e1d-a6fa-0d0cb88c5d08/detail@2x.webp" },
  { id: 11, name: "Steak Burger", nov: "Burger", etnovu: "Steak (can əti)", q80: 185000, q160: 2021, q240: 92, pendir: "Chedar pendiri", sogan: "Karamelizə olunmuş soğan", sous: "Amerelo", acililiq: "Acısız", diger: "Aysberq", sekil: "https://cdn-2.clopos.com/meatadore/17edf89c-5302-45d4-8e34-9629120c8d73/detail@2x.webp" },
  { id: 12, name: "Jetlag Buster", nov: "Burger", etnovu: ["Dana əti","Yağsız Qovurma"] , q80: 185000, q160: 2021, q240: 92, pendir: "Chedar pendiri", sogan: "Karamelizə olunmuş soğan", sous: ["Queen", "BBQ"], acililiq: "Acısız", sekil: "https://cdn-2.clopos.com/meatadore/9c68ab1e-d4d7-411e-8d3e-c0af80c06f5a/detail@2x.webp" },
  { id: 13, name: "Fancy", nov: "Burger", etnovu: "Dana əti", q80: 185000, q160: 2021, q240: 92, pendir: "Chedar pendiri", sogan: "Soğansız", sous: ["Fake Mac", "BBQ"], acililiq: "Acısız", diger: "Bekon", sekil: "https://cdn-2.clopos.com/meatadore/5cdd2e18-430c-461e-866f-1d397c3485af/detail@2x.webp" },
  { id: 14, name: "Veggie", nov: "Burger", etnovu: "Ətsiz", q80: 185000, q160: 2021, q240: 92, pendir: "Edam pendiri", sogan: "Karamelizə olunmuş soğan", sous: ["Queen", "BBQ"], acililiq: "Acısız", diger: "Göbələk", sekil: "https://cdn-2.clopos.com/meatadore/209d8e3b-862f-4ba5-beab-86e8524332c3/detail@2x.webp" },
  { id: 15, name: "Chicken", nov: "Burger", etnovu: "Toyuq əti", q80: 185000, q160: 2021, q240: 92, pendir: "Chedar pendiri", sogan: "Soğansız", sous: ["Fake Mac", "BBQ"], acililiq: "Acısız", sekil: "https://cdn-2.clopos.com/meatadore/c1ccbc4f-1feb-4db2-86db-ef95a60000a7/detail@2x.webp" },
  { id: 16, name: "Chicken Rokfor", nov: "Burger", etnovu: "Toyuq əti", q80: 185000, q160: 2021, q240: 92, pendir: ["Chedar pendiri","Rokfor pendiri"], sogan: "Soğansız", sous: "Soussuz", acililiq: "Acısız", sekil: "https://cdn-2.clopos.com/meatadore/d6bdd7f0-a5d6-4ecd-9441-17359bcb2f87/detail@2x.webp" },
  /* 
{ id: 17, name: "Cubana Chicken", nov: "Burger", etnovu: "Toyuq əti", q80: 185000, q160: 2021, q240: 92, pendir: "Chedar pendiri", sogan: "Soğansız", sous: "Soussuz", acililiq: "Acısız", diger: ["Aysberq", "Coleslaw salatı"], sekil: "https://cdn-2.clopos.com/meatadore/5e93ea30-e7dd-4bcb-93ce-54c3a1f2cc47/detail@2x.webp" },
*/
  { id: 18, name: "Philly Cheesesteak", nov: "Cheesesteak", etnovu: "Steak (can əti)", q80: 185000, q160: 2021, q240: 92, pendir: "Chedar pendiri", sogan: "Karamelizə olunmuş soğan", sous: "Sriraça 🌶️", acililiq: "Acılı 🌶️", sekil: "https://cdn-2.clopos.com/meatadore/a7c0ba66-3dd2-48c4-bf7a-1e5adcc5c2e1/card43@3x.webp" },
  { id: 19, name: "Mushroom Cheesesteak", nov: "Cheesesteak", etnovu: "Steak (can əti)", q80: 185000, q160: 2021, q240: 92, pendir: "Chedar pendiri", sogan: "Karamelizə olunmuş soğan", sous: "Sriraça 🌶️", acililiq: "Acılı 🌶️", diger: "Göbələk", sekil: "https://cdn-2.clopos.com/meatadore/5da9a2a2-63a4-43a8-840a-5a6a8b9a5fef/card43@3x.webp" },
  { id: 20, name: "Blue Cheesesteak", nov: "Cheesesteak", etnovu: "Steak (can əti)", q80: 185000, q160: 2021, q240: 92, pendir: ["Chedar pendiri","Rokfor pendiri"], sogan: "Soğansız", sous: "Soussuz", acililiq: "Acısız", sekil: "https://cdn-2.clopos.com/meatadore/47e04737-3694-45bf-b343-9eb1c3e4223c/detail@3x.jpg" },
  { id: 21, name: "Chicago Style", nov: "Hot Dog", etnovu: "Sosis", q80: 185000, q160: 2021, q240: 92, pendir: "Pendirsiz", sogan: "Təzə Soğan", sous: ["Tomat sousu", "Xardal"], acililiq: "Acılı 🌶️", sekil: "https://cdn-2.clopos.com/meatadore/c9b4bfb1-25eb-41bf-9b18-ee4a18a59692/card43@2x.jpg" },
  { id: 22, name: "Cheese", nov: "Hot Dog", etnovu: "Sosis", q80: 185000, q160: 2021, q240: 92, pendir: "Chedar pendiri", sogan: "Təzə Soğan", sous: ["Tomat sousu", "Xardal"], acililiq: "Acılı 🌶️", sekil: "https://cdn-2.clopos.com/meatadore/2bb3ed51-be7f-43a7-b022-d2e6e25f7b58/card43@2x.jpg" },
  /* 
{ id: 23, name: "Coleslaw", nov: "Salat", etnovu: "Ətsiz", q80: 185000, q160: 2021, q240: 92, pendir: "Pendirsiz", sogan: "Soğansız", sous: "Mayonez", acililiq: "Acısız", sekil: "https://cdn-2.clopos.com/meatadore/97d075d0-636e-4884-aa79-ba8a0d57d59d/card43@2x.jpg" },
{ id: 24, name: "Sezar (toyuqlu)", nov: "Salat", etnovu: "Toyuq əti", q80: 185000, q160: 2021, q240: 92, pendir: "Parmezan", sogan: "Soğansız", sous: "Sezar", acililiq: "Acısız", sekil: "https://cdn-2.clopos.com/meatadore/61bbd2cd-0ee8-47db-87a4-c1519401da33/card43@3x.jpg" },
*/
  { id: 25, name: "Kartof Fri (Sadə)", nov: "Qarnir", etnovu: "Ətsiz", q80: 185000, q160: 2021, q240: 92, pendir: "Pendirsiz", sogan: "Soğansız", sous: "Soussuz", acililiq: "Acısız", sekil: "https://cdn-2.clopos.com/meatadore/9b8a5235-2653-4344-95f7-c3d2f70b2ab3/card43@3x.jpg" },
  { id: 26, name: "Kartof Fri (Ədvalı)", nov: "Qarnir", etnovu: "Ətsiz", q80: 185000, q160: 2021, q240: 92, pendir: "Pendirsiz", sogan: "Soğansız", sous: "Soussuz", acililiq: "Acısız", sekil: "https://cdn-2.clopos.com/meatadore/309a4e41-ae5b-4cfb-b121-1f53e6b2091b/card43@3x.jpg" },
  { id: 27, name: "Strips", nov: "Qarnir", etnovu: "Toyuq əti", q80: 185000, q160: 2021, q240: 92, pendir: "Pendirsiz", sogan: "Soğansız", sous: "Queen", acililiq: "Acısız", sekil: "https://cdn-2.clopos.com/meatadore/6ac1096a-8b40-4e9d-a6bb-736e5f077a0b/card43@3x.jpg" },
  { id: 28, name: "Kəndsayağı kartof fri", nov: "Qarnir", etnovu: "Ətsiz", q80: 185000, q160: 2021, q240: 92, pendir: "Pendirsiz", sogan: "Soğansız", sous: "Ranç", acililiq: "Acısız", sekil: "https://cdn-2.clopos.com/meatadore/080733aa-aa0d-45ea-88af-aa4c4ba50a07/card43@3x.jpg" },
  { id: 29, name: "Qaşıq fri", nov: "Qarnir", etnovu: "Ətsiz", q80: 185000, q160: 2021, q240: 92, pendir: "Pendirsiz", sogan: "Soğansız", sous: "Ranç", acililiq: "Acısız", sekil: "https://cdn-2.clopos.com/meatadore/14c7118e-6fde-4cb0-909f-ee9e9b80c46c/card43@3x.jpg" },
  { id: 30, name: "Cheez Whiz", nov: "Qarnir", etnovu: "Ətsiz", q80: 185000, q160: 2021, q240: 92, pendir: "Chedar pendiri", sogan: "Soğansız", sous: "Sriraça 🌶️", acililiq: "Acılı 🌶️", sekil: "https://cdn-2.clopos.com/meatadore/0085cf25-d560-4094-bde9-ebbdad24581c/card43@3x.jpg" },
  { id: 31, name: "Cheez Whiz və qovurmalı kartof fri", nov: "Qarnir", etnovu: "Yağsız Qovurma", q80: 185000, q160: 2021, q240: 92, pendir: "Chedar pendiri", sogan: "Soğansız", sous: "Sriraça 🌶️", acililiq: "Acılı 🌶️", sekil: "https://cdn-2.clopos.com/meatadore/7683e725-82ba-4a9e-810a-298bb3d30398/card43@3x.jpg" },
  { id: 32, name: "Nuggets", nov: "Qarnir", etnovu: "Toyuq əti", q80: 185000, q160: 2021, q240: 92, pendir: "Pendirsiz", sogan: "Soğansız", sous: "Queen", acililiq: "Acısız", sekil: "https://cdn-2.clopos.com/meatadore/afff6a14-8b0d-4b0a-b861-6fe053cfff4f/card43@3x.jpg" },
  { id: 33, name: "Soğan Halqaları", nov: "Qarnir", etnovu: "Ətsiz", q80: 185000, q160: 2021, q240: 92, pendir: "Pendirsiz", sogan: "Soğan Halqaları", sous: "Queen", acililiq: "Acısız", sekil: "https://cdn-2.clopos.com/meatadore/becf252a-e591-4089-970a-b8eaf467e440/card43@3x.jpg" },
  { id: 34, name: "Göbələk (edam pendirli)", nov: "Qarnir", etnovu: "Ətsiz", q80: 185000, q160: 2021, q240: 92, pendir: "Edam pendiri", sogan: "Soğansız", sous: "Soussuz", acililiq: "Acısız", sekil: "https://cdn-2.clopos.com/meatadore/b337751f-e2f1-4806-9158-e6c5ecc70688/card43@3x.jpg" },
  { id: 35, name: "Turşu xiyar", nov: "Qarnir", etnovu: "Ətsiz", q80: 185000, q160: 2021, q240: 92, pendir: "Pendirsiz", sogan: "Soğansız", sous: "Soussuz", acililiq: "Acısız", sekil: "https://cdn-2.clopos.com/meatadore/a6f58d29-3988-4762-9358-c9518ab598e8/card43@3x.jpg " },
];

const container = document.getElementById("container");
const name = document.getElementById('name')
const nov = document.getElementById('nov')
const etnovu = document.getElementById('etnovu')
const pendir = document.getElementById('pendir')
const sogan = document.getElementById('sogan')
const sous = document.getElementById('sous')
const acililiq = document.getElementById('acililiq')
const diger = document.getElementById('diger')
const search = document.getElementById('search')

const novler = [... new Set(mehsullar.map(item => item.nov.trim()))]
const etler = [...new Set(
    mehsullar.flatMap(item =>
        Array.isArray(item.etnovu) ? item.etnovu : [item.etnovu]
    )
)];
const pendirler = [...new Set(
    mehsullar.flatMap(item =>
        Array.isArray(item.pendir) ? item.pendir : [item.pendir]
    )
)];

const souslar = [...new Set(
    mehsullar.flatMap(item =>
        Array.isArray(item.sous) ? item.sous : [item.sous]
    )
)];

const soganlar = [...new Set(mehsullar.map(item => item.sogan.trim()))];
const acililiqlar = [...new Set(mehsullar.map(item => item.acililiq.trim()))];
const digerler = [...new Set( mehsullar.flatMap(item => Array.isArray(item.diger) ? item.diger : [item.diger] ))].filter(Boolean);

function goster(list) {
    container.innerHTML = list.map(item => `
      <div onclick="location.href='detail.htm?id=${item.id}'" class="bg-white rounded-lg shadow-sm hover:shadow-lg transition overflow-hidden cursor-pointer border border-gray-100">
          <div class="relative">
          <img src="${item.sekil}" alt="${item.name} ${item.nov}" class="w-full h-44 object-cover">
          <span class="absolute top-2 left-2 bg-black/60 text-white text-xs px-2 py-1 rounded">${item.nov}</span>
          <span class="absolute top-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded text-[11px] px-2 py-0.5 rounded ${item.acililiq === "Acılı 🌶️" ? "bg-red-500 text-white" : "hidden"}">
                ${item.acililiq}
            </span>
          </div>

          <div class="p-3"> 
                <h3 class="text-red-600 font-bold text-lg">${item.name}</h3>

                <p class="text-gray-500 text-sm mt-1">
                    ${Array.isArray(item.etnovu) ? item.etnovu.join(" • ") : item.etnovu} • ${Array.isArray(item.pendir) ? item.pendir.join(" • ") : item.pendir} • ${item.sogan}
                </p>

                <div class="flex gap-2 mt-2 flex-wrap">

                    <span class="text-[11px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                        ${Array.isArray(item.sous) ? item.sous.join(" • ") : item.sous}
                    </span>
                    ${item.diger ? `<span class="text-[11px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded">${Array.isArray(item.diger) ? item.diger.join(" • ") : item.diger}</span>`: ""}
                </div>
          </div>
      </div>
    `).join('');
}

goster(mehsullar)

novler.forEach(function(m){
    nov.innerHTML += `<option value="${m}">${m}</option>`
})

etler.forEach(function(m){
    etnovu.innerHTML += `<option value="${m}">${m}</option>`
})

pendirler.forEach(function(m){
    pendir.innerHTML += `<option value="${m}">${m}</option>`
})

souslar.forEach(function(m){
    sous.innerHTML += `<option value="${m}">${m}</option>`
})

soganlar.forEach(function(m) {
    sogan.innerHTML += `<option value="${m}">${m}</option>`;
});

acililiqlar.forEach(function(m) {
    acililiq.innerHTML += `<option value="${m}">${m}</option>`;
});

digerler.forEach(function(m) {
    diger.innerHTML += `<option value="${m}">${m}</option>`;
});

function filtermehsullar() {
    const sozler = search.value.toLowerCase().trim().split(/\s+/);

    const netice = mehsullar.filter(function(item) {

        const metn = Object.values(item).join(" ").toLowerCase();

        return sozler.every(function(soz) {
            return metn.includes(soz);
        }) &&

        (!nov.value || item.nov === nov.value) &&

        (!etnovu.value ||
            (Array.isArray(item.etnovu)
                ? item.etnovu.includes(etnovu.value)
                : item.etnovu === etnovu.value)
        ) &&

        (!pendir.value ||
            (Array.isArray(item.pendir)
                ? item.pendir.includes(pendir.value)
                : item.pendir === pendir.value)
        ) &&

        (!sogan.value || item.sogan === sogan.value) &&

        (!sous.value ||
            (Array.isArray(item.sous)
                ? item.sous.includes(sous.value)
                : item.sous === sous.value)
        ) &&

        (!acililiq.value || item.acililiq.trim() === acililiq.value) &&

        (!diger.value ||
            (Array.isArray(item.diger)
                ? item.diger.includes(diger.value)
                : item.diger === diger.value)
        );
    });

    goster(netice);
}

nov.addEventListener("change", filtermehsullar);
etnovu.addEventListener("change", filtermehsullar);
pendir.addEventListener("change", filtermehsullar);
sogan.addEventListener("change", filtermehsullar);
sous.addEventListener("change", filtermehsullar);
acililiq.addEventListener("change", filtermehsullar);
diger.addEventListener("change", filtermehsullar);
search.addEventListener("input", filtermehsullar);

function sifirla() {
    nov.value = "";
    etnovu.value = "";
    pendir.value = "";
    sogan.value = "";
    sous.value = "";
    acililiq.value = "";
    diger.value = "";
    search.value = "";

    goster(mehsullar);
}