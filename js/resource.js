// Lấy tên người dùng hiện tại
let tenDangNhap = localStorage.getItem("nguoiDungHienTai");

// Kiểm tra đăng nhập
if (tenDangNhap) {
    document.getElementById("avatar").textContent = tenDangNhap;
}
else {
    window.location.href = "../login.html";
}

// Lấy danh sách tài nguyên từ Local Storage
let danhSachTaiNguyen = getData("resources");

// Lấy các phần tử HTML
const danhSachHienThi = document.getElementById("items");
const nutChiaSe = document.getElementById("share");
const oTimKiem = document.getElementById("search");
const chonDanhMuc = document.getElementById("category");
const chonSapXep = document.getElementById("sort");

// Hiển thị danh sách tài nguyên
function hienThiTaiNguyen(danhSach) {
    danhSachHienThi.innerHTML = "";

    if (danhSach.length === 0) {
        danhSachHienThi.innerHTML = "<p>Chưa có tài nguyên nào.</p>";
        return;
    }

    danhSach.forEach(function(taiNguyen) {
        danhSachHienThi.innerHTML += `
            <div class="item">
                <h3>${taiNguyen.ten}</h3>
                <p>${taiNguyen.moTa}</p>
                <p>Danh mục: ${taiNguyen.danhMuc}</p>
                <p>Người đăng: ${taiNguyen.nguoiDang}</p>
                <p>Lượt lưu: ${taiNguyen.luotLuu}</p>
                <button onclick="xoaTaiNguyen(${taiNguyen.id})">Xóa</button>
            </div>
        `;
    });
}

// Thêm tài nguyên mới
nutChiaSe.addEventListener("click", function() {
    const ten = prompt("Nhập tên tài nguyên:");
    
    if (!ten || ten.trim() === "") {
        return;
    }

    const moTa = prompt("Nhập mô tả tài nguyên:");

    if (moTa === null) {
        return;
    }

    const danhMuc = prompt("Nhập danh mục (HTML, CSS, JavaScript, C++):");

    if (!["HTML", "CSS", "JavaScript", "C++"].includes(danhMuc)) {
        alert("Danh mục không hợp lệ!");
        return;
    }

    const taiNguyenMoi = {
        id: Date.now(),
        ten: ten.trim(),
        moTa: moTa.trim(),
        danhMuc: danhMuc,
        nguoiDang: localStorage.getItem("nguoiDungHienTai"),
        ngayDang: new Date().toISOString(),
        luotLuu: 0
    };

    danhSachTaiNguyen.push(taiNguyenMoi);

    saveData("resources", danhSachTaiNguyen);

    locVaHienThi();
});

// Tìm kiếm, lọc và sắp xếp tài nguyên
function locVaHienThi() {
    let ketQua = [...danhSachTaiNguyen];

    // Tìm kiếm theo tên
    const tuKhoa = oTimKiem.value.toLowerCase();

    ketQua = ketQua.filter(function(taiNguyen) {
        return taiNguyen.ten.toLowerCase().includes(tuKhoa);
    });

    // Lọc theo danh mục
    const danhMuc = chonDanhMuc.value;

    if (danhMuc !== "") {
        ketQua = ketQua.filter(function(taiNguyen) {
            return taiNguyen.danhMuc === danhMuc;
        });
    }

    // Sắp xếp tài nguyên
    if (chonSapXep.value === "newest") {
        ketQua.sort(function(a, b) {
            return new Date(b.ngayDang) - new Date(a.ngayDang);
        });
    }
    else if (chonSapXep.value === "oldest") {
        ketQua.sort(function(a, b) {
            return new Date(a.ngayDang) - new Date(b.ngayDang);
        });
    }
    else if (chonSapXep.value === "popular") {
        ketQua.sort(function(a, b) {
            return b.luotLuu - a.luotLuu;
        });
    }

    hienThiTaiNguyen(ketQua);
}

// Khi người dùng tìm kiếm
oTimKiem.addEventListener("input", locVaHienThi);

// Khi chọn danh mục
chonDanhMuc.addEventListener("change", locVaHienThi);

// Khi thay đổi cách sắp xếp
chonSapXep.addEventListener("change", locVaHienThi);

// Hiển thị tài nguyên khi mở trang
locVaHienThi();

function xoaTaiNguyen(id) {
    const xacNhan = confirm("Bạn có chắc chắn muốn xóa tài nguyên này không?");

    if (xacNhan) {
        danhSachTaiNguyen = danhSachTaiNguyen.filter(function(taiNguyen) {
            return taiNguyen.id !== id;
        });

        saveData("resources", danhSachTaiNguyen);

        locVaHienThi();
    }
}