function convertAndDownload() {
    const url = document.getElementById('videoUrl').value;
    
    // შემოწმება
    if (!url.includes('youtube.com') && !url.includes('youtu.be')) {
        return alert("გთხოვ, ჩასვი სწორი YouTube ლინკი!");
    }

    // შედეგის არეალის გამოჩენა
    const resultArea = document.getElementById('resultArea');
    const downloadLinks = document.getElementById('downloadLinks');
    
    resultArea.style.display = 'block';
    
    // ღილაკის გენერაცია
    downloadLinks.innerHTML = `
        <a href="https://loader.to/api/button/?url=${encodeURIComponent(url)}&f=mp4" 
           target="_blank" class="download-btn" style="background:#000; color:#00ff00; border:2px solid #00ff00; text-decoration:none; margin-top:0;">
           ✅ გადმოწერე ვიდეო აქ
        </a>
    `;
}