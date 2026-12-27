// Kiểm tra người dùng hiện tại
let tenDangNhap = localStorage.getItem("nguoiDungHienTai");

if (tenDangNhap){
    let anhDaiDien = document.querySelectorAll(".avatar");

    anhDaiDien.forEach(function(element) {
        element.textContent = tenDangNhap;
    });
}
else {
    tenDangNhap = "Guest";
    document.getElementById("create_new_post").style.display = "none";
}

let khungTao = document.getElementById("create_new_post");
let oNoiDung = document.getElementById("content_bar");
let oTep = document.getElementById("file");
let oNhan = document.getElementById("post_type");
let nutDang = document.getElementById("post_button");
let nutHuy = document.getElementById("cancel_button");
let vungBaiViet = document.getElementById("new_post_area")

let danhSach = JSON.parse(localStorage.getItem("danhSachBaiViet")) || [];

function xoaO(){
    oNoiDung.value = "";
    oTep.value = "";
    oNhan.value = "";
    khungTao.classList.remove("expanded")
}

oNoiDung.addEventListener("click", () => khungTao.classList.add("expanded"));
nutHuy.addEventListener("click",xoaO);

nutDang.addEventListener("click", async ()=>{
    let noiDung = oNoiDung.value.trim();
    let tep = oTep.files[0];

    if (!noiDung && !tep){
        alert("Please enter text or file")
        return;
    }
    else if (!oNhan.value){
        alert("Please enter type")
        return;
    }

    let baiViet = {
        id:Date.now().toString(),
        nguoiDang: tenDangNhap,
        nhan: oNhan.value,
        noiDung: noiDung,
        tepDinhKem: tep ? { ten: tep.name, noiDung: await tep.text() } : null,
        like: [],
        comment: [],
        share: [],
        save: []
    }
    console.log(baiViet);

    danhSach.unshift(baiViet);
    console.log(danhSach);
    luu();
    hienThi();
    xoaO();
});

function luu(){
    localStorage.setItem("danhSachBaiViet", JSON.stringify(danhSach));
}

function taoPhanTu(loai, chu, lop){
    let pt = document.createElement(loai);
    pt.textContent = chu;
    pt.className = lop;
    return pt;
}

function taoThe(bv){
    let the = document.createElement("div");
    the.className = "bai-viet";

    if (bv.nguoiDang === tenDangNhap || tenDangNhap === "admin"){
        let nutXoa = taoNut("Xoá", () => {
            danhSach = danhSach.filter(b => b.id !== bv.id);
        });
        nutXoa.classList.add("btn_xoa");
        the.append(nutXoa)
    }

    the.append(
        taoPhanTu("h4",bv.nguoiDang,"avatar"),
        taoPhanTu("small",bv.nhan,"nhan"),
        taoPhanTu("p",bv.noiDung,"noi_dung"),
    )

    if (bv.tepDinhKem){
        let lienKet = taoPhanTu("a", bv.tepDinhKem.ten, "tep_dinh_kem");
        let blob = new Blob([bv.tepDinhKem.noiDung || ""], { type: "text/plain;charset=utf-8" });
        lienKet.href = URL.createObjectURL(blob);
        lienKet.target = "_blank";
        the.append(lienKet);
    }

    function taoNut(chu, xuLy) {
        let nut = taoPhanTu("button", chu, "btn");
        nut.addEventListener("click", () => {
            xuLy();
            luu();
            hienThi();
        });
        return nut;
    }

    let oBinhLuan = document.createElement("input");
    oBinhLuan.placeholder = "What do you think?";
    oBinhLuan.className = "o_binh_luan";

    the.append(
        document.createElement("br"),
        taoNut("Like (" + bv.like.length + ")", () => {

            if (bv.like.includes(tenDangNhap)) {
                bv.like = bv.like.filter(ten => ten !== tenDangNhap);
            } else {
                bv.like.push(tenDangNhap);
            }

        }),

        taoNut("Comment (" + bv.comment.length + ")",() =>{

        }),

        taoNut("Share (" + bv.share.length + ")", () => {

            if (bv.share.includes(tenDangNhap)) {
                bv.share = bv.share.filter(ten => ten !== tenDangNhap);
            } else {
                bv.share.push(tenDangNhap);
            }

        }),

        taoNut("Save (" + bv.save.length + ")", () => {

            if (bv.save.includes(tenDangNhap)) {
                bv.save = bv.save.filter(ten => ten !== tenDangNhap);
            } else {
                bv.save.push(tenDangNhap);
            }
        }),

        taoNut("Report", () => {
            baoCaoBaiViet(bv.id);
        }),

        document.createElement("br"),
    );

    bv.comment.forEach(c => {
        let khung = taoPhanTu("div", "", "binh_luan");
        khung.append(
            taoPhanTu("span", c.nguoi, "avatar"),
            taoPhanTu("span", c.noiDung, "noi_dung_binh_luan")
        );

        the.append(khung);
    });

    let thanhBinhLuan = taoPhanTu("div","", "thanh_binh_luan");
    let nutGui = taoNut("Gửi", () => {
        let chu = oBinhLuan.value.trim();
        if (chu) bv.comment.push({ nguoi: tenDangNhap, noiDung: chu });
    });
    nutGui.classList.add("btn_gui");
    thanhBinhLuan.append(oBinhLuan,nutGui)
    the.append(document.createElement("br"));
    the.append(thanhBinhLuan);

    return the;
}

function hienThi(){
    vungBaiViet.innerHTML = "";
    danhSach.forEach(bv => vungBaiViet.append(taoThe(bv)))
    
    if (tenDangNhap === "Guest"){
        let ds_cac_nut = document.querySelectorAll(".btn");
        for (let i = 0; i < ds_cac_nut.length; i++){
            ds_cac_nut[i].disabled = true;
        }
    }
}

hienThi();

let menuAvatar = document.getElementById("menu_avatar");

// bấm avatar: mở hoặc đóng menu
document.getElementById("nut_avatar").addEventListener("click", () => {
    menuAvatar.classList.toggle("hien");
});

// Log out: xóa người dùng hiện tại rồi về trang đăng nhập
document.getElementById("nut_dang_xuat").addEventListener("click", () => {
    localStorage.removeItem("nguoiDungHienTai");
    window.location.href = "login.html";
});
