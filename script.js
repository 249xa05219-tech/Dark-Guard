document.addEventListener("DOMContentLoaded", () => {
    // --- Dark Pattern Logic ---
    const analyzeBtn = document.getElementById("analyze-btn");
    const input = document.getElementById("scan-input");
    const resultArea = document.getElementById("result-area");
    const progressFill = document.getElementById("progress-fill");
    const analysisText = document.getElementById("analysis-text");
    const riskLabel = document.getElementById("risk-label");
    const riskScore = document.getElementById("risk-score");

    const darkPatterns = [
        { word: "subscribe", weight: 3, msg: "Forced Continuity detected." },
        { word: "accept all", weight: 3, msg: "Privacy Zuckering (Aggressive Consent)." },
        { word: "hurry", weight: 2, msg: "False Urgency." },
        { word: "limited time", weight: 2, msg: "Scarcity Tactic." },
        { word: "no thanks", weight: 2, msg: "Confirmshaming detected." },
        { word: "credit card required", weight: 4, msg: "Hidden Subscription Trap." }
    ];

    analyzeBtn.addEventListener("click", () => {
        let text = input.value.toLowerCase();
        if(!text) return alert("Please enter text!");

        resultArea.classList.remove("hidden");
        let score = 0;
        let findings = [];

        darkPatterns.forEach(p => {
            if(text.includes(p.word)) {
                score += p.weight;
                findings.push(p.msg);
            }
        });

        let finalScore = Math.min(score, 10);
        riskScore.textContent = `${finalScore}/10`;
        progressFill.style.width = `${finalScore * 10}%`;

        if(finalScore > 6) {
            progressFill.style.backgroundColor = "#f43f5e";
            riskLabel.textContent = "High Risk Detected";
            analysisText.innerHTML = `<strong>Warning:</strong> ${findings.join(" ")}`;
        } else {
            progressFill.style.backgroundColor = "#10b981";
            riskLabel.textContent = "Low Risk";
            analysisText.textContent = "This content appears relatively safe.";
        }
    });

    // --- Chatbot Logic ---
    const chatToggle = document.getElementById("chat-toggle");
    const chatWindow = document.getElementById("chat-window");
    const closeChat = document.getElementById("close-chat");
    const chatInput = document.getElementById("chat-input");
    const chatBody = document.getElementById("chat-body");
    const sendChat = document.getElementById("send-chat");

    chatToggle.onclick = () => chatWindow.classList.toggle("hidden");
    closeChat.onclick = () => chatWindow.classList.add("hidden");

    sendChat.onclick = () => {
        let val = chatInput.value;
        if(!val) return;

        // User Message
        chatBody.innerHTML += `<div class="user-msg">${val}</div>`;
        chatInput.value = "";

        // Bot Response
        setTimeout(() => {
            let response = "I'm analyzing that tactic... it looks like a common dark pattern used to trick users.";
            if(val.toLowerCase().includes("free")) response = "Be careful! 'Free' often leads to hidden subscription traps.";
            chatBody.innerHTML += `<div class="bot-msg">${response}</div>`;
            chatBody.scrollTop = chatBody.scrollHeight;
        }, 800);
    };
});