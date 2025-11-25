import { GoogleGenAI, HarmBlockThreshold, HarmCategory } from "@google/genai";
import MarkdownIt from "markdown-it";
import { maybeShowApiKeyBanner } from "./gemini-api-banner";
import "./style.css";

// 🔥 Isi API Key kamu di sini 🔥
let API_KEY = 'AIzaSyAKPDMX5r3tTVcuzAhDa0WbPd5bga3J690';

maybeShowApiKeyBanner(API_KEY);

const form = document.querySelector("#chat-form");
const promptInput = document.querySelector("input[name='prompt']");
const chatHistory = document.querySelector("#chat-history");

const ai = new GoogleGenAI({ apiKey: API_KEY });
const md = new MarkdownIt();

form.onsubmit = async (ev) => {
  ev.preventDefault();

  const prompt = promptInput.value.trim();
  if (!prompt) return;

  // Tampilkan pesan user
  const userMsgEl = document.createElement("div");
  userMsgEl.className = "chat-message user-message";
  userMsgEl.innerHTML = md.render(prompt);
  chatHistory.appendChild(userMsgEl);

  // Clear input
  promptInput.value = "";

  // Tampilkan placeholder AI
  const aiMsgEl = document.createElement("div");
  aiMsgEl.className = "chat-message ai-message";
  aiMsgEl.textContent = "Generating...";
  chatHistory.appendChild(aiMsgEl);
  chatHistory.scrollTop = chatHistory.scrollHeight;

  try {
    // Konten untuk AI
    const contents = [{ role: "user", parts: [{ text: prompt }] }];

    const stream = await ai.models.generateContentStream({
      model: "gemini-2.0-flash",
      contents,
      safetySettings: [
        {
          category: HarmCategory.HARM_CATEGORY_HARASSMENT,
          threshold: HarmBlockThreshold.BLOCK_ONLY_HIGH,
        },
      ],
    });

    let buffer = [];
    for await (let response of stream) {
      if (response.text) {
        buffer.push(response.text);
        aiMsgEl.innerHTML = md.render(buffer.join(""));
        chatHistory.scrollTop = chatHistory.scrollHeight;
      }
    }

  } catch (err) {
    aiMsgEl.innerHTML = "<span style='color:red;'>Error: " + err + "</span>";
  }
};
