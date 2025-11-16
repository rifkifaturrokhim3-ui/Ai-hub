// ===== Mode Gelap / Terang =====
const toggleTheme = document.getElementById('toggleTheme');
toggleTheme.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

// ===== Fungsi Panggil API =====
async function callAI(prompt) {
    try {
        const res = await fetch("/api/ai", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({ prompt })
        });
        const data = await res.json();
        return data.result || "Tidak ada respons dari AI";
    } catch (err) {
        console.error(err);
        return "Gagal memanggil AI.";
    }
}

// ===== Chat AI =====
const chatBox = document.getElementById('chatBox');
const chatInput = document.getElementById('chatInput');
const sendBtn = document.getElementById('sendBtn');

sendBtn.addEventListener('click', async () => {
    const msg = chatInput.value.trim();
    if(!msg) return;
    appendMessage('Anda', msg);
    chatInput.value = '';
    const aiResponse = await callAI(msg);
    appendMessage('AI', aiResponse);
});

function appendMessage(sender, message) {
    const div = document.createElement('div');
    div.innerHTML = `<strong>${sender}:</strong> ${message}`;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
}

// ===== Generate Konten =====
const generateBtn = document.getElementById('generateBtn');
const generateInput = document.getElementById('generateInput');
const generateOutput = document.getElementById('generateOutput');

generateBtn.addEventListener('click', async () => {
    const topic = generateInput.value.trim();
    if(!topic) return;
    generateOutput.innerHTML = "Sedang memproses...";
    const content = await callAI("Buat konten AI tentang: " + topic);
    generateOutput.innerHTML = content;
});

// ===== Analisis Teks =====
const analyzeBtn = document.getElementById('analyzeBtn');
const analyzeInput = document.getElementById('analyzeInput');
const analyzeOutput = document.getElementById('analyzeOutput');

analyzeBtn.addEventListener('click', async () => {
    const text = analyzeInput.value.trim();
    if(!text) return;
    analyzeOutput.innerHTML = "Sedang menganalisis...";
    const analysis = await callAI("Analisis teks berikut: " + text);
    analyzeOutput.innerHTML = analysis;
});