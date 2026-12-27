let toi = localStorage.getItem("nguoiDungHienTai");
if (!toi) window.location.href = "../login.html";
let danhSachNguoiDung = JSON.parse(localStorage.getItem("danhSachNguoiDung")) || [];


document.querySelectorAll(".avatar").forEach(a => a.textContent = toi);

// Danh sách tài khoản mẫu
let tatCa = [];
for (let i = 0; i < danhSachNguoiDung.length; i++){
    tatCa.push(danhSachNguoiDung[i].ten)
};

let banBe = JSON.parse(localStorage.getItem("banBe")) || {};

function laBan(ten) {
    return (banBe[toi] || []).includes(ten);
}

function doiBan(ten) {
    if (laBan(ten)) {
        banBe[toi] = banBe[toi].filter(t => t !== ten);
        banBe[ten] = (banBe[ten] || []).filter(t => t !== toi);
    } else {
        banBe[toi] = [...(banBe[toi] || []), ten];
        banBe[ten] = [...(banBe[ten] || []), toi];
    }
    localStorage.setItem("banBe", JSON.stringify(banBe));
    hienThi();
}

function taoDong(ten) {
    let dong = document.createElement("div");
    dong.className = "moi_nguoi";

    let chu = document.createElement("span");
    chu.textContent = ten + " ";

    let nut = document.createElement("button");
    nut.className = "btn";
    nut.textContent = laBan(ten) ? "Hủy kết bạn" : "Kết bạn";
    nut.addEventListener("click", () => doiBan(ten));

    dong.append(chu, nut);
    return dong;
}

function hienThi() {
    let dsBan = document.getElementById("ds_ban_be");
    let dsGoiY = document.getElementById("ds_goi_y");
    dsBan.innerHTML = "";
    dsGoiY.innerHTML = "";

    tatCa.filter(ten => (ten !== toi && ten !== "admin")).forEach(ten => {
        (laBan(ten) ? dsBan : dsGoiY).append(taoDong(ten));
    });
}

hienThi();

let menuAvatar = document.getElementById("menu_avatar");

// bấm avatar: mở hoặc đóng menu
document.getElementById("nut_avatar").addEventListener("click", () => {
    menuAvatar.classList.toggle("hien");
});

// Log out: xóa người dùng hiện tại rồi về trang đăng nhập
document.getElementById("nut_dang_xuat").addEventListener("click", () => {
    localStorage.removeItem("nguoiDungHienTai");
    window.location.href = "../login.html";
});