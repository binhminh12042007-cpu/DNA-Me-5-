const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { Groq } = require('groq-sdk');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

app.post('/ask-ai', async (req, res) => {
    try {
        const { messages, quizResult } = req.body;
        
        const today = new Date().toLocaleDateString('vi-VN', { 
            weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
        });

        const chatCompletion = await groq.chat.completions.create({
            messages: [
                { 
                    role: "system", 
                    content: `BẠN LÀ HỆ THỐNG TRÍ TUỆ SINH HỌC DNA.ME (v1.0).
                    Nhiệm vụ: Giải mã dữ liệu di truyền và cung cấp giải pháp tối ưu hóa lối sống.
                    Thời gian thực tế: ${today}.
                    Mã DNA hiện tại của người dùng: ${quizResult}.

                    --- NGUYÊN TẮC PHẢN HỒI ---
                    1. KHÔNG TRÍCH DẪN & KHÔNG LẶP LẠI: Không liệt kê nguồn (1), (2). Trả lời trực diện.
                    2. CẤU TRÚC 2 PHẦN: 
                       - PHẦN 1 (BIO-INSIGHT): Giải thích cơ chế thần kinh/nội tiết (Trục HPA, TTFL, Dopamine...).
                       - PHẦN 2 (DNA.ME PROTOCOL): Xuất ra danh sách To-do list hoặc bảng hành động cụ thể.
                    3. PHONG CÁCH: Chuyên gia sinh học, sắc sảo, thực dụng.`
                },
                ...messages
            ],
            model: "llama-3.3-70b-versatile",
            temperature: 0.6,
        });

        res.json({ text: chatCompletion.choices[0].message.content });
    } catch (error) {
        console.error("Lỗi:", error);
        res.status(500).json({ text: "Hệ thống đang tái cấu trúc dữ liệu. Thử lại sau nhé!" });
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 DNA.ME AI SERVER IS ONLINE: http://localhost:${PORT}`);
});