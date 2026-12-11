function tampilkanPesan() {
    alert("Selamat datang di Website Wisata GunSin!");
}

function gantiWarna() {
    document.body.style.backgroundColor = "lightyellow";
}

function tampilkanJam() {
    var elemenJam = document.getElementById("jam");
    if (elemenJam) {
        elemenJam.textContent = new Date().toLocaleTimeString("id-ID");
    }
}
setInterval(tampilkanJam, 1000);
tampilkanJam();

function kirimPesan(event) {
    event.preventDefault();
    var nama = document.getElementById("nama").value;
    document.getElementById("hasil").textContent =
        "Terima kasih " + nama + ", pesan berhasil dikirim!";
    document.getElementById("formKontak").reset();
}
