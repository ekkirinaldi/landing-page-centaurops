Good, I have enough data now. Here's the complete location mapping for your Mapbox integration:

---

## 📍 Artha Graha Agraria — Location Data for Mapbox

---

### 🏢 PT PASIFIK AGRO SENTOSA (Parent HQ)
- **Jakarta, DKI Jakarta** — Corporate HQ
- Focus: `corporate_hq`
- Approx coords: `-6.2088, 106.8456`

---

### 🌴 PALM OIL (Kelapa Sawit) PLANTATIONS

**PT Barumun Agro Sentosa (BAS) — Sumatera Utara**
- Kecamatan Simangambat, Kabupaten Padang Lawas Utara
- 3 sub-estates: Kebun Aek Kulim, Kebun Aek Sigala-gala, Kebun Aek Barumun + 1 CPO Mill
- Focus: `palm_oil_plantation`, `cpo_mill`
- Approx coords: `1.6200, 99.7800`

**PT Rimba Mujur Mahkota (RMM) — Sumatera Utara**
- Sikarakara, Kecamatan Natal, Kabupaten Mandailing Natal
- Has CPO mill on site
- Focus: `palm_oil_plantation`, `cpo_mill`
- Approx coords: `0.5500, 99.0800`

**PT Dinamika Inti Sentosa (DIS) — Sumatera Utara**
- Desa Sale Baru & Desa Tabuyung, Kecamatan Muara Batang Gadis + Desa Sundutan Tigo, Kecamatan Natal, Kabupaten Mandailing Natal
- 9,600 ha, no CPO mill (sends FFB to RMM)
- Focus: `palm_oil_plantation`
- Approx coords: `0.4800, 99.1500`

**PT Mitra Aneka Rezeki (MAR) — Kalimantan Barat**
- Jl. Gunung Batuwangkang, Ambawang, Kecamatan Kubu, Kabupaten Kubu Raya
- 2 CPO mills (Banyuasin 30 ton/hour + Kubu Raya 45 ton/hour)
- Focus: `palm_oil_plantation`, `cpo_mill`
- Approx coords: `-0.1500, 109.5000`

**PT Cipta Usaha Sejati (CUS) — Kalimantan Barat**
- Simpang Hilir, Kabupaten Kayong Utara
- Has CPO mill
- Focus: `palm_oil_plantation`, `cpo_mill`
- Approx coords: `-1.1000, 110.0500`

**PT Jalin Vaneo (JV) — Kalimantan Barat**
- Kabupaten Kayong Utara, Kalimantan Barat — 20,000 ha concession area
- Has CPO mill
- Focus: `palm_oil_plantation`, `cpo_mill`
- Approx coords: `-1.0500, 110.0200`

---

### 🍬 SUGAR INDUSTRY

**PT Angels Products / Pabrik Gula Rafinasi — Banten**
- Refined sugar factory located in Banten
- Focus: `refined_sugar_factory`
- Approx coords: `-6.1200, 106.1500`

**PT Pesona Inti Rasa (GulaVit) / Pabrik Gula Putih — Kendal, Jawa Tengah**
- White crystal sugar factory in Kendal
- Focus: `sugar_mill`
- Approx coords: `-6.9200, 110.1900`

**Perkebunan & Pabrik Tebu — Sulawesi Tenggara (2 sites)**
- 2 sugarcane plantations and mills in Southeast Sulawesi
- Focus: `sugarcane_plantation`, `sugar_mill`
- Approx coords (site 1): `-4.1400, 122.1700` (Konawe area)
- Approx coords (site 2): `-4.3000, 122.3000` (Kolaka area)

---

### 🌿 TEA PLANTATION

**Pabrik & Perkebunan Teh — Jawa Barat**
- Tea plantation and factory in West Java
- Focus: `tea_plantation`
- Approx coords: `-7.2000, 107.5000` (estimated Cianjur/Garut highland area)

---

### 🐄 PT MULTIAGRO PANGAN LESTARI — Jawa Barat
- Kampung Nyengcle, Desa Selawangi, Kecamatan Tanjung Sari, Kabupaten Bogor
- 320–500 ha, cattle breeding + fattening, goats, deer, poultry, aquaculture
- Focus: `cattle_farming`, `poultry`, `mixed_livestock`, `aquaculture`
- Approx coords: `-6.5800, 107.0900`

---

### ⚠️ Notes for Mapbox Implementation
- Coords marked as **approx** are centroid-level (kabupaten/kecamatan), not exact concession boundaries — good for markers, not polygons
- For polygon-level accuracy on concession land, you'd need HGU (Hak Guna Usaha) boundary data from BPN or One Map Indonesia
- The Sulawesi Tenggara sugarcane sites and Jawa Barat tea site have the least precise location data publicly available — flag these for verification