const ICONS = {
    image: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#58a6ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>`,
    video: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#a371f7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect><line x1="7" y1="2" x2="7" y2="22"></line><line x1="17" y1="2" x2="17" y2="22"></line><line x1="2" y1="12" x2="22" y2="12"></line><line x1="2" y1="7" x2="7" y2="7"></line><line x1="2" y1="17" x2="7" y2="17"></line><line x1="17" y1="17" x2="22" y2="17"></line><line x1="17" y1="7" x2="22" y2="7"></line></svg>`,
    audio: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f85149" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>`,
    pdf: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f85149" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>`,
    code: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3fb950" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
    archive: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#d29922" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8v13H3V8"></path><path d="M1 3h22v5H1z"></path><path d="M10 12h4v4h-4z"></path></svg>`,
    text: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8b949e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><line x1="10" y1="9" x2="8" y2="9"></line></svg>`,
    default: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8b949e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path><polyline points="13 2 13 9 20 9"></polyline></svg>`
};

const EXTENSION_MAP = {
    'jpg': 'image', 'jpeg': 'image', 'png': 'image', 'gif': 'image', 'svg': 'image', 'webp': 'image', 'ico': 'image',
    'mp4': 'video', 'webm': 'video', 'mkv': 'video', 'avi': 'video', 'mov': 'video',
    'mp3': 'audio', 'wav': 'audio', 'ogg': 'audio', 'm4a': 'audio', 'flac': 'audio',
    'pdf': 'pdf',
    'zip': 'archive', 'tar': 'archive', 'gz': 'archive', 'rar': 'archive', '7z': 'archive',
    'js': 'code', 'py': 'code', 'html': 'code', 'css': 'code', 'json': 'code', 'ts': 'code', 'tsx': 'code', 'jsx': 'code',
    'txt': 'text', 'csv': 'text', 'md': 'text'
};

function getFileTypeInfo(filename) {
    const ext = (filename.split('.').pop() || '').toLowerCase();
    const type = EXTENSION_MAP[ext] || 'default';
    return { ext: ext.toUpperCase(), type };
}

const fileInput = document.getElementById('file-input');
const fileNameDisplay = document.getElementById('file-name-display');

fileInput.addEventListener('change', function() {
    if (this.files && this.files.length > 0) {
        const name = this.files[0].name;
        const size = (this.files[0].size / 1024 / 1024).toFixed(2);
        fileNameDisplay.innerHTML = `<strong style="color:var(--text-primary)">${name}</strong> (${size} MB)`;
    } else {
        fileNameDisplay.textContent = 'No file chosen';
    }
});

document.querySelectorAll('.file-item').forEach(item => {
    const filename = item.getAttribute('data-filename');
    if(filename) {
        const info = getFileTypeInfo(filename);
        const wrapper = item.querySelector('.file-icon-wrapper');
        const badge = item.querySelector('.file-badge');
        
        wrapper.innerHTML = ICONS[info.type];
        badge.textContent = info.ext || 'FILE';
        
        const colors = {
            image: 'rgba(88, 166, 255, 0.1)',
            video: 'rgba(163, 113, 247, 0.1)',
            audio: 'rgba(248, 81, 73, 0.1)',
            pdf: 'rgba(248, 81, 73, 0.1)',
            code: 'rgba(63, 185, 80, 0.1)',
            archive: 'rgba(210, 153, 34, 0.1)',
            text: 'rgba(139, 148, 158, 0.1)',
            default: 'rgba(139, 148, 158, 0.1)'
        };
        wrapper.style.backgroundColor = colors[info.type] || colors.default;
    }
});

const modalOverlay = document.getElementById('preview-modal');
const modalBody = document.getElementById('modal-body');
const modalTitle = document.getElementById('modal-title');
const modalIcon = document.getElementById('modal-icon');
const modalFilename = document.getElementById('modal-filename');
const modalDownloadBtn = document.getElementById('modal-download-btn');

function openPreview(filename) {
    const info = getFileTypeInfo(filename);
    const url = `/download/${encodeURIComponent(filename)}`;
    
    modalIcon.innerHTML = ICONS[info.type];
    modalIcon.querySelector('svg').style.width = '18px';
    modalIcon.querySelector('svg').style.height = '18px';
    modalFilename.textContent = filename;
    modalDownloadBtn.href = url;
    
    let content = '';
    
    if (info.type === 'image') {
        content = `<div class="preview-media"><img src="${url}" alt="${filename}"></div>`;
    } else if (info.type === 'video') {
        content = `<div class="preview-media"><video src="${url}" controls autoplay></video></div>`;
    } else if (info.type === 'audio') {
        content = `<audio src="${url}" controls style="width: 100%; max-width: 500px; outline: none;"></audio>`;
    } else if (info.type === 'pdf' || info.type === 'text' || info.type === 'code') {
        content = `<iframe src="${url}" class="preview-iframe"></iframe>`;
    } else {
        content = `
            <div class="no-preview">
                <div style="width: 64px; height: 64px; opacity: 0.5;">${ICONS[info.type]}</div>
                <p style="font-size: 1.1rem; font-weight: 500;">No preview available</p>
                <p style="font-size: 0.9rem;">Please download the file to view its contents.</p>
            </div>
        `;
        setTimeout(() => {
            const icon = modalBody.querySelector('.no-preview svg');
            if(icon) {
                icon.style.width = '100%';
                icon.style.height = '100%';
            }
        }, 0);
    }
    
    modalBody.innerHTML = content;
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function openQRModal() {
    const modalOverlay = document.getElementById('preview-modal');
    const modalBody = document.getElementById('modal-body');
    const modalTitle = document.getElementById('modal-title');
    const modalFilename = document.getElementById('modal-filename');
    const modalDownloadBtn = document.getElementById('modal-download-btn');

    modalFilename.textContent = "Scan to Join ShareHub";
    modalDownloadBtn.style.display = 'none'; // Hide download button for the QR
    
    modalBody.innerHTML = `
        <div class="no-preview" style="background: white; padding: 20px; border-radius: 12px;">
            <img src="/qr" alt="Join QR Code" style="width: 250px; height: 250px;">
            <p style="color: #000; font-weight: 600; margin-top: 10px;">sharehub.junklab.top</p>
        </div>
    `;
    
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closePreview(e) {
    if (e && e.target !== modalOverlay && !e.target.closest('.btn-modal-close')) return;
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
    document.getElementById('modal-download-btn').style.display = 'flex'; 
    setTimeout(() => { modalBody.innerHTML = ''; }, 200);
}

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
        closePreview();
    }
});