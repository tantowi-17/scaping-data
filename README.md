Live Chat Scraper + Analysis (Console Script)

Live Chat Scraper adalah script JavaScript yang dijalankan langsung di browser console untuk melakukan scraping chat secara real-time, dilengkapi dengan analisis kata, sentiment, crypto mention, trending topic, serta export data ke JSON / CSV.

⚠️ Script ini tidak membutuhkan library tambahan dan hanya menggunakan JavaScript bawaan browser.

⸻

🚀 Fitur Utama
	•	✅ Scraping live chat real-time
	•	👤 Deteksi user & jumlah pesan
	•	📊 Analisis kata terpopuler
	•	💰 Deteksi token / crypto yang disebutkan
	•	🎭 Analisis sentiment (Bullish / Bearish / Neutral)
	•	🔥 Trending hashtag & mention
	•	🔍 Search chat berdasarkan kata / username
	•	💾 Export data ke JSON dan CSV
	•	📈 Export hasil analisis

⸻

🧩 Cara Menggunakan

1️⃣ Buka Browser Console
	•	Buka halaman website yang memiliki live chat
	•	Tekan F12 atau Right Click → Inspect → Console

2️⃣ Paste Script

Salin seluruh kode Live Chat Scraper lalu paste ke Console, tekan Enter.

Jika berhasil, akan muncul banner:

LIVE CHAT SCRAPER + ANALYSIS - v2.0


⸻

▶️ Basic Commands

Command	Fungsi
chatScraper.start()	Mulai scraping live chat
chatScraper.stop()	Hentikan scraping
chatScraper.getData()	Lihat semua data chat
chatScraper.getStats()	Statistik chat & user
chatScraper.clearData()	Hapus semua data
chatScraper.search('kata')	Cari chat tertentu

Contoh:

chatScraper.start();


⸻

📊 Analysis Commands

Command	Fungsi
chatScraper.fullAnalysis()	Analisis lengkap
chatScraper.getTopWords(20)	Kata terpopuler
chatScraper.getCryptoMentions(15)	Deteksi token crypto
chatScraper.analyzeSentiment()	Analisis sentiment
chatScraper.getTrendingTopics(10)	Trending hashtag / mention

Contoh:

chatScraper.analyzeSentiment();


⸻

🎭 Sentiment Analysis

Script secara otomatis mendeteksi sentiment berdasarkan kata yang sering muncul:

Positive (Bullish):
	•	gas, pump, moon, cuan, profit, naik, bullish, mantap

Negative (Bearish):
	•	dump, crash, turun, loss, rugi, merah, bearish

Hasil:
	•	Overall Mood
	•	Persentase Positive vs Negative

⸻

💾 Export Data

Command	Output
chatScraper.exportJSON()	File JSON chat
chatScraper.exportCSV()	File CSV chat
chatScraper.exportAnalysis()	JSON hasil analisis

Nama file otomatis:

chat_data_TIMESTAMP.json
chat_data_TIMESTAMP.csv
chat_analysis_TIMESTAMP.json


⸻

⚙️ Konfigurasi

Konfigurasi dapat diubah langsung di dalam script:

const CONFIG = {
  selector: '.livechat ul',
  interval: 2000,
  maxData: 1000,
  autoExport: false,
  exportInterval: 60000
};

Option	Deskripsi
selector	Selector DOM chat
interval	Interval scraping (ms)
maxData	Maks data disimpan
autoExport	Auto export JSON
exportInterval	Interval auto export


⸻

📌 Contoh Workflow Cepat

chatScraper.start();
// Tunggu beberapa menit
chatScraper.fullAnalysis();
chatScraper.exportCSV();
chatScraper.stop();


⸻

⚠️ Catatan Penting
	•	Script ini bergantung pada struktur HTML chat
	•	Selector mungkin perlu disesuaikan tiap platform
	•	Gunakan untuk keperluan analisis pribadi / riset
	•	Hormati Terms of Service website terkait

⸻

📄 Lisensi

Bebas digunakan untuk personal, riset, dan edukasi.

⸻

✨ Author

Live Chat Scraper Console Script
Versi: v2.0

Happy Scraping 🚀📊