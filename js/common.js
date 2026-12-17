let tenDangNhap = localStorage.getItem("nguoiDungHienTai");

if (tenDangNhap){
    const anhDaiDien = document.querySelectorAll(".avatar");
    
    anhDaiDien.forEach(function(element) {
    element.textContent = tenDangNhap;
});
}
else{
    window.location.href = "login.html";
}

const taoBaiVietMoi = document.getElementById("create_new_post");
const noiDung = document.getElementById("content_bar");
const thanhHoatDong = document.getElementById("action");

// Khi bấm vào thanh tạo nội dung thì nó mở rộng
noiDung.addEventListener("click", ()=>{
    taoBaiVietMoi.classList.add("expanded");
    thanhHoatDong.classList.display = "flex";
})

const nutHuy = document.getElementById("cancel_button");

nutHuy.addEventListener("click", ()=>{
    taoBaiVietMoi.classList.remove("expanded");
    thanhHoatDong.classList.display = "none";
});

// Hiển thị bài viết mới
const nutDang = document.getElementById("post_button");

nutDang.addEventListener("click", ()=>{
    
    const tepDinhKem = document.getElementById("file").files[0];
    const tenNhan = document.getElementById("post_type").value;
    // Trường hợp cả nội dung và tệp đính kèm đều trống thì không đăng bài
    if (noiDung.value.trim() == "" && !tepDinhKem) {
        alert("Vui lòng nhập nội dung hoặc chọn tệp đính kèm");
        return;
    }
    else if (tepDinhKem){
        const duoiTep = tepDinhKem.name.split('.').pop();
        if (duoiTep !== "html" && duoiTep !== "css" && duoiTep !== "js") {
            alert("Chỉ hỗ trợ tệp HTML, CSS và JS.");
            return;
        }
    }
    else if (tenNhan == ""){
        alert("Vui lòng chọn loại bài viết");
        return;
    }
    
    const vungBaiVietMoi = document.getElementById("new_post_area");

    // Lấy danh sách bài viết từ localStorage
    let danhSachBaiViet = getData("posts");

    // Tạo một bài đăng chưa có nội dung
    vungBaiVietMoi.innerHTML += `
        <div class="new_post">
            <a href="#" class="avatar_kem_ten">
                <span class="avatar">${tenDangNhap}</span>
                <span class="username">${tenDangNhap}</span>
            </a>
            <span class="post_type">${tenNhan}</span>
        </div> 
    `
    document.getElementById("post_type").value = "";

    // Chỉ vào bài viết cuối cùng
    const baiVietMoi = vungBaiVietMoi.lastElementChild;

// Tạo một bài viết mới và lưu vào danh sách bài viết
    const baiViet = {
    id: Date.now(),
    nguoiDang: tenDangNhap,
    noiDung: noiDung.value.trim(),
    danhMuc: tenNhan,
    tenFile: tepDinhKem ? tepDinhKem.name : ""
};
    danhSachBaiViet.push(baiViet);
    saveData("posts", danhSachBaiViet);

    // Nếu có văn bản thì thêm văn bản
    if (noiDung){
        baiVietMoi.innerHTML += `
            <p>${noiDung.value}</p>
        `;
        // xoá giá trị sau khi đăng
        noiDung.value = "";
    }
    
    // nếu có tài liệu thì thêm tài liệu
    if (tepDinhKem) {
        const fileURL = URL.createObjectURL(tepDinhKem); // Tạo URL tạm
        baiVietMoi.innerHTML += `
            <div class="document_area">
                <img src="image/pdf.webp" alt="pdf_image">
                <div>
                    <a href="${fileURL}" target="_blank">${tepDinhKem.name}</a>
                </div>
            </div>
            `;
        // xoá giá trị sau khi đăng
        document.getElementById("file").value = "";
    };

    // Thoát chế độ mở rộng sau khi đăng bài
    taoBaiVietMoi.classList.remove("expanded");

    // Thêm phần tương tác cho bài viết
    baiVietMoi.innerHTML += `
        <div class="action">
            <button class="like">
                <img src="image/like.svg" alt="like_image">
            </button>
            <button class="comment">
                <img src="image/comment.svg" alt="comment_image">
            </button>
            <button class="share">
                <img src="image/share.svg" alt="share_image">
            </button>
            <button class="save">
                <img src="image/save.svg" alt="save_image">
            </button>
        </div>
    `;
    // Gắn chức năng cho các nút tương tác
    ganSuKienTuongTac(baiVietMoi, baiViet);
})
