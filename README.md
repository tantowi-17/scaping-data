# 🚀 Live Chat Scraper + Sentiment Analysis

Script console browser untuk scraping dan analisis real-time chat dari website. Dilengkapi dengan analisis sentiment, word frequency, dan crypto mentions detection.

## 📋 Features

- ✅ **Real-time Scraping** - Otomatis ambil chat baru setiap 2 detik
- ✅ **No Duplicate** - Sistem deteksi duplikat otomatis
- ✅ **Sentiment Analysis** - Analisis mood positif/negatif dari chat
- ✅ **Word Frequency** - Kata-kata yang paling sering muncul
- ✅ **Crypto Mentions** - Deteksi token/coin yang disebutkan (DNT, BTC, ETH, dll)
- ✅ **Trending Topics** - Deteksi hashtags dan mentions
- ✅ **Export Data** - Export ke JSON/CSV
- ✅ **Search Function** - Cari chat berdasarkan keyword
- ✅ **Statistics** - User paling aktif, jumlah pesan, dll

## 🎯 Cara Penggunaan

### 1. Instalasi

1. Buka website yang ingin di-scrape
2. Tekan **F12** untuk membuka Developer Console
3. Copy & Paste script ke console
4. Tekan Enter

### 2. Basic Commands

```javascript
// Mulai scraping
chatScraper.start()

// Stop scraping
chatScraper.stop()

// Lihat semua data
chatScraper.getData()

// Lihat statistik
chatScraper.getStats()

// Hapus semua data
chatScraper.clearData()

// Cari chat
chatScraper.search("kata kunci")
```

### 3. Analysis Commands

```javascript
// Analisis lengkap (ALL-IN-ONE)
chatScraper.fullAnalysis()

// Kata terpopuler (top 20, min 2 huruf, tanpa filter)
chatScraper.getTopWords(20, 2, false)

// Kata terpopuler (filter kata umum)
chatScraper.getTopWords(20, 3, true)

// Token/Coin yang disebutkan
chatScraper.getCryptoMentions(15)

// Analisis sentiment
chatScraper.analyzeSentiment()

// Trending hashtags/mentions
chatScraper.getTrendingTopics(10)
```

### 4. Export Commands

```javascript
// Export data mentah ke JSON
chatScraper.exportJSON()

// Export data ke CSV
chatScraper.exportCSV()

// Export hasil analisis
chatScraper.exportAnalysis()
```

## 📊 Output Examples

### Top Words
```
┌─────────┬──────────┬───────┬────────────┐
│ (index) │   word   │ count │ percentage │
├─────────┼──────────┼───────┼────────────┤
│    0    │  'dnt'   │  245  │  '24.5%'   │
│    1    │  'gas'   │  156  │  '15.6%'   │
│    2    │ 'mantap' │  123  │  '12.3%'   │
│    3    │  'cuan'  │   98  │   '9.8%'   │
└─────────┴──────────┴───────┴────────────┘
```

### Crypto Mentions
```
┌─────────┬────────┬───────┐
│ (index) │ ticker │ count │
├─────────┼────────┼───────┤
│    0    │ 'DNT'  │  245  │
│    1    │ 'GLCH' │  156  │
│    2    │ 'BTC'  │   78  │
└─────────┴────────┴───────┘
```

### Sentiment Analysis
```
🎭 SENTIMENT ANALYSIS:
Overall Mood: 😊 POSITIVE (Bullish)
Positive Keywords: 423 - 68.5%
Negative Keywords: 195 - 31.5%

Positive Words: gas, mantap, cuan, profit, naik, moon
Negative Words: rugi, turun, zonk
```

## ⚙️ Konfigurasi

```javascript
// Ubah interval scraping (default: 2000ms)
chatScraper.config.interval = 3000

// Ubah maksimal data yang disimpan (default: 1000)
chatScraper.config.maxData = 5000

// Aktifkan auto export (default: false)
chatScraper.config.autoExport = true

// Ubah interval auto export (default: 60000ms = 1 menit)
chatScraper.config.exportInterval = 120000
```

## 📁 Data Structure

### Chat Object
```json
{
  "id": "CHAT-ID-62214795",
  "row": "1",
  "username": "user123",
  "userLabel": "New Trader",
  "userColor": "rgb(94, 94, 94)",
  "message": "DNT gas mantap",
  "timestamp": "2024-12-30T10:30:45.123Z",
  "scraped": 1735557045123
}
```

### Analysis Output
```json
{
  "stats": {
    "totalMessages": 1000,
    "uniqueUsers": 250
  },
  "topWords": [...],
  "cryptoMentions": [...],
  "sentiment": {
    "overallMood": "😊 POSITIVE (Bullish)",
    "positiveCount": 423,
    "negativeCount": 195,
    "positivePercentage": "68.5%"
  },
  "trending": [...]
}
```

## 🔍 Use Cases

### 1. Monitoring Chat Trading
```javascript
// Mulai monitoring
chatScraper.start()

// Setiap 5 menit, cek sentiment
setInterval(() => {
  const sentiment = chatScraper.analyzeSentiment()
  console.log('Market Mood:', sentiment.overallMood)
}, 300000)
```

### 2. Mencari Token yang Sedang Trending
```javascript
chatScraper.start()
// Tunggu 10 menit
setTimeout(() => {
  chatScraper.getCryptoMentions(20)
}, 600000)
```

### 3. Export Data Harian
```javascript
chatScraper.config.autoExport = true
chatScraper.config.exportInterval = 3600000 // 1 jam
chatScraper.start()
```

### 4. Monitor Kata Kunci Spesifik
```javascript
chatScraper.start()

// Cek setiap 1 menit
setInterval(() => {
  const results = chatScraper.search("pump")
  if (results.length > 10) {
    console.log('⚠️ Kata "pump" muncul', results.length, 'kali!')
  }
}, 60000)
```

## 🛠️ Troubleshooting

### Chat tidak ter-scrape
```javascript
// Cek apakah selector sudah benar
console.log(document.querySelector('.livechat ul'))

// Jika null, ubah selector
chatScraper.config.selector = 'selector-yang-benar'
```

### Data tidak muncul
```javascript
// Cek jumlah data
console.log(chatScraper.getData().length)

// Jika 0, pastikan scraper running
console.log(chatScraper.isRunning())
```

### Duplikat data
Script otomatis menghindari duplikat berdasarkan `data-id`. Jika masih ada duplikat, clear data dan restart:
```javascript
chatScraper.stop()
chatScraper.clearData()
chatScraper.start()
```

## 📝 Notes

- Data disimpan di memory browser, akan hilang jika tab ditutup
- Export data secara berkala untuk backup
- Scraping tidak melanggar ToS jika hanya untuk analisis pribadi
- Gunakan interval yang wajar agar tidak membebani website

## 🔧 Advanced Usage

### Custom Sentiment Words
```javascript
// Tambah kata positif
const myPositiveWords = ['lambo', 'rocket', 'ath']

// Tambah kata negatif  
const myNegativeWords = ['scam', 'rug', 'dead']

// Implementasi di analyzeSentiment()
```

### Filter Data by Time Range
```javascript
const last30Minutes = chatScraper.getData().filter(chat => {
  const time = new Date(chat.timestamp).getTime()
  const now = Date.now()
  return (now - time) < 1800000 // 30 menit
})
console.log('Chat 30 menit terakhir:', last30Minutes.length)
```

### Get Active Hours
```javascript
const hourlyActivity = {}
chatScraper.getData().forEach(chat => {
  const hour = new Date(chat.timestamp).getHours()
  hourlyActivity[hour] = (hourlyActivity[hour] || 0) + 1
})
console.table(hourlyActivity)
```

## 📜 License

MIT License - Free to use

## 👨‍💻 Author

Created with ❤️ for crypto traders and data enthusiasts

## 🤝 Contributing

Feel free to fork, modify, and improve this script!

---

**Version:** 2.0  
**Last Updated:** December 2024  
**Status:** ✅ Production Ready
