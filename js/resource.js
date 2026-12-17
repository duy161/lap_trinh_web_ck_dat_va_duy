let tenDangNhap = localStorage.getItem("nguoiDungHienTai");

let avatar = document.getElementById("avatar");

if (tenDangNhap) {
    avatar.textContent = tenDangNhap;
}

let danhSachBaiViet = getData("posts");
let danhSachDaLuu = getData("saved_" + tenDangNhap);

// Lấy khu vực hiển thị bài viết đã lưu
let khuVucDaLuu = document.getElementById("saved_items");

// Hiển thị bài viết đã lưu
function hienThiBaiVietDaLuu() {
    khuVucDaLuu.innerHTML = "";

    for (let i = 0; i < danhSachDaLuu.length; i++) {

        for (let j = 0; j < danhSachBaiViet.length; j++) {

            if (danhSachBaiViet[j].id == danhSachDaLuu[i]) {

                let baiVietLuu = document.createElement("div");

                baiVietLuu.innerHTML = `
                    <h3>${danhSachBaiViet[j].nguoiDang}</h3>
                    <p>${danhSachBaiViet[j].noiDung}</p>
                    <p>Danh mục: ${danhSachBaiViet[j].danhMuc}</p>
                    <p>${danhSachBaiViet[j].tenFile || ""}</p>
                `;

                khuVucDaLuu.appendChild(baiVietLuu);
            }
        }
    }
}

// Gọi hàm hiển thị
hienThiBaiVietDaLuu();

let danhSachTaiLieu = danhSachBaiViet.filter(function(baiViet) {
    return baiViet.tenFile != "";
});

let khuVucTaiLieu = document.getElementById("items");

function hienThiTaiLieu() {
    khuVucTaiLieu.innerHTML = "";

    danhSachTaiLieu.forEach(function(baiViet) {
        let taiLieu = document.createElement("div");

        taiLieu.innerHTML = `
            <h3>${baiViet.tenFile}</h3>
            <p>Người đăng: ${baiViet.nguoiDang}</p>
            <p>Danh mục: ${baiViet.danhMuc}</p>
        `;

        khuVucTaiLieu.appendChild(taiLieu);
    });
}

hienThiTaiLieu();