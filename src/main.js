// Instagram Feed Integration
// 使用 Instagram 帳號: goodie_guanyin

const INSTAGRAM_CONFIG = {
  username: 'goodie_guanyin',
  // 指定要顯示的貼文 URL
  postUrls: [
    'https://www.instagram.com/p/DTP-h77kq0n/',
    'https://www.instagram.com/p/DTP-h77kq0n/',
    'https://www.instagram.com/p/DTqDhd3EtmM/'
  ]
};

// 使用 Instagram oEmbed API 嵌入特定貼文
async function loadInstagramFeed() {
  const feedContainer = document.getElementById('instagram-feed');
  
  // 清空容器
  feedContainer.innerHTML = '';
  
  // 為每個貼文創建嵌入元素
  for (const url of INSTAGRAM_CONFIG.postUrls) {
    const embedContainer = document.createElement('div');
    embedContainer.className = 'ig-card torn-edge';
    
    // 創建 blockquote 元素（Instagram 嵌入的標準方式）
    embedContainer.innerHTML = `
      <blockquote class="instagram-media" 
        data-instgrm-captioned 
        data-instgrm-permalink="${url}" 
        data-instgrm-version="14"
        style="background:#FFF; border:0; border-radius:3px; box-shadow:0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15); margin: 1px; max-width:540px; min-width:326px; padding:0; width:99.375%; width:-webkit-calc(100% - 2px); width:calc(100% - 2px);">
        <a href="${url}" target="_blank" rel="noopener noreferrer" style="background:#FFFFFF; line-height:0; padding:0 0; text-align:center; text-decoration:none; width:100%;">
          載入中...
        </a>
      </blockquote>
    `;
    
    feedContainer.appendChild(embedContainer);
  }
  
  // 載入 Instagram 嵌入腳本
  loadInstagramEmbedScript();
}

// 載入 Instagram 官方嵌入腳本
function loadInstagramEmbedScript() {
  // 檢查是否已經載入過腳本
  if (!window.instgrm) {
    const script = document.createElement('script');
    script.async = true;
    script.src = '//www.instagram.com/embed.js';
    script.onload = () => {
      // 腳本載入完成後處理嵌入
      if (window.instgrm) {
        window.instgrm.Embeds.process();
      }
    };
    document.body.appendChild(script);
  } else {
    // 如果已經載入，直接處理嵌入
    window.instgrm.Embeds.process();
  }
}

function createPostCard(post) {
  const mediaUrl = post.display_url || post.thumbnail_src;
  const caption = post.edge_media_to_caption?.edges[0]?.node?.text || '';
  const date = new Date(post.taken_at_timestamp * 1000).toLocaleDateString('zh-TW', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  const permalink = `https://www.instagram.com/p/${post.shortcode}/`;
  const likes = post.edge_liked_by?.count || 0;
  
  return `
    <div class="ig-card torn-edge">
      <a href="${permalink}" target="_blank" rel="noopener noreferrer">
        <div class="aspect-square overflow-hidden bg-gradient-to-br from-sky-light to-sky">
          <img 
            src="${mediaUrl}" 
            alt="${truncateText(caption, 50)}"
            class="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
            loading="lazy"
          />
        </div>
        <div class="p-4 bg-white">
          <p class="text-sm text-gray-700 line-clamp-2 mb-2 leading-relaxed">${truncateText(caption, 80)}</p>
          <div class="flex justify-between items-center text-xs text-gray-500">
            <span>${date}</span>
            <span class="flex items-center gap-1">
              <span class="text-red-500">❤️</span>
              ${formatNumber(likes)}
            </span>
          </div>
        </div>
      </a>
    </div>
  `;
}

function formatNumber(num) {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
}

function truncateText(text, maxLength) {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}

// 方案二：使用靜態展示（如果還沒設定 API）
function loadStaticInstagramPosts() {
  const feedContainer = document.getElementById('instagram-feed');
  
  // 示範用的靜態貼文
  const staticPosts = [
    {
      image: 'https://via.placeholder.com/400/8EC5E8/ffffff?text=Post+1',
      caption: '今天的手作時光 ✂️',
      date: '2026-02-01',
      link: '#'
    },
    {
      image: 'https://via.placeholder.com/400/F1B98A/ffffff?text=Post+2',
      caption: '分享一些小創作～',
      date: '2026-01-28',
      link: '#'
    },
    {
      image: 'https://via.placeholder.com/400/6E9F63/ffffff?text=Post+3',
      caption: '週末拼貼日記 📝',
      date: '2026-01-25',
      link: '#'
    },
    {
      image: 'https://via.placeholder.com/400/D8C3A5/ffffff?text=Post+4',
      caption: '新作品出爐！',
      date: '2026-01-20',
      link: '#'
    },
    {
      image: 'https://via.placeholder.com/400/CFE8F9/ffffff?text=Post+5',
      caption: '生活隨筆 ✨',
      date: '2026-01-15',
      link: '#'
    },
    {
      image: 'https://via.placeholder.com/400/EFE8DC/ffffff?text=Post+6',
      caption: '手作材料分享',
      date: '2026-01-10',
      link: '#'
    },
  ];
  
  feedContainer.innerHTML = staticPosts.map(post => `
    <div class="ig-card">
      <a href="${post.link}" target="_blank" rel="noopener noreferrer">
        <div class="aspect-square overflow-hidden bg-gray-100">
          <img 
            src="${post.image}" 
            alt="${post.caption}"
            class="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div class="p-4 bg-white">
          <p class="text-sm text-gray-700 mb-2">${post.caption}</p>
          <p class="text-xs text-gray-500">${post.date}</p>
        </div>
      </a>
    </div>
  `).join('');
}

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  // 載入 Instagram 貼文
  loadInstagramFeed();
  
  // Add parallax effect to clouds
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const clouds = document.querySelectorAll('.cloud-bg');
    clouds.forEach(cloud => {
      cloud.style.backgroundPosition = `center ${scrolled * 0.5}px`;
    });
  });
});

// Mobile menu toggle
const createMobileMenu = () => {
  const header = document.querySelector('header .max-w-6xl');
  const nav = document.querySelector('nav');
  
  if (window.innerWidth < 768 && !document.querySelector('.mobile-menu-btn')) {
    const menuBtn = document.createElement('button');
    menuBtn.className = 'mobile-menu-btn md:hidden bg-white p-2 rounded-lg shadow-paper';
    menuBtn.innerHTML = '☰';
    menuBtn.onclick = () => {
      nav.classList.toggle('hidden');
      nav.classList.toggle('flex');
      nav.classList.toggle('flex-col');
      nav.classList.toggle('absolute');
      nav.classList.toggle('top-20');
      nav.classList.toggle('right-4');
      nav.classList.toggle('bg-white');
      nav.classList.toggle('p-4');
      nav.classList.toggle('rounded-lg');
      nav.classList.toggle('shadow-paper');
    };
    header.querySelector('.flex').appendChild(menuBtn);
  }
};

window.addEventListener('resize', createMobileMenu);
createMobileMenu();
