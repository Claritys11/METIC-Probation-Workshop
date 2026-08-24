
const daftarPeserta = [
  { nama: "Ayu Lestari", kelas: "X RPL 1", ikutMETIC: true },
  { nama: "Bagas Saputra", kelas: "X RPL 1", ikutMETIC: false },
  { nama: "Citra Dewi", kelas: "X RPL 2", ikutMETIC: true },
  { nama: "Dimas Prakoso", kelas: "X RPL 2", ikutMETIC: false },
  { nama: "Eka Wulandari", kelas: "X RPL 3", ikutMETIC: true },
];

const anggotaMETIC = daftarPeserta.filter(peserta => peserta.ikutMETIC === true);

const namaAnggotaMETIC = anggotaMETIC.map(anggota => anggota.nama);

console.log("Daftar anggota METIC:");
console.log(namaAnggotaMETIC);
console.log(`Total anggota METIC: ${namaAnggotaMETIC.length} orang`);

console.assert(anggotaMETIC.length === 3, "Harusnya ada 3 anggota METIC");
console.assert(namaAnggotaMETIC.includes("Ayu Lestari"), "Ayu Lestari harus ada");
console.assert(!namaAnggotaMETIC.includes("Bagas Saputra"), "Bagas Saputra tidak ikut METIC");