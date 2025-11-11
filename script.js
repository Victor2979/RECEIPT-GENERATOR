//--------------------------------------------------
// WISE EXCHANGE Receipt Generator (Final Version)
//--------------------------------------------------
document.addEventListener("DOMContentLoaded", function () {
  const assetSelect = document.getElementById("asset");
  const customAssetInput = document.getElementById("customAsset");
  const generateBtn = document.getElementById("generateReceipt");
  const downloadBtn = document.getElementById("downloadReceipt");
  const shareBtn = document.getElementById("shareReceipt");
  const tradeTypeSelect = document.getElementById("tradeType");
  const bankInput = document.getElementById("bankName");
  const accountInput = document.getElementById("accountNumber");
  const receiversInput = document.getElementById("receiversAddress");
  const receiptPreview = document.getElementById("receiptPreview");
  const watermarkUpload = document.getElementById("watermarkUpload");

  let watermarkDataURL = null;

  // Load html2canvas
  const script = document.createElement("script");
  script.src = "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js";
  document.head.appendChild(script);

  // Handle watermark upload (logo)
  watermarkUpload.addEventListener("change", function (e) {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = function (event) {
        watermarkDataURL = event.target.result;
      };
      reader.readAsDataURL(file);
    }
  });

  // Show custom asset input when "Other" is selected
  assetSelect.addEventListener("change", function () {
    if (assetSelect.value === "Other") {
      customAssetInput.style.display = "block";
      customAssetInput.focus();
    } else {
      customAssetInput.style.display = "none";
      customAssetInput.value = "";
    }
  });

  // Toggle customer detail visibility based on trade type
  tradeTypeSelect.addEventListener("change", function () {
    const tradeType = tradeTypeSelect.value;
    if (tradeType === "fiat-to-crypto") {
      bankInput.style.display = "none";
      accountInput.style.display = "none";
      receiversInput.placeholder = "Receiver's Wallet / Crypto Address";
      receiversInput.style.display = "block";
    } else {
      bankInput.style.display = "block";
      accountInput.style.display = "block";
      receiversInput.placeholder = "Transaction ID (Crypto Sent)";
      receiversInput.style.display = "block";
    }
  });

  // Generate Receipt
  generateBtn.addEventListener("click", function () {
    const businessName =
      document.getElementById("businessName").value ||
      "WISE EXCHANGE TRADING LIMITED";
    const customerName = document.getElementById("customerName").value || "N/A";
    const bankName = bankInput.value || "N/A";
    const accountNumber = accountInput.value || "N/A";
    const receiversAddress = receiversInput.value || "N/A";
    const tradeType = tradeTypeSelect.value;
    const asset =
      assetSelect.value === "Other"
        ? customAssetInput.value
        : assetSelect.value;
    const amountSent = document.getElementById("amountSent").value || "0";
    const amountReceived = document.getElementById("amountReceived").value
      ? document.getElementById("amountReceived").value + " NGN"
      : "0 NGN";
    const exchangeRate = document.getElementById("exchangeRate").value || "—";
    const dateInput = document.getElementById("transactionDatetime").value;
    const footerMessage =
      document.getElementById("footerMessage").value ||
      "Thank you for trading with us!";

    // Format date
    const tradeDate = dateInput
      ? new Date(dateInput).toLocaleString()
      : new Date().toLocaleString();

    // Build receipt layout
    let receiptHTML = `
      <div id="receiptCanvas" class="receipt" style="font-family:'Poppins',sans-serif; width:420px; padding:30px; border:1px solid #ccc; border-radius:12px; background:#fff; position:relative; overflow:hidden; min-height:700px;">
        <div style="text-align:center; margin-bottom:10px;">
          ${
            watermarkDataURL
              ? `<img src="${watermarkDataURL}" alt="Logo" style="width:60px; border-radius:50%; margin-bottom:8px;">`
              : ""
          }
          <h2 style="margin:5px 0; font-size:18px; font-weight:700;">${businessName}</h2>
        </div>

        <div style="position:absolute; top:40%; left:50%; transform:translate(-50%,-50%) rotate(-25deg); font-size:36px; color:rgba(0,0,0,0.05); white-space:nowrap; text-align:center;">
          ${
            watermarkDataURL
              ? `<img src="${watermarkDataURL}" style="opacity:0.05; width:150px;"><br>`
              : ""
          }
          WISE EXCHANGE
        </div>

        <hr style="margin:10px 0;">

        <p><strong>Customer:</strong> ${customerName}</p>
        ${
          tradeType === "crypto-to-fiat"
            ? `<p><strong>Bank:</strong> ${bankName}</p>
             <p><strong>Account Number:</strong> ${accountNumber}</p>`
            : ""
        }
        ${
          receiversAddress !== "N/A"
            ? `<p><strong>${
                tradeType === "fiat-to-crypto"
                  ? "Receiver Address"
                  : "Transaction ID"
              }:</strong> <span class="transaction-id">${receiversAddress}</span></p>`
            : ""
        }

        <hr style="margin:10px 0;">
        <p><strong>Transaction Type:</strong> ${
          tradeType === "fiat-to-crypto" ? "Fiat → Crypto" : "Crypto → Fiat"
        }</p>
        <p><strong>Asset:</strong> ${asset}</p>
        <p><strong>Amount Sent:</strong> ${amountSent}</p>
        <p><strong>Amount Received:</strong> ${amountReceived}</p>
        <p><strong>Exchange Rate:</strong> ${exchangeRate}</p>
        <p><strong>Date & Time:</strong> ${tradeDate}</p>
        <hr style="margin:10px 0;">
        <p style="text-align:center; font-style:italic;">${footerMessage}</p>
      </div>
    `;

    // Display preview
    receiptPreview.innerHTML = receiptHTML;
    downloadBtn.style.display = "inline-block";
    shareBtn.style.display = "inline-block";
  });

  // Download receipt as image
  downloadBtn.addEventListener("click", function () {
    const receiptElement = document.getElementById("receiptCanvas");
    if (!receiptElement) return;

    html2canvas(receiptElement, { scale: 3 }).then((canvas) => {
      const link = document.createElement("a");
      link.download = "WISE_Exchange_Receipt.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    });
  });

  // Share receipt (if supported)
  shareBtn.addEventListener("click", function () {
    const receiptElement = document.getElementById("receiptCanvas");
    if (!receiptElement) return;

    html2canvas(receiptElement, { scale: 3 }).then((canvas) => {
      canvas.toBlob((blob) => {
        const file = new File([blob], "WISE_Exchange_Receipt.png", {
          type: "image/png",
        });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          navigator.share({
            title: "WISE Exchange Receipt",
            text: "Here’s your receipt from WISE EXCHANGE TRADING LIMITED",
            files: [file],
          });
        } else {
          alert("Sharing not supported on this device. Please download instead.");
        }
      });
    });
  });
});