document.addEventListener('DOMContentLoaded', function() {
  var form = document.getElementById('messageForm');
  var hasilPesan = document.getElementById('hasilPesan');
  var riwayatPesan = document.getElementById('riwayatPesan');

  if (form && hasilPesan && riwayatPesan) {
    form.onsubmit = function(e) {
      e.preventDefault();
      var nama = document.getElementById('nama').value;
      var email = document.getElementById('email').value;
      var pesan = document.getElementById('pesan').value;
      hasilPesan.innerHTML =
        "<div class='alert alert-success'>Terima kasih, <b>" + nama + "</b>! Pesan Anda sudah terkirim.</div>";

      // Tambahkan ke tabel riwayat
      var row = document.createElement('tr');
      row.innerHTML =
        "<td>" + nama + "</td>" +
        "<td>" + email + "</td>" +
        "<td>" + pesan + "</td>";
      riwayatPesan.appendChild(row);

      form.reset();
    };
  }
});