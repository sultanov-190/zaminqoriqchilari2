const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const FILE_NAME = 'arizalar.txt';

const server = http.createServer((req, res) => {
    // Barcha saytlardan so'rov qabul qilishga ruxsat (CORS)
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'OPTIONS, POST');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    // Preflight (OPTIONS) so'roviga javob
    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }

    // Faqat /submit yo'liga POST so'rov kelganda
    if (req.method === 'POST' && req.url === '/submit') {
        let body = '';
        
        req.on('data', chunk => {
            body += chunk.toString();
        });
        
        req.on('end', () => {
            try {
                const data = JSON.parse(body);
                const date = new Date().toLocaleString('uz-UZ', { timeZone: 'Asia/Tashkent' });
                
                // Faylga tushadigan matn formati
                const contentToSave = `
========================================
Sana: ${date}
Ism: ${data.name}
Telefon: ${data.phone}
Telegram: ${data.telegram}
Yosh/Sinf: ${data.age}
Maqsadi: ${data.reason}
========================================
`;
                // Faylga qo'shib yozish (append)
                const filePath = path.join(__dirname, FILE_NAME);
                fs.appendFile(filePath, contentToSave, (err) => {
                    if (err) {
                        console.error("Xotolik:", err);
                        res.writeHead(500, { 'Content-Type': 'application/json' });
                        res.end(JSON.stringify({ error: "Faylga yozishda xatolik yuz berdi" }));
                        return;
                    }
                    console.log(`[Yangi ariza tushdi] -> ${data.name}`);
                    res.writeHead(200, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ success: true, message: "Arizangiz faylga saqlandi" }));
                });
            } catch (error) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: "Noto'g'ri ma'lumot format" }));
            }
        });
    } else {
        // Hujjatlarni (HTML, CSS, JS, Rasmlar) serverdan qaytarish
        let reqPath = req.url === '/' ? '/index.html' : req.url;
        
        // Agar URL da fayl nomi yo'q bo'lsa
        let filePath = path.join(__dirname, reqPath);
        const extname = String(path.extname(filePath)).toLowerCase();
        const mimeTypes = {
            '.html': 'text/html',
            '.js': 'text/javascript',
            '.css': 'text/css',
            '.png': 'image/png',
            '.jpg': 'image/jpg',
            '.jpeg': 'image/jpeg',
            '.svg': 'image/svg+xml'
        };

        const contentType = mimeTypes[extname] || 'application/octet-stream';

        fs.readFile(filePath, (error, content) => {
            if (error) {
                res.writeHead(404, { 'Content-Type': 'text/plain' });
                res.end("404 Not Found - Fayl topilmadi");
            } else {
                res.writeHead(200, { 'Content-Type': contentType });
                res.end(content, 'utf-8');
            }
        });
    }
});

server.listen(PORT, () => {
    console.log(`\n========================================`);
    console.log(`🚀 Server ishga tushdi.`);
    console.log(`Local manzil: http://localhost:${PORT}`);
    console.log(`Foydalanuvchilar anketani to'ldirganda ma'lumotlar '${FILE_NAME}' fayliga kelib tushadi.`);
    console.log(`========================================\n`);
});
