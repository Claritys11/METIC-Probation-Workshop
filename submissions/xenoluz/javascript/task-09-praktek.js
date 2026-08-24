const students = [
    { name: "Bagas", score: 80, isActive: true },
    { name: "Alfiandi", score: 90, isActive: false },
    { name: "Rizky", score: 70, isActive: true },
    { name: "Dewi", score: 85, isActive: false },
    { name: "Siti", score: 65, isActive: true },
];

// Ambil siswa yang aktif dan memiliki nilai di atas 75
// Nilai 75 ke atas berarti lulus, di bawah berarti remidi
// output nya: "Nama dinyatakan Lulus dengan nilai .. ""|

// me
students.forEach((student) => {
    let gradMark;

    if (!student.isActive) return;

    if (student.score > 75) {
        gradMark = "Lulus";
    } else {
        gradMark = "Tidak lulus";
    }

    console.log(`${student.name} dinyatakan ${gradMark} dengan nilai ${student.score}`);
});

students
    .filter((d) => d.isActive)
    .forEach((d) =>
        console.log(`${students.name}, dinyatakan ${d.score > 75 ? "Lulus" : "Tidak lulus"} dengan nilai ${d.score}`),
    );
