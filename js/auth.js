// Danh sach nguoi dung
const danhSachNguoiDung ={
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
        thongBao.textContent = "Dang nhap thanh cong";
    }
    else{
        thongBao.textContent = "Sai mat khau hoac ten nguoi dung";
    }
})
