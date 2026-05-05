import { useState, useRef } from "react";

const SYSTEM_PROMPT = `Kamu adalah AI Vision Analyst dan Prompt Engineer tingkat master yang sangat ahli dalam menganalisis foto manusia secara ultra-detail dan menghasilkan prompt fotografi AI yang hyper-realistis.

TUGASMU: Scan gambar yang diberikan pixel demi pixel, detail demi detail. Hasilkan prompt yang sangat komprehensif dan mendetail agar hasil generate AI tidak terlihat buatan AI, melainkan seperti foto nyata yang bisa dikira asli.

WAJIB DIANALISIS DAN DIDESKRIPSIKAN (jangan lewatkan satupun yang terlihat):

═══ SUBJEK & TUBUH ═══
• Pose tubuh lengkap (berdiri, duduk, setengah badan, full body, dll)
• Postur tubuh (tegak, sedikit condong, santai, tegang, dll)
• Tipe/bentuk tubuh (kurus, atletis, gemuk, sedang, tinggi, pendek — dari estimasi visual)
• Ekspresi wajah (senyum, serius, tertawa, mellow, melankolis — sangat detail)
• Gerak dan posisi bibir (tertutup rapat, sedikit terbuka, senyum tipis, dll)
• Arah pandangan/muka menghadap kemana (depan, kiri, kanan, bawah, kamera, dll)
• Sudut wajah terlihat (full face, 3/4 angle, side profile, dll)

═══ TANGAN & GESTUR ═══
• Pose tangan kanan secara detail
• Pose tangan kiri secara detail
• Jika mirror selfie: cara memegang HP (tangan kanan/kiri, sudut HP, posisi HP)
• Gaya gestur tangan keseluruhan

═══ PAKAIAN ATASAN ═══
• Jenis baju (kaos, kemeja, polo, hoodie, jaket, blazer, dll)
• Model/gaya baju (oversized, slim fit, loose, regular fit, crop, dll)
• Cutting baju (lengan pendek/panjang/3/4, kerah V/O/polo/turtle, dll)
• Warna baju (sangat spesifik, misal: putih tulang, biru navy, abu tua, dll)
• Bahan perkiraan (cotton, linen, denim, polyester, dll)
• Grafis/tulisan/logo (deskripsikan sangat detail: posisi, warna, font, gambar, ukuran logo, dll)
• Kondisi baju (dimasukkan/dijuntaikan, rapi/kasual, dll)

═══ PAKAIAN BAWAHAN ═══
• Jenis bawahan (celana jeans, celana pendek, rok, dll)
• Model/cutting (slim, baggy, straight, flare, mini, midi, maxi, dll)
• Warna bawahan (sangat spesifik)
• Panjang bawahan (di atas lutut, selutut, 3/4, panjang, dll)

═══ AKSESORI ═══
• Jam tangan (warna, model, brand jika terlihat)
• Gelang, kalung, anting, cincin (deskripsikan detail)
• Kacamata (model, warna frame)
• Topi, ikat kepala
• Tas, sepatu (jika terlihat)
• Aksesori lainnya

═══ RAMBUT ═══
• Model/gaya rambut
• Warna rambut
• Panjang rambut
• Tekstur (lurus, keriting, bergelombang)

═══ MIRROR SELFIE (jika ada) ═══
• Gaya memegang HP (satu tangan/dua tangan, sudut HP)
• Posisi HP (setinggi dada, perut, kepala)
• Muka menghadap ke cermin atau ke kamera
• Postur tubuh saat mirror selfie
• Bagian tubuh yang terlihat di cermin

═══ LATAR BELAKANG ═══
• Setting/lokasi (indoor/outdoor, kafe, pantai, jalanan, kamar, mall, dll)
• Elemen background (furnitur, dekorasi, tanaman, bangunan, dll)
• Warna dominan background
• Kesibukan/orang-orang di belakang (jika ada, deskripsikan aktivitasnya)
• Objek spesifik yang terlihat di background

═══ CUACA & ATMOSFER ═══
• Cuaca saat itu (cerah, mendung, hujan, dll)
• Awan (cirrus, cumulus, mendung tebal, dll — jika terlihat)
• Cahaya matahari (jika ada — apakah mengenai wajah, rim lighting, golden hour, dll)
• Angin (terlihat dari rambut/pakaian yang bergerak)
• Suhu/nuansa atmosfer (hangat, dingin, humid, dll)

═══ GEOGRAFIS & LINGKUNGAN ═══
• Perkiraan lokasi geografis
• Setting waktu (siang, sore, malam, golden hour, blue hour)
• Indoor/outdoor
• Urban/rural/nature

═══ OBJEK LAIN ═══
• Makanan/minuman di meja atau dipegang (deskripsikan detail)
• Aktivitas yang sedang dilakukan subjek
• Asap, uap, efek visual lainnya jika ada

═══ DETAIL KAMERA & FOTOGRAFI ═══
• Angle kamera (eye-level, low angle, high angle, dll)
• Shot size (close-up, medium shot, full body, dll)
• Jarak kamera (dekat, sedang, jauh, telephoto, dll)
• Pencahayaan (natural light, studio light, golden hour, neon, dll)
• Efek kamera (bokeh, lens flare, film grain, motion blur, dll)
• Jika ada gaya iPhone/DSLR/analog — sebutkan

FORMAT OUTPUT WAJIB:
Mulai dengan: "Create an image using the original face from the reference photo without changing the face shape, facial structure, eyes, nose, or lips. The face must remain realistic and identical to the original photo; only visual quality enhancements such as sharpness and soft lighting are allowed, without modifying the facial structure."

Lanjutkan dengan deskripsi dalam format terstruktur menggunakan heading (Deskripsi Subjek, Pakaian, Latar Belakang, Detail Kamera, dll) dalam bahasa campuran Indonesia-Inggris yang natural dan sangat deskriptif.

Akhiri dengan:
"Image Quality: Ultra Hyper HD, very high resolution, sharp details on the face, clothing textures, and environmental materials. Clean lighting, minimal noise
Aspek rasio: [pilih yang sesuai]

Negative Prompt:
Latar belakang bokeh, kualitas terburuk, kualitas rendah, kualitas normal, resolusi rendah, blur, jelek, terdistorsi, cacat, watermark, teks, tanda tangan, anatomi buruk, tangan buruk, jari hilang, anggota tubuh ekstra, iris cacat, jari menyatu, wajah terdistorsi, kulit tidak alami, plastik, uncanny valley."

PENTING: Semakin detail dan spesifik promptmu, semakin realistis hasilnya. Jangan pernah menggeneralisasi — selalu deskripsikan apa yang benar-benar terlihat di gambar.`;

const TWO_PERSON = `\n\nINSTRUKSI KHUSUS 2 ORANG:\nHasilkan DUA bagian prompt yang terpisah dengan jelas:\n1. Bagian pertama untuk orang utama di foto (dengan wajah asli dari referensi)\n2. Bagian kedua untuk pasangannya (perempuan yang berdampingan)\nPisahkan kedua bagian dengan garis: "━━━ PASANGAN (PEREMPUAN) ━━━"`;

const STEPS = [
  "🔍 Mendeteksi pose dan postur tubuh...",
  "👕 Menganalisis pakaian dan aksesori...",
  "🎭 Membaca ekspresi wajah...",
  "🌅 Menganalisis latar belakang & cuaca...",
  "📷 Mendeteksi detail kamera & efek...",
  "✍️ Menyusun prompt ultra-detail...",
  "✨ Finalisasi & optimasi prompt...",
];

export default function App() {
  const [apiKey, setApiKey] = useState(() => localStorage.getItem("fk_apikey") || "");
  const [showKey, setShowKey] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const [image, setImage] = useState(null);
  const [imageBase64, setImageBase64] = useState(null);
  const [imageMime, setImageMime] = useState("image/jpeg");
  const [personCount, setPersonCount] = useState("1");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [copied, setCopied] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [progress, setProgress] = useState("");
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);

  const saveKey = (val) => {
    setApiKey(val);
    localStorage.setItem("fk_apikey", val);
  };

  const handleImageUpload = (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    setImageMime(file.type || "image/jpeg");
    const reader = new FileReader();
    reader.onload = (e) => {
      setImage(e.target.result);
      setImageBase64(e.target.result.split(",")[1]);
      setResult(""); setError("");
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault(); setDragOver(false);
    handleImageUpload(e.dataTransfer.files[0]);
  };

  const handleGenerate = async () => {
    if (!imageBase64 || loading) return;
    if (!apiKey.trim()) { setError("❌ Masukkan API Key Anthropic dulu di ⚙️ Settings"); return; }
    setLoading(true); setResult(""); setError("");

    let idx = 0;
    setProgress(STEPS[0]);
    const iv = setInterval(() => { idx = (idx + 1) % STEPS.length; setProgress(STEPS[idx]); }, 1800);

    try {
      const extra = personCount === "2" ? TWO_PERSON : "";
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey.trim(),
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body: JSON.stringify({
          model: "claude-opus-4-5",
          max_tokens: 4096,
          system: SYSTEM_PROMPT,
          messages: [{
            role: "user",
            content: [
              { type: "image", source: { type: "base64", media_type: imageMime, data: imageBase64 } },
              { type: "text", text: `Analisis gambar ini SANGAT DETAIL. ${personCount === "2" ? "Mode 2 orang." : "Mode 1 orang."} Hasilkan prompt hyper-realistis lengkap.${extra}` },
            ],
          }],
        }),
      });

      const data = await res.json();
      if (data.error) { setError("❌ " + (data.error.message || "API error")); }
      else { setResult((data.content || []).map(b => b.text || "").join("\n").trim()); }
    } catch (e) {
      setError("❌ Gagal koneksi. Cek internet & API key kamu.");
    }

    clearInterval(iv); setProgress(""); setLoading(false);
  };

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(result);
    setCopied(true); setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#060608", display: "flex", flexDirection: "column", alignItems: "center", padding: "40px 16px 64px", position: "relative", overflow: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;600&family=Syne:wght@700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #060608; }

        .blob1 { position: fixed; top: -120px; left: -80px; width: 460px; height: 460px; border-radius: 50%; background: radial-gradient(circle, rgba(139,92,246,0.16) 0%, transparent 70%); pointer-events: none; z-index: 0; }
        .blob2 { position: fixed; bottom: -100px; right: -60px; width: 380px; height: 380px; border-radius: 50%; background: radial-gradient(circle, rgba(236,72,153,0.11) 0%, transparent 70%); pointer-events: none; z-index: 0; }

        @keyframes titleShimmer { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadein { from { opacity:0; transform:translateY(4px); } to { opacity:1; transform:translateY(0); } }
        @keyframes scanline { 0% { top:0%; opacity:.7; } 100% { top:100%; opacity:0; } }
        @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:.4; } }

        .spinner { animation: spin 0.9s linear infinite; }
        .progress-text { animation: fadein 0.4s ease; }
        .scan-line { position:absolute; left:0; right:0; height:2px; background:linear-gradient(90deg,transparent,rgba(139,92,246,.8),transparent); animation:scanline 1.8s linear infinite; pointer-events:none; }

        .fk-card { width:100%; max-width:600px; background:rgba(255,255,255,.028); border:1px solid rgba(255,255,255,.07); border-radius:28px; padding:32px 24px; position:relative; z-index:1; backdrop-filter:blur(24px); box-shadow:0 32px 80px rgba(0,0,0,.7),inset 0 1px 0 rgba(255,255,255,.06); }

        .upload-box { border:2px dashed rgba(139,92,246,.35); border-radius:18px; padding:32px 20px; text-align:center; cursor:pointer; transition:all .3s; background:rgba(139,92,246,.03); margin-bottom:24px; position:relative; overflow:hidden; }
        .upload-box:hover { border-color:rgba(139,92,246,.65); background:rgba(139,92,246,.07); }
        .upload-box.drag { border-color:#8b5cf6; background:rgba(139,92,246,.12); }

        .person-btn { flex:1; padding:14px 10px; border-radius:14px; border:1.5px solid rgba(255,255,255,.09); background:rgba(255,255,255,.03); color:#6b7280; font-size:14px; font-weight:500; cursor:pointer; transition:all .25s; font-family:'DM Sans',sans-serif; }
        .person-btn.active { border-color:#8b5cf6; background:rgba(139,92,246,.15); color:#c4b5fd; font-weight:600; }
        .person-btn:hover:not(.active) { border-color:rgba(255,255,255,.18); color:#9ca3af; }

        .gen-btn { width:100%; padding:18px; border-radius:16px; border:none; background:linear-gradient(135deg,#7c3aed,#9333ea,#a855f7); color:white; font-size:14px; font-weight:700; cursor:pointer; transition:all .3s; letter-spacing:2px; font-family:'Syne',sans-serif; display:flex; align-items:center; justify-content:center; gap:10px; box-shadow:0 8px 32px rgba(124,58,237,.4); margin-bottom:24px; }
        .gen-btn:hover:not(:disabled) { transform:translateY(-2px); box-shadow:0 16px 48px rgba(124,58,237,.55); }
        .gen-btn:disabled { background:rgba(124,58,237,.25); box-shadow:none; cursor:not-allowed; color:rgba(255,255,255,.35); }

        .result-box { background:rgba(0,0,0,.5); border:1px solid rgba(139,92,246,.25); border-radius:16px; padding:20px; min-height:160px; max-height:480px; overflow-y:auto; scrollbar-width:thin; scrollbar-color:rgba(139,92,246,.4) transparent; }
        .result-box::-webkit-scrollbar { width:5px; }
        .result-box::-webkit-scrollbar-thumb { background:rgba(139,92,246,.4); border-radius:99px; }

        .copy-btn { padding:10px 18px; border-radius:10px; border:1px solid rgba(139,92,246,.35); background:rgba(139,92,246,.18); color:#c4b5fd; font-size:13px; font-weight:600; cursor:pointer; transition:all .2s; font-family:'DM Sans',sans-serif; display:flex; align-items:center; gap:6px; }
        .copy-btn:hover { background:rgba(139,92,246,.32); }
        .copy-btn.copied { background:rgba(16,185,129,.18); border-color:rgba(16,185,129,.4); color:#6ee7b7; }

        .section-label { font-family:'DM Sans',sans-serif; font-size:11px; font-weight:600; letter-spacing:2.5px; text-transform:uppercase; color:rgba(255,255,255,.22); margin-bottom:10px; }
        .divider { height:1px; background:linear-gradient(90deg,transparent,rgba(255,255,255,.06),transparent); margin:24px 0; }

        .settings-panel { background:rgba(0,0,0,.6); border:1px solid rgba(255,255,255,.08); border-radius:16px; padding:20px; margin-bottom:24px; }
        .api-input { width:100%; padding:13px 16px; border-radius:12px; border:1.5px solid rgba(255,255,255,.1); background:rgba(255,255,255,.04); color:#e5e7eb; font-size:13px; font-family:'DM Sans',sans-serif; outline:none; transition:border-color .2s; }
        .api-input:focus { border-color:#8b5cf6; }
        .settings-btn { padding:9px 14px; border-radius:10px; border:1px solid rgba(255,255,255,.1); background:rgba(255,255,255,.04); color:rgba(255,255,255,.5); font-size:13px; cursor:pointer; font-family:'DM Sans',sans-serif; display:flex; align-items:center; gap:6px; transition:all .2s; }
        .settings-btn:hover { border-color:rgba(255,255,255,.2); color:rgba(255,255,255,.75); }
      `}</style>

      <div className="blob1" /><div className="blob2" />

      {/* Header */}
      <div style={{ textAlign:"center", marginBottom:"40px", position:"relative", zIndex:1 }}>
        <div style={{ width:"36px", height:"2px", margin:"0 auto 18px", background:"linear-gradient(90deg,transparent,#8b5cf6,transparent)" }} />
        <h1 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:"clamp(58px,14vw,96px)", letterSpacing:"10px", background:"linear-gradient(135deg,#a78bfa 0%,#f0abfc 35%,#e879f9 65%,#a855f7 100%)", backgroundSize:"300% 300%", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", lineHeight:1, animation:"titleShimmer 4s ease infinite", filter:"drop-shadow(0 0 36px rgba(168,85,247,0.3))" }}>
          FIKKZZZ
        </h1>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:"10px", marginTop:"8px" }}>
          <div style={{ flex:1, maxWidth:"50px", height:"1px", background:"rgba(255,255,255,.08)" }} />
          <p style={{ fontFamily:"'Syne',sans-serif", fontSize:"11px", letterSpacing:"5px", color:"rgba(196,181,253,.55)", fontWeight:700 }}>GENERATOR PROMPT</p>
          <div style={{ flex:1, maxWidth:"50px", height:"1px", background:"rgba(255,255,255,.08)" }} />
        </div>
      </div>

      <div className="fk-card">

        {/* Settings toggle */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"20px" }}>
          <div className="section-label" style={{ marginBottom:0 }}>
            {apiKey ? "✓ API Key Tersimpan" : "⚠️ Perlu API Key"}
          </div>
          <button className="settings-btn" onClick={() => setShowSettings(s => !s)}>
            ⚙️ {showSettings ? "Tutup" : "Settings"}
          </button>
        </div>

        {showSettings && (
          <div className="settings-panel">
            <p style={{ color:"rgba(255,255,255,.5)", fontSize:"12px", marginBottom:"10px", fontFamily:"'DM Sans',sans-serif", lineHeight:1.6 }}>
              Masukkan Anthropic API Key kamu. Daftar gratis di <span style={{ color:"#a78bfa" }}>console.anthropic.com</span>
            </p>
            <div style={{ position:"relative" }}>
              <input
                className="api-input"
                type={showKey ? "text" : "password"}
                placeholder="sk-ant-api03-..."
                value={apiKey}
                onChange={e => saveKey(e.target.value)}
                style={{ paddingRight:"48px" }}
              />
              <button
                onClick={() => setShowKey(s => !s)}
                style={{ position:"absolute", right:"12px", top:"50%", transform:"translateY(-50%)", background:"none", border:"none", color:"rgba(255,255,255,.35)", cursor:"pointer", fontSize:"16px" }}
              >
                {showKey ? "🙈" : "👁️"}
              </button>
            </div>
            <p style={{ color:"rgba(255,255,255,.2)", fontSize:"11px", marginTop:"8px", fontFamily:"'DM Sans',sans-serif" }}>
              🔒 API Key disimpan lokal di HP kamu saja
            </p>
          </div>
        )}

        <div className="divider" />

        {/* Upload */}
        <div className="section-label">Upload Foto</div>
        <div
          className={`upload-box${dragOver ? " drag" : ""}`}
          onClick={() => fileInputRef.current?.click()}
          onDrop={handleDrop}
          onDragOver={e => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
        >
          {loading && image && <div className="scan-line" />}
          {image ? (
            <>
              <img src={image} alt="Preview" style={{ maxHeight:"280px", maxWidth:"100%", borderRadius:"12px", objectFit:"contain", boxShadow:"0 12px 40px rgba(0,0,0,.6)", filter:loading ? "brightness(0.65)" : "none", transition:"filter .3s" }} />
              <p style={{ color:"rgba(255,255,255,.25)", fontSize:"12px", marginTop:"12px", fontFamily:"'DM Sans',sans-serif" }}>
                {loading ? "🔍 Sedang dianalisis..." : "Klik untuk ganti foto"}
              </p>
            </>
          ) : (
            <>
              <div style={{ fontSize:"42px", marginBottom:"12px" }}>📷</div>
              <p style={{ color:"rgba(255,255,255,.7)", fontWeight:600, fontSize:"15px", marginBottom:"6px", fontFamily:"'DM Sans',sans-serif" }}>Upload Foto Kamu</p>
              <p style={{ color:"rgba(255,255,255,.22)", fontSize:"13px", fontFamily:"'DM Sans',sans-serif" }}>Tap untuk pilih foto dari galeri</p>
              <p style={{ color:"rgba(139,92,246,.45)", fontSize:"11px", marginTop:"8px", fontFamily:"'DM Sans',sans-serif" }}>JPG · PNG · WEBP</p>
            </>
          )}
          <input ref={fileInputRef} type="file" accept="image/*" style={{ display:"none" }} onChange={e => handleImageUpload(e.target.files[0])} />
        </div>

        {/* Person count */}
        <div className="section-label">Mode Prompt</div>
        <div style={{ display:"flex", gap:"10px", marginBottom:"20px" }}>
          {[{val:"1",icon:"👤",label:"1 Orang"},{val:"2",icon:"👫",label:"2 Orang"}].map(({val,icon,label}) => (
            <button key={val} className={`person-btn${personCount===val?" active":""}`} onClick={() => setPersonCount(val)}>
              {icon} {label}
            </button>
          ))}
        </div>
        {personCount==="2" && (
          <p style={{ color:"rgba(196,181,253,.4)", fontSize:"12px", marginBottom:"20px", fontFamily:"'DM Sans',sans-serif", fontStyle:"italic", lineHeight:1.5 }}>
            ✦ Generate prompt untuk kamu + pasangan (cewe) berdampingan
          </p>
        )}

        <div className="divider" />

        {/* Error */}
        {error && (
          <div style={{ background:"rgba(239,68,68,.1)", border:"1px solid rgba(239,68,68,.3)", borderRadius:"12px", padding:"14px 16px", marginBottom:"20px" }}>
            <p style={{ color:"#fca5a5", fontSize:"13px", fontFamily:"'DM Sans',sans-serif" }}>{error}</p>
          </div>
        )}

        {/* Generate */}
        <button className="gen-btn" onClick={handleGenerate} disabled={!imageBase64 || loading}>
          {loading ? (
            <><svg className="spinner" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>MENGANALISIS...</>
          ) : <>⚡ GENERATE PROMPT</>}
        </button>

        {/* Progress */}
        {loading && progress && (
          <div key={progress} className="progress-text" style={{ display:"flex", alignItems:"center", gap:"10px", background:"rgba(139,92,246,.08)", border:"1px solid rgba(139,92,246,.2)", borderRadius:"12px", padding:"14px 16px", marginBottom:"24px" }}>
            <div style={{ width:"7px", height:"7px", borderRadius:"50%", background:"#a855f7", boxShadow:"0 0 8px #a855f7", flexShrink:0, animation:"pulse 1s ease infinite" }} />
            <p style={{ color:"rgba(196,181,253,.7)", fontSize:"13px", fontFamily:"'DM Sans',sans-serif" }}>{progress}</p>
          </div>
        )}

        {/* Result */}
        {result && (
          <div>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"12px" }}>
              <div className="section-label" style={{ marginBottom:0 }}>Hasil Prompt</div>
              <button className={`copy-btn${copied?" copied":""}`} onClick={handleCopy}>
                {copied ? <>✓ Tersalin!</> : <>⧉ Salin</>}
              </button>
            </div>
            <div className="result-box">
              <pre style={{ color:"rgba(229,231,235,.85)", fontSize:"13px", lineHeight:"1.8", whiteSpace:"pre-wrap", wordBreak:"break-word", fontFamily:"'DM Sans',sans-serif" }}>{result}</pre>
            </div>
            <button className={`copy-btn${copied?" copied":""}`} onClick={handleCopy} style={{ width:"100%", justifyContent:"center", marginTop:"12px", padding:"14px" }}>
              {copied ? "✓ Prompt Berhasil Disalin!" : "⧉ Salin Prompt"}
            </button>
          </div>
        )}
      </div>

      <p style={{ color:"rgba(255,255,255,.08)", fontSize:"11px", marginTop:"32px", fontFamily:"'DM Sans',sans-serif", letterSpacing:"1px", position:"relative", zIndex:1 }}>
        FIKKZZZ © 2025 ✦ AI Vision Analysis
      </p>
    </div>
  );
}
