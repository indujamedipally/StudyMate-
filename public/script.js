// Upload PDF
async function uploadPDF() {
  const fileInput = document.getElementById("pdfUpload");
  const status = document.getElementById("uploadStatus");

  if (fileInput.files.length === 0) {
    alert("⚠️ Please select a PDF first!");
    return;
  }

  const formData = new FormData();
  formData.append("pdf", fileInput.files[0]);

  const res = await fetch("/upload", { method: "POST", body: formData });
  const data = await res.json();
  status.textContent = data.message;
}

// Send a question
async function sendQuestion() {
  const q = document.getElementById("question").value;
  if (!q) return;

  addMessage("user", q);
  document.getElementById("question").value = "";

  const res = await fetch("/ask", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question: q })
  });

  const data = await res.json();
  addMessage("assistant", data.answer);
}

// Add messages to chat window
function addMessage(role, text) {
  const div = document.createElement("div");
  div.className = "msg " + role;
  div.textContent = text;
  document.getElementById("messages").appendChild(div);

  // Scroll to bottom
  document.getElementById("messages").scrollTop =
    document.getElementById("messages").scrollHeight;
}
