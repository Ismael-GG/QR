function generarVCardQR() {
        // 1. Obtener los valores del formulario
        const nombres = document.getElementById('nombres').value.trim();
        const apellidos = document.getElementById('apellidos').value.trim();
        const telefono = document.getElementById('telefono').value.trim();
        const correo = document.getElementById('correo').value.trim();
        const empresa = document.getElementById('empresa').value.trim();

        if (!nombres || !telefono) {
            alert("Por favor, llena al menos los Nombres y el Teléfono.");
            return;
        }

        let vcard = `BEGIN:VCARD\nVERSION:3.0\n`;
        vcard += `N:${apellidos};${nombres};;;\n`;  
        vcard += `FN:${nombres} ${apellidos}\n`;        
        if(empresa) vcard += `ORG:${empresa}\n`;         
        vcard += `TEL;TYPE=CELL:${telefono}\n`;          
        if(correo) vcard += `EMAIL;TYPE=WORK:${correo}\n`;
        vcard += `END:VCARD`;

        const qrElement = document.getElementById("qrcode");
        qrElement.innerHTML = "";

        // 4. Generar el nuevo QR
        new QRCode(qrElement, {
            text: vcard,
            width: 220,
            height: 220,
            colorDark : "#000000",
            colorLight : "#ffffff",
            correctLevel : QRCode.CorrectLevel.L 
        });

        if(!document.getElementById('qr-msg')) {
            const msg = document.createElement('p');
            msg.id = 'qr-msg';
            msg.innerText = "Escanea con la cámara de tu celular para guardar.";
            document.getElementById('qr-container').appendChild(msg);
        }
    }