const batasLulus = 75;

function cekKelulusan(nilai) {
  if (typeof nilai !== "number" || nilai < 0 || nilai > 100) {
    return "Nilai tidak valid";
  }
  
  if (nilai >= batasLulus) {
    return "Lulus";
  } else {
    return "Perlu belajar lagi";
  }
}

console.log(cekKelulusan(90));
console.log(cekKelulusan(75));
console.log(cekKelulusan(60));

console.assert(cekKelulusan(90) === "Lulus", "Nilai 90 harus lulus");
console.assert(cekKelulusan(75) === "Lulus", "Nilai 75 harus lulus");
console.assert(cekKelulusan(60) === "Perlu belajar lagi", "Nilai 60 perlu belajar lagi");
console.assert(cekKelulusan("delapan puluh") === "Nilai tidak valid", "String harus tidak valid");
console.assert(cekKelulusan(120) === "Nilai tidak valid", "Nilai di atas 100 harus tidak valid");