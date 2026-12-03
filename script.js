const kolom = document.getElementById("kolom");
const tombol = document.getElementById("tombol");
const daftar = document.getElementById("daftar");

tombol.addEventListener("click", function () {
  const tugas = kolom.value;

  if (tugas !== "") {
     const butir = document.createElement("li");
    butir.textContent = tugas;
    const hapus = document.createElement("button");
    hapus.textContent = "Hapus";
    hapus.addEventListener("click", function () {
      butir.remove();
    });
    butir.appendChild(hapus);
    daftar.appendChild(butir);
    kolom.value = "";
  }
}); 