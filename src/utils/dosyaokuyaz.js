const fs = require('fs');
const path = require('path');

// JSON dosyasının yolu
const dataPath = path.join(__dirname, '..', '..', 'data', 'taskmanager.json');

// JSON dosyasından veri okuma
async function dosyaOku() {
    try {
        const data = await fs.promises.readFile(dataPath, 'utf8');
        return JSON.parse(data);

    } catch (error) {
        // Dosya bulunamadıysa oluştur
        if (error.code === 'ENOENT') {
            await dosyaYaz([]);
            return [];
        }

        throw error;
    }
}

// JSON dosyasına veri yazma
async function dosyaYaz(veri) {
    const jsonData = JSON.stringify(veri, null, 2);

    await fs.promises.writeFile(dataPath, jsonData, 'utf8');
}

module.exports = { dosyaOku, dosyaYaz };
