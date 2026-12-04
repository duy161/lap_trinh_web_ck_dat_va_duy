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
    
    // chỉ đăng được khi một trong hai nội dung hoặc tệp đính kèm có giá trị
    const tepDinhKem = document.getElementById("file").files[0];
    const vungBaiVietMoi = document.getElementById("new_post_area");

    vungBaiVietMoi.innerHTML += `
        <div class="new_post">
            <a href="#" class="avatar_kem_ten">
                <span id="avatar">DND</span>
                <span class="username">User name</span>
            </a>
            <p>${noiDung.value}</p>
            <p>${tepDinhKem.name}</p>
        </div> 
    `

})
