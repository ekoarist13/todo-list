const kolom = document.getElementById("kolom");
const tombol = document.getElementById("tombol");
const daftar = document.getElementById("daftar");

tombol.addEventListener("click", function () {
  const tugas = kolom.value;
  if (tugas !== "") {
    daftar.innerHTML += "<li>" + tugas + "</li>";
    kolom.value = "";
  }
}); 