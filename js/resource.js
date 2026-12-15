
// Lấy danh sách bài đăng
let posts = getData("posts");

// Lấy các phần tử HTML
const danhSachHienThi = document.getElementById("items");
const oTimKiem = document.getElementById("search");
const chonDanhMuc = document.getElementById("category");
const chonSapXep = document.getElementById("sort");

// Hiển thị tài nguyên
function hienThiTaiNguyen(danhSach) {
    danhSachHienThi.innerHTML = "";

    // Chỉ lấy bài đăng có file đính kèm
    let taiNguyen = danhSach.filter(function(post) {
        return post.tenFile;
    });

    if (taiNguyen.length === 0) {
        danhSachHienThi.innerHTML = "<p>Chưa có tài nguyên nào.</p>";
        return;
    }

    taiNguyen.forEach(function(post) {
        danhSachHienThi.innerHTML += `
            <div class="item">
                <h3>${post.tenFile}</h3>
                <p>${post.noiDung}</p>
                <p>Danh mục: ${post.danhMuc}</p>
                <p>Người đăng: ${post.nguoiDang}</p>
            </div>
        `;
    });
}

// Tìm kiếm, lọc và sắp xếp
function locVaHienThi() {
    let ketQua = posts.filter(function(post) {
        return post.tenFile;
    });

    // Tìm kiếm theo tên file
    let tuKhoa = oTimKiem.value.toLowerCase();

    ketQua = ketQua.filter(function(post) {
        return post.tenFile.toLowerCase().includes(tuKhoa);
    });

    // Lọc theo danh mục
    let danhMuc = chonDanhMuc.value;

    if (danhMuc !== "") {
        ketQua = ketQua.filter(function(post) {
            return post.danhMuc === danhMuc;
        });
    }

    // Sắp xếp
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

    hienThiTaiNguyen(ketQua);
}

// Khi tìm kiếm
oTimKiem.addEventListener("input", locVaHienThi);

// Khi chọn danh mục
chonDanhMuc.addEventListener("change", locVaHienThi);

// Khi chọn cách sắp xếp
chonSapXep.addEventListener("change", locVaHienThi);

// Hiển thị khi mở trang
locVaHienThi();
