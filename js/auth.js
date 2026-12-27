// Danh sach nguoi dung
const danhSachNguoiDung = [
    {ten: "admin", mk: "123"},
    {ten: "user1", mk: "123"},
    {ten: "user2", mk: "123"},
    {ten: "user3", mk: "123"},
]
localStorage.setItem("danhSachNguoiDung", danhSachNguoiDung);

const dangNhap = document.getElementById("log_in");

dangNhap.addEventListener("click",()=>{
    // chan tai lai trang
    event.preventDefault();

    // lay gia tri ten dang nhap va mat khau
    const tenDangNhap = document.getElementById("ten_dang_nhap").value.trim();
    const matKhau = document.getElementById("mat_khau").value.trim();
    const thongBao = document.getElementById("thong_bao");

    for (let i = 0; danhSachNguoiDung.length; i++){
        if (tenDangNhap === danhSachNguoiDung[i].ten && matKhau === danhSachNguoiDung[i].mk){
            // Khi tên và mk đúng thì chuyển sang index.html
            localStorage.setItem("nguoiDungHienTai", tenDangNhap);
            window.location.href = "index.html";
            return;
        }
    };

    thongBao.style.display = "flex";
    thongBao.textContent = "User name or password is incorrect.";
})
