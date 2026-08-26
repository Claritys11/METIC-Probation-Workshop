/*
  Task 1 - Profil sederhana

  File ini adalah template.
  Salin ke submissions/<username-github>/javascript/task-01-profile.js
  lalu kerjakan salinannya.

  Tujuan:
  - Melatih console.log()
  - Melatih variabel const
  - Melatih tipe data dasar

  Cara menjalankan:
  node modules/03-basic-javascript/tasks/task-01-profile.js
*/

const nama = "Chelennisa Djaka Irbahaniifah Rif'At";
const jurusan = "RPL";
const angkatan = 2026;
const minatTeknologi = "ngoding";

console.log("Profil Peserta MokDev");
console.log(`Nama: ${nama}`);
console.log(`Jurusan: ${jurusan}`);
console.log(`Angkatan: ${angkatan}`);
console.log(`Minat teknologi: ${minatTeknologi}`);

console.assert(nama !== "nama", "Ganti nilai variabel nama");
console.assert(jurusan !== "jurusan", "Ganti nilai variabel jurusan");
console.assert(minatTeknologi !== "minatTeknologi", "Ganti nilai variabel minatTeknologi");
