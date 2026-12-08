function pesan(produk) {

    let nomor = "85600762955";

    let pesan = "Halo D'Key, saya tertarik untuk memesan " + produk +
                ". Apakah produknya masih tersedia?";

    let url = "https://wa.me/" + nomor +
              "?text=" + encodeURIComponent(pesan);

    window.open(url, "_blank");
}