// Danh sach nguoi dung
let danhSachNguoiDung = JSON.parse(localStorage.getItem("danhSachNguoiDung")) ||  [
    {ten: "admin", mk: "123"},
    {ten: "user1", mk: "123"},
    {ten: "user2", mk: "123"},
    {ten: "user3", mk: "123"},
];

let dangNhap = document.getElementById("log_in");
if (dangNhap){
    dangNhap.addEventListener("click",()=>{
        // chan tai lai trang
        event.preventDefault();
        
        // lay gia tri ten dang nhap va mat khau
        let tenDangNhap = document.getElementById("ten_dang_nhap").value.trim();
        let matKhau = document.getElementById("mat_khau").value.trim();
        let thongBao = document.getElementById("thong_bao");
        
        for (let i = 0; i < danhSachNguoiDung.length; i++){
            if (tenDangNhap === danhSachNguoiDung[i].ten && matKhau === danhSachNguoiDung[i].mk){
                // Khi tên và mk đúng thì chuyển sang index.html
                localStorage.setItem("nguoiDungHienTai", tenDangNhap);
                window.location.href = "index.html";
                return;
            }
        };
        
        thongBao.style.display = "flex";
        thongBao.textContent = "User name or password is incorrect.";
})}

let dangKy = document.getElementById("btn_create_new_account");
if (dangKy){
    dangKy.addEventListener("click",()=>{
        event.preventDefault();
        
        let tenDangKy = document.getElementById("ten_dang_ky").value.trim();
        for (let i = 0; i < danhSachNguoiDung.length; i++){
            if (tenDangKy === danhSachNguoiDung[i].ten){
                alert("Username already exists.");
                return;
            }
        }

        let matKhau = document.getElementById("mat_khau").value.trim();
        
        if (!tenDangKy || !matKhau){
            alert("Please enter username and password");
            return;
        }

        danhSachNguoiDung.push({
            ten: tenDangKy,
            mk: matKhau
        });
        console.log(danhSachNguoiDung);
        localStorage.setItem("danhSachNguoiDung", JSON.stringify(danhSachNguoiDung));

        document.getElementById("ten_dang_ky").value = "";
        document.getElementById("mat_khau").value = "";
        
        alert("Account created successfully; please log in.")
})}

// localStorage.setItem("danhSachNguoiDung", danhSachNguoiDung);