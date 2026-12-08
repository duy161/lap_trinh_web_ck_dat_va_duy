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

// Khi bấm vào thanh tạo nội dung thì nó mở rộng
noiDung.addEventListener("focus", ()=>{
    taoBaiVietMoi.classList.add("expanded");
})

// Thu nhỏ khi bấm ra chỗ khác
document.addEventListener("click", (event) => {
  if (!taoBaiVietMoi.contains(event.target)) {
    taoBaiVietMoi.classList.remove("expanded");
  }
});

// Hiển thị bài viết mới
const nutDang = document.getElementById("post_button");

nutDang.addEventListener("click", ()=>{
    
    // ngăn tải lại trang ngay sau khi bấm nút
    event.preventDefault();
    
    const tepDinhKem = document.getElementById("file").files[0];
    const tenNhan = document.getElementById("post_type").value;
    // Trường hợp cả nội dung và tệp đính kèm đều trống thì không đăng bài
    if (noiDung.value.trim() == "" && !tepDinhKem) {
        alert("Vui lòng nhập nội dung hoặc chọn tệp đính kèm");
        return;
    }
    else if (tenNhan == ""){
        alert("Vui lòng chọn loại bài viết");
        return;
    }
    
    const vungBaiVietMoi = document.getElementById("new_post_area");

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

    // Nếu có văn bản thì thêm văn bản
    if (noiDung){
        baiVietMoi.innerHTML += `
            <p>${noiDung.value}</p>
        `;
        // xoá giá trị sau khi đăng
        noiDung.value = "";
    }
    const fileURL = URL.createObjectURL(tepDinhKem); // Tạo URL tạm
    
    // nếu có tài liệu thì thêm tài liệu
    if (tepDinhKem) {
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
    ;
    }
    // Thoát chế độ mở rộng sau khi đăng bài
    taoBaiVietMoi.classList.remove("expanded");

    // Thêm phần tương tác cho bài viết
    baiVietMoi.innerHTML += `
        <div class="action">
            <button class="like">Like</button>
            <button class="comment">Comment</button>
            <button class="share">Share</button>
            <button class="save">Save</button>
        </div>
    `

})
