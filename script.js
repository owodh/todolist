const input = document.getElementById("input");
const tambah = document.getElementById("tambah");
const daftar = document.getElementById("daftar");

let tugas = JSON.parse(localStorage.getItem("tugas")) || [];

// Ubah data lama (teks saja) menjadi objek
tugas = tugas.map(function (t) {
  return typeof t === "string" ? { teks: t, selesai: false } : t;
});

function simpan() {
  localStorage.setItem("tugas", JSON.stringify(tugas));
}

function tampilkan() {
  daftar.innerHTML = "";

  tugas.forEach(function (t, nomor) {
    const item = document.createElement("li");

    const tulisan = document.createElement("span");
    tulisan.textContent = t.teks;
    tulisan.style.cursor = "pointer";
    if (t.selesai) {
      tulisan.style.textDecoration = "line-through";
    }
    tulisan.addEventListener("click", function () {
      t.selesai = !t.selesai;
      simpan();
      tampilkan();
    });

    const hapus = document.createElement("button");
    hapus.textContent = "Buang";
    hapus.style.marginLeft = "8px";
    hapus.addEventListener("click", function () {
      tugas.splice(nomor, 1);
      simpan();
      tampilkan();
    });

    item.appendChild(tulisan);
    item.appendChild(hapus);
    daftar.appendChild(item);
  });
}

tambah.addEventListener("click", function () {
  if (input.value === "") {
    return;
  }
  tugas.push({ teks: input.value, selesai: false });
  input.value = "";
  simpan();
  tampilkan();
});

input.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    tambah.click();
  }
});

tampilkan();