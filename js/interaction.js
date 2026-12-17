
function ganSuKienTuongTac(baiVietMoi, baiViet) {

    // Lấy các nút tương tác
    const nutLike = baiVietMoi.querySelector(".like");
    const nutComment = baiVietMoi.querySelector(".comment");
    const nutShare = baiVietMoi.querySelector(".share");
    const nutSave = baiVietMoi.querySelector(".save");

    // Nút Like
    nutLike.addEventListener("click", function() {
        if (nutLike.style.backgroundColor == "lightblue") {
            nutLike.style.backgroundColor = "";
        }
        else {
            nutLike.style.backgroundColor = "lightblue";
        }
    });

    // Nút Comment
    nutComment.addEventListener("click", function() {
        let binhLuan = prompt("Nhập bình luận:");

        if (binhLuan != null && binhLuan.trim() != "") {
            let noiDungMoi = document.createElement("p");

            noiDungMoi.textContent = tenDangNhap + ": " + binhLuan;

            baiVietMoi.appendChild(noiDungMoi);
        }
    });

    // Nút Share
    nutShare.addEventListener("click", function() {
        if (nutShare.style.backgroundColor == "lightblue") {
            nutShare.style.backgroundColor = "";
        }
        else {
            nutShare.style.backgroundColor = "lightblue";
        }
    });

    // Nút Save
    nutSave.addEventListener("click", function() {
        let danhSachDaLuu = getData("saved_" + tenDangNhap);

        if (nutSave.style.backgroundColor == "lightblue") {
            nutSave.style.backgroundColor = "";

            for (let i = 0; i < danhSachDaLuu.length; i++) {
                if (danhSachDaLuu[i] == baiViet.id) {
                    danhSachDaLuu.splice(i, 1);
                    break;
                }
            }
        }
        else {
            nutSave.style.backgroundColor = "lightblue";

            danhSachDaLuu.push(baiViet.id);
        }

        saveData("saved_" + tenDangNhap, danhSachDaLuu);
    });
}
