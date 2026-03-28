import React, { useEffect } from "react";
import { Html5Qrcode, Html5QrcodeSupportedFormats } from "html5-qrcode";

export default function BarcodeScanner({ onDetected, onClose }) {
  useEffect(() => {
    const scanner = new Html5Qrcode("qr-reader");

    scanner
      .start(
        { facingMode: "environment" },
        {
          fps: 10,
          qrbox: { width: 250, height: 100 },
          supportedScanTypes: [
            Html5QrcodeSupportedFormats.CODE_128,
            Html5QrcodeSupportedFormats.CODE_39,
            Html5QrcodeSupportedFormats.EAN_8,
            Html5QrcodeSupportedFormats.EAN_13,
            Html5QrcodeSupportedFormats.UPC_A,
            Html5QrcodeSupportedFormats.UPC_E,
          ],
        },
        (decodedText) => {
          onDetected(decodedText);
          scanner.stop().catch(() => {});
        },
        (errorMessage) => {
          // scan error
        }
      )
      .catch((err) => console.error("Camera start failed:", err));

    return () => {
      scanner.stop().catch(() => {});
    };
  }, []);

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>Scan Barcode</h3>
        <div id="qr-reader" style={{ width: "300px", margin: "auto" }}></div>
        <button onClick={onClose} style={{ marginTop: "15px" }}>
          Cancel Scan
        </button>
      </div>
    </div>
  );
}