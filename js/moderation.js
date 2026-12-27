// Chỉ cho phép admin truy cập
let tenDangNhap = localStorage.getItem("nguoiDungHienTai");

if (tenDangNhap !== "admin") {
    alert("You do not have permission to access this page.");
    window.location.href = "../index.html";
}

// Hiển thị avatar
let avatar = document.querySelector(".avatar");

if (avatar) {
    avatar.textContent = tenDangNhap;
}

// Lấy dữ liệu
let danhSachBaoCao = getData("danhSachBaoCao");
let danhSachBaiViet = getData("danhSachBaiViet");

let khuVucBaoCao = document.getElementById("report_list");


// Hiển thị báo cáo
function hienThiBaoCao() {

    khuVucBaoCao.innerHTML = "";

    if (danhSachBaoCao.length === 0) {
        khuVucBaoCao.textContent = "No reported posts.";
        return;
    }

    danhSachBaoCao.forEach(function (baoCao) {

        let baiViet = danhSachBaiViet.find(function (bv) {
            return bv.id === baoCao.baiVietId;
        });

        let the = document.createElement("div");
        the.className = "report_item";

        let tieuDe = document.createElement("h3");
        tieuDe.textContent = "Reported post";

        let nguoiDang = document.createElement("p");
        nguoiDang.textContent =
            "Post owner: " + baoCao.nguoiBiBaoCao;

        let nguoiBaoCao = document.createElement("p");
        nguoiBaoCao.textContent =
            "Reported by: " + baoCao.nguoiBaoCao;

        let lyDo = document.createElement("p");
        lyDo.textContent = "Reason: " + baoCao.lyDo;

        let trangThai = document.createElement("p");
        trangThai.textContent =
            "Status: " + baoCao.trangThai;

        let noiDung = document.createElement("p");

        if (baiViet) {
            noiDung.textContent =
                "Post content: " + baiViet.noiDung;
        } else {
            noiDung.textContent = "This post no longer exists.";
        }

        the.append(
            tieuDe,
            nguoiDang,
            nguoiBaoCao,
            lyDo,
            trangThai,
            noiDung
        );

        khuVucBaoCao.appendChild(the);
    });
}


// Chạy khi mở trang
hienThiBaoCao();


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