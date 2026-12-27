let tenDangNhap = localStorage.getItem("nguoiDungHienTai");

let avatar = document.querySelector(".avatar");

if (avatar) {
    avatar.textContent = tenDangNhap;
}

// Lấy dữ liệu bài viết
let danhSach = JSON.parse(localStorage.getItem("danhSachBaiViet")) || [];

let oTimKiem = document.getElementById("search");
let oDanhMuc = document.getElementById("category");
let oSapXep = document.getElementById("sort");

let khuVucTaiNguyen = document.getElementById("items");
let khuVucDaLuu = document.getElementById("saved_items");


// Tạo thẻ bài viết
function taoThe(baiViet) {

    let the = document.createElement("div");
    the.className = "item";

    let nguoiDang = document.createElement("h3");
    nguoiDang.textContent = baiViet.nguoiDang;

    let danhMuc = document.createElement("p");
    danhMuc.textContent = "Category: " + baiViet.nhan;

    let noiDung = document.createElement("p");
    noiDung.textContent = baiViet.noiDung || "";

    let tep = document.createElement("p");

    if (baiViet.tepDinhKem) {
        tep.textContent = "Attachment: " + baiViet.tepDinhKem.ten;
    }

    let thongTin = document.createElement("small");
    thongTin.className = "post-info";
    thongTin.textContent =
        "Likes: " + baiViet.like.length +
        " | Comments: " + baiViet.comment.length;

    // Không tạo nút Save ở đây

    the.append(
        nguoiDang,
        danhMuc,
        noiDung,
        tep,
        thongTin
    );

    return the;
}


// Hiển thị Resource Library
function hienThiTaiNguyen() {

    khuVucTaiNguyen.innerHTML = "";

    let tuKhoa = oTimKiem.value.toLowerCase().trim();
    let danhMucChon = oDanhMuc.value;
    let cachSapXep = oSapXep.value;

    // Tìm kiếm và lọc
    let ketQua = danhSach.filter(function (bv) {

        let noiDung = (bv.noiDung || "").toLowerCase();
        let nguoiDang = (bv.nguoiDang || "").toLowerCase();
        let nhan = (bv.nhan || "").toLowerCase();

        let tenFile = "";

        if (bv.tepDinhKem) {
            tenFile = bv.tepDinhKem.ten.toLowerCase();
        }

        let dungTuKhoa =
            noiDung.includes(tuKhoa) ||
            nguoiDang.includes(tuKhoa) ||
            nhan.includes(tuKhoa) ||
            tenFile.includes(tuKhoa);

        let dungDanhMuc =
            danhMucChon === "" || bv.nhan === danhMucChon;

        return dungTuKhoa && dungDanhMuc;
    });

    // Sắp xếp
    if (cachSapXep === "newest") {
        ketQua.sort((a, b) => Number(b.id) - Number(a.id));
    }

    if (cachSapXep === "oldest") {
        ketQua.sort((a, b) => Number(a.id) - Number(b.id));
    }

    if (cachSapXep === "popular") {
        ketQua.sort((a, b) => b.like.length - a.like.length);
    }

    // Hiển thị kết quả
    if (ketQua.length === 0) {
        khuVucTaiNguyen.textContent = "No resources found.";
    }

    ketQua.forEach(function (bv) {
        khuVucTaiNguyen.appendChild(taoThe(bv));
    });
}


// Hiển thị Saved
function hienThiDaLuu() {

    khuVucDaLuu.innerHTML = "";

    let danhSachDaLuu = danhSach.filter(function (bv) {
        return bv.save.includes(tenDangNhap);
    });

    if (danhSachDaLuu.length === 0) {
        khuVucDaLuu.textContent = "You have not saved any resources.";
    }

    danhSachDaLuu.forEach(function (bv) {
        khuVucDaLuu.appendChild(taoThe(bv));
    });
}


// Hiển thị cả hai khu vực
function hienThi() {

    danhSach = JSON.parse(localStorage.getItem("danhSachBaiViet")) || [];

    hienThiTaiNguyen();
    hienThiDaLuu();
}


oTimKiem.addEventListener("input", hienThi);

oDanhMuc.addEventListener("change", hienThi);

oSapXep.addEventListener("change", hienThi);

hienThi();


let menuAvatar = document.getElementById("menu_avatar");

// bấm avatar: mở hoặc đóng menu
document.getElementById("nut_avatar").addEventListener("click", () => {
    menuAvatar.classList.toggle("hien");
});

// Log out: xóa người dùng hiện tại rồi về trang đăng nhập
document.getElementById("nut_dang_xuat").addEventListener("click", () => {
    localStorage.removeItem("nguoiDungHienTai");
    window.location.href = "login.html";
});