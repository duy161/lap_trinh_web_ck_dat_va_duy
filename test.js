let mangSoLuongBaiDang = [];

// test lưu bài đăng bằng object

let soThuTu = mangSoLuongBaiDang.length + 1;
const baiDangMoi = {
    id: soThuTu,
    vanBan: noiDung.value,
    tepDinhKem: tepDinhKem ? tepDinhKem.name : null,
    tenDangNhap: tenDangNhap
}
let nutDang = document.getElementById("post_button");

nutDang.addEventListener("click", ()=>{
    soThuTu = soThuTu + 1;
    baiDangMoi.id = soThuTu;
    baiDangMoi.vanBan = noiDung.value;
    baiDangMoi.tepDinhKem = tepDinhKem ? tepDinhKem.name : null;
    baiDangMoi.tenDangNhap = tenDangNhap;
    mangSoLuongBaiDang.push(baiDangMoi);
    console.log(mangSoLuongBaiDang);
})