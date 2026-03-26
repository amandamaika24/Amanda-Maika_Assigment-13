// ----- Dynamic
// Alur Ganti warna pada menu nav untuk menjadikan dynamic
// 1. Membaca path
// 2. Jika pathnya sama maka akan menampilkan title yang sesuai
// 3. Logika dyncmic warna
// -- Jika pathnya sama maka akan berwarna merah
// -- Jika pathnya berbeda maka akan berwarna putih

window.addEventListener("DOMContentLoaded", function () {

  let currenPage = window.location.pathname;

  let navDummy = document.getElementById("navDummy");
  let navFetch = document.getElementById("navFetch");
  let navTitle = document.getElementById("nav-title");

  // 🔥 RESET DULU BIAR GA DOBEL
  navDummy.classList.remove("text-red-500", "text-white");
  navFetch.classList.remove("text-red-500", "text-white");

  // 🔥 HANDLE file:// (karena pathname bisa aneh)
  if (currenPage.includes("index.html") || currenPage === "/") {

    navTitle.innerText = "Content GIS - Dummy Data";

    navDummy.classList.add("text-red-500");
    navFetch.classList.add("text-white");

  } else if (currenPage.includes("fetch.html")) {

    navTitle.innerText = "Content GIS - API Data";

    navDummy.classList.add("text-white");
    navFetch.classList.add("text-red-500");
  }

});
