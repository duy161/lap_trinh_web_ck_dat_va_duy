// Danh sach nguoi dung
const danhSachNguoiDung ={
    admin : "dnd",
    user1 : "123",
    user2 : "456",
    user3 : "789"
}

const dangNhap = document.getElementById("log_in");

dangNhap.addEventListener("click",()=>{
    // chan tai lai trang
    event.preventDefault();

    // lay gia tri ten dang nhap va mat khau
    const tenDangNhap = document.getElementById("ten_dang_nhap").value.trim();
    const matKhau = document.getElementById("mat_khau").value.trim();
    const thongBao = document.getElementById("thong_bao");

    // kiem tra ten dang nhap va mat khau
    if (Object.hasOwn(danhSachNguoiDung, tenDangNhap) && danhSachNguoiDung[tenDangNhap] === matKhau){
        // Khi tên và mk đúng thì chuyển sang index.html
        localStorage.setItem("nguoiDungHienTai", tenDangNhap)
        window.location.href = "index.html";

    }
    else{
        thongBao.style.display = "flex";
        thongBao.textContent = "User name or password is incorrect.";
    }
})
