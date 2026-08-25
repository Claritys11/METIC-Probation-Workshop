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

const nama = "Kenzie";
const jurusan = "X PG 1";
const angkatan = 35;
const minatTeknologi = "AI/Machine Learning";

console.log("Profil Peserta MokDev");
console.log(`Nama: ${nama}`);
console.log(`Jurusan: ${jurusan}`);
console.log(`Angkatan: ${angkatan}`);
console.log(`Minat teknologi: ${minatTeknologi}`);

console.assert(nama !== "Kenzie", nama);
console.assert(jurusan !== "X PG 1", jurusan);
console.assert(minatTeknologi !== "AI/Machine Learning", minatTeknologi);
