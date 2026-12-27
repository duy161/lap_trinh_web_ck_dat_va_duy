// Lấy tài khoản hiện tại
let nguoiBaoCao = localStorage.getItem("nguoiDungHienTai");

// Lấy danh sách báo cáo
let danhSachBaoCao = getData("danhSachBaoCao");


// Hàm báo cáo bài viết
function baoCaoBaiViet(idBaiViet) {

    let danhSachBaiViet = getData("danhSachBaiViet");

    // Tìm bài viết cần báo cáo
    let baiViet = danhSachBaiViet.find(function (bv) {
        return bv.id === idBaiViet;
    });

    if (!baiViet) {
        alert("Post not found.");
        return;
    }

    // Không cho tự báo cáo bài viết của mình
    if (baiViet.nguoiDang === nguoiBaoCao) {
        alert("You cannot report your own post.");
        return;
    }

    // Kiểm tra đã báo cáo chưa
    let daBaoCao = danhSachBaoCao.some(function (bc) {
        return bc.baiVietId === idBaiViet &&
               bc.nguoiBaoCao === nguoiBaoCao &&
               bc.trangThai === "Pending";
    });

    if (daBaoCao) {
        alert("You have already reported this post.");
        return;
    }

    // Nhập lý do báo cáo
    let lyDo = prompt("Please enter the reason for reporting:");

    if (lyDo === null) {
        return;
    }

    lyDo = lyDo.trim();

    if (lyDo === "") {
        alert("Please enter a reason.");
        return;
    }

    // Tạo báo cáo mới
    let baoCaoMoi = {
        id: Date.now().toString(),
        baiVietId: idBaiViet,
        nguoiBaoCao: nguoiBaoCao,
        nguoiBiBaoCao: baiViet.nguoiDang,
        lyDo: lyDo,
        trangThai: "Pending",
        ngayBaoCao: new Date().toISOString()
    };

    // Lưu báo cáo
    danhSachBaoCao.push(baoCaoMoi);

    saveData("danhSachBaoCao", danhSachBaoCao);

    alert("Report submitted successfully.");
}