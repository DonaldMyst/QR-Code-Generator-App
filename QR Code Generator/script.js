let imgBox = document.getElementById("imgBox");
let qrImage = document.getElementById("qrImage");
let qrText = document.getElementById("qrText");
let downloadBtn = document.getElementById("downloadBtn");

document.getElementById("generateBtn").addEventListener("click",generateQR);

qrText.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        generateQR();
    }
});

downloadBtn.addEventListener("click", function(){
    let link = document.createElement("a");
    link.href = qrImage.src;
    link.download = "qr-code.png";
    link.click();
})

function generateQR(){
    let text = qrText.value.trim();
    let size = document.getElementById("size").value;

    if(text.length > 0){
        qrImage.src = "";
        downloadBtn.style.display = "none";

        imgBox.classList.add("show-img");
        imgBox.innerHTML = "<p>Generating QR Code...</p>";

        setTimeout(() => {
            let qrURL = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(text)}`;

            imgBox.innerHTML = `<img src="${qrURL}" id="qrImage">`;
            downloadBtn.style.display = "block";
        }, 500);
    }else{
        qrText.classList.add("error");
        setTimeout(() => {
            qrText.classList.remove("error")
        }, 1000);
    }
}
