const canvasDate = document.getElementById("canvasDate");
const ctxDate = canvasDate.getContext("2d");

let dataText = null;

canvasDate.addEventListener("click", () => {
    const today = new Date();
    const text = today.toLocaleDateString("pl-PL");
    dataText = text;

    ctxDate.clearRect(0, 0, canvasDate.width, canvasDate.height);
    ctxDate.font = "22px Arial";
    ctxDate.fillStyle = "#000";
    ctxDate.textAlign = "center";
    ctxDate.textBaseline = "middle";
    ctxDate.fillText(text, canvasDate.width / 2, canvasDate.height / 2);

});

const canvasSignature = document.getElementById("canvasSignature");
const ctxSignature = canvasSignature.getContext("2d");

ctxSignature.lineWidth = 2;
ctxSignature.lineCap = "round";
ctxSignature.strokeStyle = "#000";

let drawing = false;
let prevX = false;
let prevY = false;

function drawLine(x1, y1, x2, y2) {
    ctxSignature.beginPath();
    ctxSignature.moveTo(x1, y1);
    ctxSignature.lineTo(x2, y2);
    ctxSignature.stroke();
    ctxSignature.closePath();
}

canvasSignature.addEventListener('mousedown', (e) => {
    drawing = true;
    prevX = e.offsetX;
    prevY = e.offsetY;
});

canvasSignature.addEventListener('mousemove', (e) => {
    if (!drawing) return;
    const currentX = e.offsetX;
    const currentY = e.offsetY;
    drawLine(prevX, prevY, currentX, currentY);
    prevX = currentX;
    prevY = currentY;
});

canvasSignature.addEventListener('mouseup', () => {
    drawing = false;
});

canvasSignature.addEventListener('mouseleave', () => {
    drawing = false;
});

document.getElementById("btnPrint").addEventListener("click", async (e) => {
    if (!dataText) {
        alert("Proszę kliknąć na pole daty, aby wprowadzić datę.");
        return;
    }

    const pdfUrl = e.currentTarget.dataset.pdfUrl;
    const token = document.querySelector('input[name="__RequestVerificationToken"]').value;

    const response = await fetch(pdfUrl, {
        method: "POST",
        headers: {
            "Content-Type": "application/json", 
            "RequestVerificationToken": token
        },
        body: JSON.stringify({
            date: dataText,
            signature: canvasSignature.toDataURL("image/png")
        })
    });

    if (!response.ok) {
        alert("Błąd generowania PDF: " + response.status);
        return;
    }

    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "document.pdf";
    link.click();
    URL.revokeObjectURL(url);
});

document.getElementById("btnSign").addEventListener("click", () => {

    const link = document.createElement("a");
    link.href = canvasSignature.toDataURL("image/png");
    link.download = "podpis.png";
    link.click();
});