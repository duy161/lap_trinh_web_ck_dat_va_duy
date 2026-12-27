// Kiểm tra người dùng hiện tại
let tenDangNhap = localStorage.getItem("nguoiDungHienTai");

if (tenDangNhap){
    let anhDaiDien = document.querySelectorAll(".avatar");
    
    anhDaiDien.forEach(function(element) {
        element.textContent = tenDangNhap;
    });
}
else{
    window.location.href = "login.html";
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

nutDang.addEventListener("click", ()=>{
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
        tepDinhKem: tep ? { ten: tep.name } : null,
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

function taoPhanTu(loai, chu){
    let pt = document.createElement(loai);
    pt.textContent = chu;
    return pt;
}

function taoThe(bv){
    let the = document.createElement("div");
    the.className = "bai-viet";
    the.append(
        taoPhanTu("h4",bv.nguoiDang),
        taoPhanTu("small",bv.nhan),
        taoPhanTu("p",bv.noiDung)
    )

    function taoNut(chu, xuLy) {
        let nut = taoPhanTu("button", chu);
        nut.addEventListener("click", () => {
            xuLy();
            luu();
            hienThi();
        });
        return nut;
    }

    let oBinhLuan = document.createElement("input");
    oBinhLuan.placeholder = "What do you think?";

    the.append(
        document.createElement("br"),
        taoNut("Like (" + bv.like.length + ")", () => {
                // bấm lần nữa thì bỏ lưu
            if (bv.like.includes(tenDangNhap)) {
                bv.like = bv.like.filter(ten => ten !== tenDangNhap);
            } else {
                bv.like.push(tenDangNhap);
            }
        
        }),
        
        taoNut("Share (" + bv.share.length + ")", () => {
                // bấm lần nữa thì bỏ lưu
            if (bv.share.includes(tenDangNhap)) {
                bv.share = bv.share.filter(ten => ten !== tenDangNhap);
            } else {
                bv.share.push(tenDangNhap);
            }
        
        }),
        
        taoNut("Save (" + bv.save.length + ")", () => {
            // bấm lần nữa thì bỏ lưu
            if (bv.save.includes(tenDangNhap)) {
                bv.save = bv.save.filter(ten => ten !== tenDangNhap);
            } else {
                bv.save.push(tenDangNhap);
            }
        }),

        taoNut("Report", () => {
            baoCaoBaiViet(bv.id);
        })
    );

    bv.comment.forEach(c => the.append(taoPhanTu("p", c.nguoi + ": " + c.noiDung)));

    the.append(oBinhLuan, taoNut("Comment (" + bv.comment.length + ")", () => {
        let chu = oBinhLuan.value.trim();
        if (chu) bv.comment.push({ nguoi: tenDangNhap, noiDung: chu });
    }));

    return the
}

function hienThi(){
    vungBaiViet.innerHTML = "";
    danhSach.forEach(bv => vungBaiViet.append(taoThe(bv)))
}

hienThi();