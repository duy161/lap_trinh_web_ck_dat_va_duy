let toi = localStorage.getItem("nguoiDungHienTai");
if (!toi) {
    window.location.href = "../login.html";
}

document.querySelector(".avatar").textContent = toi;
document.getElementById("ten_tai_khoan").textContent = toi;
if (toi === "admin") document.getElementById("admin_link").hidden = false;

// ===== Thông tin cá nhân =====
let hoSo = JSON.parse(localStorage.getItem("hoSo")) || {};   // { user1: {...}, user2: {...} }
let cuaToi = hoSo[toi] || {};

let oHoTen = document.getElementById("ho_ten");
let oEmail = document.getElementById("email");
let oGioiThieu = document.getElementById("gioi_thieu");

oHoTen.value = cuaToi.hoTen || "";
oEmail.value = cuaToi.email || "";
oGioiThieu.value = cuaToi.gioiThieu || "";

document.getElementById("form_ho_so").addEventListener("submit", (event) => {
    event.preventDefault();   // không tải lại trang
    hoSo[toi] = {
        hoTen: oHoTen.value.trim(),
        email: oEmail.value.trim(),
        gioiThieu: oGioiThieu.value.trim()
    };
    localStorage.setItem("hoSo", JSON.stringify(hoSo));
    alert("Đã lưu thông tin");
});

// ===== Thống kê =====
let danhSach = JSON.parse(localStorage.getItem("danhSachBaiViet")) || [];
let banBe = JSON.parse(localStorage.getItem("banBe")) || {};

let baiCuaToi = danhSach.filter(bv => bv.nguoiDang === toi);
let tongLike = 0;
baiCuaToi.forEach(bv => tongLike += bv.like.length);

document.getElementById("so_bai").textContent = baiCuaToi.length;
document.getElementById("so_tai_lieu").textContent = baiCuaToi.filter(bv => bv.tepDinhKem).length;
document.getElementById("so_da_luu").textContent = danhSach.filter(bv => bv.save.includes(toi)).length;
document.getElementById("so_like").textContent = tongLike;
document.getElementById("so_ban").textContent = (banBe[toi] || []).length;

// ===== Danh sách bài của tôi =====
let dsBai = document.getElementById("bai_cua_toi");

baiCuaToi.forEach(bv => {
    let dong = document.createElement("li");
    dong.textContent = "[" + bv.nhan + "] " + (bv.noiDung || bv.tepDinhKem.ten);
    dsBai.append(dong);
});

if (baiCuaToi.length === 0) dsBai.textContent = "Bạn chưa đăng bài nào.";

// ===== Menu avatar =====
document.getElementById("nut_avatar").addEventListener("click", () => {
    document.getElementById("menu_avatar").classList.toggle("hien");
});

document.getElementById("nut_dang_xuat").addEventListener("click", () => {
    localStorage.removeItem("nguoiDungHienTai");
    window.location.href = "../login.html";
});
