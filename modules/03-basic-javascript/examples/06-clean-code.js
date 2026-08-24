// Kasus
// Diberikan daftar data siswa. Buat fungsi yang mengambil hanya siswa yang aktif, lalu tentukan status nilainya: Lulus (nilai
// ≥ 75) atau Remidi (nilai < 75), kemudian kembalikan format teks data baru yang rapi.

const students = [
  { name: "Budi", score: 80, isActive: true },
  { name: "Siti", score: 65, isActive: false },
  { name: "Andi", score: 90, isActive: true },
  { name: "Riko", score: 70, isActive: true },
  { name: "Bagus", score: 60, isActive: false }
];

const KKM = 75;
let status

function checkStudents(studentList) {
  return students
      .filter((student) => student.isActive)
      .map((student) => {
        // const status = student.score >= KKM ? "LULUS" : "TIDAK LULUS";
        if (student.score >= KKM) {
          status = "LULUS"
        } else {
          status = "Tidak LULUS"
        }
        const textRapi = `siswa ${student.name} dinyatakan ${status} karena nilainya ${student.score}`;
        return textRapi;
      })
}

console.log(checkStudents(students));

