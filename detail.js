const params = new URLSearchParams(location.search)

const id = Number(params.get('id'))

const mehsulid = mehsullar.find(item => item.id === id)

const detail = document.getElementById('detail')

if(mehsulid) {
    detail.innerHTML = `
        <a href="index.htm" class="text-[#d22e12] text-sm hover:underline">← Məhsullara qayıt</a>

            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-4">

                <div class="lg:col-span-2">
                    <div class="bg-white rounded-xl shadow-sm overflow-hidden">
                        <img src="${mehsulid.sekil}" alt="Mehsul" class="w-full h-96 object-cover">
                    </div>

                    <div>
                        <div class="bg-white rounded-xl shadow-sm mt-6 p-6 sticky top-6">
                            <h1 class="text-xl font-bold text-gray-800">${mehsulid.nov}</h1>
                            <p class="text-[#d22e12] font-extrabold text-3xl mt-3">${mehsulid.name}</p>
                            <p class="text-gray-500 text-sm mt-2">${Array.isArray(mehsulid.etnovu) ? mehsulid.etnovu.join(" • ") : mehsulid.etnovu} • ${Array.isArray(mehsulid.pendir) ? mehsulid.pendir.join(" • ") : mehsulid.pendir } • ${mehsulid.sogan} • ${Array.isArray(mehsulid.sous) ? mehsulid.sous.join(" • ") : mehsulid.sous} • ${mehsulid.acililiq} ${mehsulid.diger ? `• ${Array.isArray(mehsulid.diger) ? mehsulid.diger.join(" • ") : mehsulid.diger}` : ""}</p>
                        </div>
                    </div>

                    <div class="bg-white rounded-xl shadow-sm mt-6 p-6">
                    <h2 class="text-lg font-bold text-gray-800 mb-4">Xüsusiyyətlər</h2>
                    <div class="grid grid-cols-2 gap-y-4 text-sm">
                        <p class="text-gray-500">Məhsulun növü</p>  <p class="text-gray-800 font-medium">${mehsulid.nov}</p>
                        <p class="text-gray-500">Ət</p>     <p class="text-gray-800 font-medium">${Array.isArray(mehsulid.etnovu) ? mehsulid.etnovu.join(" • ") : mehsulid.etnovu}</p>
                        <p class="text-gray-500">Pendir</p>     <p class="text-gray-800 font-medium">${Array.isArray(mehsulid.pendir) ? mehsulid.pendir.join(" • ") : mehsulid.pendir}</p>
                        <p class="text-gray-500">Soğan</p>     <p class="text-gray-800 font-medium">${mehsulid.sogan}</p>
                        <p class="text-gray-500">Sous</p>     <p class="text-gray-800 font-medium"> ${Array.isArray(mehsulid.sous) ? mehsulid.sous.join(" • ") : mehsulid.sous} </p>
                        <p class="text-gray-500">Acılılıq</p>     <p class="text-gray-800 font-medium">${mehsulid.acililiq}</p>
                        ${mehsulid.diger ? `<p class="text-gray-500">Digər</p>  <p class="text-gray-800 font-medium">${Array.isArray(mehsulid.diger) ? mehsulid.diger.join(" • ") : mehsulid.diger}</p>` : ""}
                      
                    </div>
                    </div>

                    <!-- Təsvir -->
                    <!--
                        <div class="bg-white rounded-xl shadow-sm mt-6 p-6">
                        <h2 class="text-lg font-bold text-gray-800 mb-3">Təsvir</h2>
                        <p class="text-gray-600 text-sm leading-relaxed">
                            ${mehsulid.qeyd}
                        </p>
                        </div>
                    -->

                </div>

            </div>
    `
} else { detail.innerHTML = 'Mehsul tapilmadi!!!' }