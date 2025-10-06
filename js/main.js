// Main JS: interactive recommendations and simple responsive nav
document.getElementById('year')?.textContent = new Date().getFullYear();

const data = {
  beach: [
    {
      title: "Phuket Beach, Thailand",
      desc: "Powdery sand, clear water — perfect for sunbathing and water sports.",
      images: [
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80",
        "https://images.unsplash.com/photo-1501959915551-4e8a1e9a7e7a?w=1200&q=80"
      ]
    },
    {
      title: "Goa, India",
      desc: "Lively beaches with great food and sunset views.",
      images: [
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200&q=80",
        "https://images.unsplash.com/photo-1518291343311-76f3f1a1f9a6?w=1200&q=80"
      ]
    }
  ],
  temple: [
    {
      title: "Angkor Wat, Cambodia",
      desc: "Vast temple complex, stunning sunrise views and Khmer architecture.",
      images: [
        "https://images.unsplash.com/photo-1505685296765-3a2736de412f?w=1200&q=80",
        "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=80"
      ]
    },
    {
      title: "Kashi Vishwanath Temple, Varanasi, India",
      desc: "One of the most important Hindu temples on the Ganges.",
      images: [
        "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=1200&q=80",
        "https://images.unsplash.com/photo-1549880338-65ddcdfd017b?w=1200&q=80"
      ]
    }
  ],
  country: {
    thailand: {
      title: "Thailand Highlights",
      desc: "Beaches, culture, temples and great street food.",
      images: [
        "https://images.unsplash.com/photo-1506973035872-a4f7e5b9b0a2?w=1200&q=80",
        "https://images.unsplash.com/photo-1473654729523-203e25dfda10?w=1200&q=80"
      ]
    },
    india: {
      title: "India Highlights",
      desc: "Diverse landscapes, beaches, historic temples and vibrant cities.",
      images: [
        "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?w=1200&q=80",
        "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200&q=80"
      ]
    },
    greece: {
      title: "Greece Highlights",
      desc: "Mediterranean beaches, islands and ancient temples.",
      images: [
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80",
        "https://images.unsplash.com/photo-1502767089025-6572583495b0?w=1200&q=80"
      ]
    }
  }
};

function renderRecommendation(pref, countryKey){
  const container = document.getElementById('recommendations');
  container.innerHTML = '';
  if(pref === 'beach' || pref === 'temple'){
    const list = data[pref];
    list.forEach(item=>{
      const s = document.createElement('section');
      s.className = 'reco card';
      s.innerHTML = `<h3>${item.title}</h3>
        <p>${item.desc}</p>
        <div class="images">
          <img class="reco-img" src="${item.images[0]}" alt="${item.title} image 1" />
          <img class="reco-img" src="${item.images[1]}" alt="${item.title} image 2" />
        </div>`;
      container.appendChild(s);
    });
  } else if(pref === 'country'){
    const c = data.country[countryKey];
    const s = document.createElement('section');
    s.className = 'reco card';
    s.innerHTML = `<h3>${c.title}</h3>
      <p>${c.desc}</p>
      <div class="images">
        <img class="reco-img" src="${c.images[0]}" alt="${c.title} image 1" />
        <img class="reco-img" src="${c.images[1]}" alt="${c.title} image 2" />
      </div>`;
    container.appendChild(s);
  }
}

document.getElementById('show-reco').addEventListener('click', ()=>{
  const pref = document.querySelector('input[name="pref"]:checked').value;
  const country = document.getElementById('country-select').value;
  renderRecommendation(pref, country);
});

// small nav toggle for mobile
document.getElementById('menu-toggle').addEventListener('click', ()=>{
  const nav = document.getElementById('main-nav');
  if(nav.style.display === 'flex') nav.style.display = '';
  else nav.style.display = 'flex';
});
