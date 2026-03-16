function convertAndDownload() {
    const url = document.getElementById('videoUrl').value;
    
    if (!url.includes('youtube.com') && !url.includes('youtu.be')) {
        return alert("გთხოვ, ჩასვი სწორი YouTube ლინკი!");
    }

    // ვამოწმებთ ლინკს: არის თუ არა Shorts-ი
    const isShort = url.includes('/shorts/') || url.includes('youtube.com/shorts/');
    
    // ვარჩევთ წარწერას ტიპის მიხედვით
    const buttonText = isShort ? "Shorts-ის გადმოწერა" : "Video-ს გადმოწერა";
    const borderColor = isShort ? "#ff0000" : "#ffffff"; // Shorts-ისთვის წითელი, ვიდეოსთვის თეთრი

    const resultArea = document.getElementById('resultArea');
    const downloadLinks = document.getElementById('downloadLinks');
    
    resultArea.style.display = 'block';
    
    downloadLinks.innerHTML = `
        <a href="https://loader.to/api/button/?url=${encodeURIComponent(url)}&f=mp4" 
           target="_blank" 
           class="download-btn" 
           style="background:#000; color:${borderColor}; border:2px solid ${borderColor}; text-decoration:none; display:block; padding:15px; border-radius:12px; margin-top:15px;">
           ✅ ${buttonText}
        </a>
    `;
}