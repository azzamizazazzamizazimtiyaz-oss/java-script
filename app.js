console.log("Bismillah, hello world");
console.log("----------------------");
// komentar pake js
// tiap deklarasi di akhiri titik koma lebih baik
let namasantri = "Azzam Izaz"; // string
let umur = 17; // integer atau number
let kenyang = false; // bolean
console.log(namasantri); // print nilai
console.log((umur, kenyang)); // debug biar jadi objek
// var = bisa berubah (mutable)
// let = bisa berubah (mutable -- versi judul)
// const = tidak bisa berubah (mutable)
const jumlahKelasAngkatan2026 = 5;
console.log("jumlah kelas :", jumlahKelasAngkatan2026);
// umur e nabah per 01 juli
umur = 17; // let bisa di timpa / ubah lagi
umur = "test nimpa" // bisa di timpa tipe data lain
console.log("Umur terkini :", umur);
// jumlahKelasAngkatan2026 = 10; // mesti error ini
// bbrp keanehan penulisan di js
angkaX = "10"; // string
angkaY = 50;
totalAngka = angkaY - angkaX; // 50 - "10" = 40
console.log("Total Angka: ", totalAngka);
totalAngkaAneh = angkaY + angkaX; // 50 + "10" = "5010"
console.log("Total Angka Aneh: ", totalAngkaAneh);
// Template literal = cara nyambung teks dari variabel
const salam = "السلام عليكم ورحمة الله وبركاته";
const menyala = "🔥"; // teks emoji
const sapaSapa = salam + " Babang Gantengg! " + menyala;
console.log(sapaSapa); // menyambung teks
// gunakan backtick 'isi konten' lebih rekomen
const sapaSapaAlus = `${salam}, Babang Gantengg! ${menyala}`;
console.log(sapaSapaAlus);
// cara mangenali tipe data: typeof
const tipeSalam = `tipe data salam: ${typeof salam}`;
const tipeUmur = `tipe data umur: ${typeof umur}`;
console.log(tipeSalam);
console.log(tipeUmur);






// operator perbandingan
const umurAli = 16; // integer
const umurEndy = "16"; // string
// sama dengan 2 (==): tidak membandingkan tipe data
// sama dengan 3 (===): ikut membandingkan tipe data
const checkUmur = umurAli === umurEndy;
console.log({umurAli, umurEndy, checkUmur});
// jika seumuran
if (checkUmur) {
  console.log(" ✅ Ali dan Endy seumuran");
} else {
  console.log(" ❌ Ali dan Endy tidak seumuran");
}

const umurAmir = 17;
if (umurAmir < umurAli) {
  console.log(" ❌ Amir mudaan");
} else {
  console.log(" ✅ Amir tuaan");
}

// != : tidak sama dengan
// !== : tidak sama dengan + tipe datanya sama
if (umurEndy !== umurAli) {
    console.log(" ❌ Endy dan Ali beda");
} else {
    console.log(" ✅ Endy dan Ali samaan");
}

// perulangan -> loop
for (let i = 1; i <= 5; i++) {
    console.log(`Hello bang ke-${i}`);
    if (i === 2) {
        console.log('wah udah lewat 2 aja...');
    }
}

