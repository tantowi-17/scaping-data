// ============================================
// LIVE CHAT SCRAPER - Console Script
// ============================================
// Paste this code in browser console (F12)
// untuk scraping data chat secara real-time
// ============================================

(function() {
    // Konfigurasi
    const CONFIG = {
        selector: '.livechat ul', // Selector element chat
        interval: 2000, // Interval scraping (ms)
        maxData: 1000, // Max data yang disimpan
        autoExport: false, // Auto export ke JSON
        exportInterval: 60000 // Export setiap 60 detik
    };

    // Storage untuk data
    let chatData = [];
    let isRunning = false;
    let scrapeInterval = null;
    let exportInterval = null;
    let lastChatId = null;

    // Kata-kata umum yang mungkin diabaikan (opsional)
    const COMMON_WORDS = new Set([
        'yang', 'dan', 'di', 'ke', 'dari', 'ini', 'itu', 'untuk', 
        'pada', 'dengan', 'adalah', 'atau', 'juga', 'akan', 'ada',
        'nya', 'yg', 'the', 'a', 'an', 'in', 'on', 'at', 'to', 'for',
        'si', 'se', 'bro', 'ya', 'aja', 'deh', 'sih', 'dong', 'kok'
    ]);

    // Fungsi untuk scraping chat
    function scrapeChat() {
        const chatContainer = document.querySelector(CONFIG.selector);
        
        if (!chatContainer) {
            console.warn('⚠️ Chat container tidak ditemukan!');
            return [];
        }

        const chatItems = chatContainer.querySelectorAll('li[data-id]');
        const newChats = [];

        chatItems.forEach(item => {
            const chatId = item.getAttribute('data-id');
            const dataRow = item.getAttribute('data-row');
            
            // Cek apakah chat sudah ada
            if (chatData.some(chat => chat.id === chatId)) {
                return;
            }

            // Extract username
            const usernameEl = item.querySelector('span[aria-label]');
            const username = usernameEl ? usernameEl.textContent.trim().replace(':', '') : 'Unknown';
            const userLabel = usernameEl ? usernameEl.getAttribute('aria-label') : 'Unknown';
            const userColor = usernameEl ? usernameEl.style.color : '';

            // Extract message
            const messageEl = item.querySelector('span[class*="ml-"]');
            const message = messageEl ? messageEl.textContent.trim() : '';

            // Data chat
            const chatObj = {
                id: chatId,
                row: dataRow,
                username: username,
                userLabel: userLabel,
                userColor: userColor,
                message: message,
                timestamp: new Date().toISOString(),
                scraped: Date.now()
            };

            newChats.push(chatObj);
        });

        return newChats;
    }

    // Fungsi untuk menambah data
    function addNewChats(newChats) {
        if (newChats.length > 0) {
            chatData = [...newChats, ...chatData];
            
            // Batasi jumlah data
            if (chatData.length > CONFIG.maxData) {
                chatData = chatData.slice(0, CONFIG.maxData);
            }

            console.log(`✅ ${newChats.length} chat baru ditambahkan. Total: ${chatData.length}`);
            
            // Update last chat ID
            if (newChats.length > 0) {
                lastChatId = newChats[0].id;
            }
        }
    }

    // Fungsi analisis kata terpopuler (ALL WORDS)
    function getTopWords(limit = 20, minLength = 2, excludeCommon = false) {
        const wordCount = {};
        
        chatData.forEach(chat => {
            const words = chat.message.toLowerCase()
                .replace(/[^\w\s]/g, ' ') // Hapus karakter khusus
                .split(/\s+/)
                .filter(word => word.length >= minLength);

            words.forEach(word => {
                // Skip kata umum jika diaktifkan
                if (excludeCommon && COMMON_WORDS.has(word)) {
                    return;
                }
                wordCount[word] = (wordCount[word] || 0) + 1;
            });
        });

        const sorted = Object.entries(wordCount)
            .sort((a, b) => b[1] - a[1])
            .slice(0, limit)
            .map(([word, count]) => ({ 
                word, 
                count,
                percentage: ((count / chatData.length) * 100).toFixed(1) + '%'
            }));

        console.log('\n📊 TOP WORDS (Kata Terpopuler):');
        console.table(sorted);
        return sorted;
    }

    // Fungsi analisis cryptocurrency/token yang disebutkan
    function getCryptoMentions(limit = 10) {
        const cryptoCount = {};
        
        chatData.forEach(chat => {
            // Cari kata dengan huruf kapital 2-10 karakter (kemungkinan ticker)
            const matches = chat.message.match(/\b[A-Z]{2,10}\b/g);
            if (matches) {
                matches.forEach(ticker => {
                    cryptoCount[ticker] = (cryptoCount[ticker] || 0) + 1;
                });
            }
        });

        const sorted = Object.entries(cryptoCount)
            .sort((a, b) => b[1] - a[1])
            .slice(0, limit)
            .map(([ticker, count]) => ({ ticker, count }));

        console.log('\n💰 CRYPTO MENTIONS (Token/Coin yang Disebutkan):');
        console.table(sorted);
        return sorted;
    }

    // Fungsi analisis sentiment otomatis berdasarkan kata yang paling sering muncul
    function analyzeSentiment() {
        if (chatData.length === 0) {
            console.warn('⚠️ Belum ada data untuk dianalisis!');
            return null;
        }

        const topWords = getTopWords(50, 3, true);
        
        // Deteksi sentiment otomatis dari kata-kata yang sering muncul
        const positiveIndicators = {};
        const negativeIndicators = {};
        
        topWords.forEach(item => {
            const word = item.word;
            // Hitung kata-kata dengan konotasi tertentu
            if (word.match(/gas|pump|moon|naik|cuan|profit|untung|mantap|gacor|terbang|fokus|target|bullish/i)) {
                positiveIndicators[word] = item.count;
            }
            if (word.match(/dump|crash|turun|rugi|loss|zonk|red|merah|drop|bearish|jatuh/i)) {
                negativeIndicators[word] = item.count;
            }
        });

        const positiveTotal = Object.values(positiveIndicators).reduce((a, b) => a + b, 0);
        const negativeTotal = Object.values(negativeIndicators).reduce((a, b) => a + b, 0);
        const total = positiveTotal + negativeTotal;

        const result = {
            totalMessages: chatData.length,
            positiveKeywords: positiveIndicators,
            negativeKeywords: negativeIndicators,
            positiveCount: positiveTotal,
            negativeCount: negativeTotal,
            positivePercentage: total > 0 ? ((positiveTotal / total) * 100).toFixed(1) + '%' : '0%',
            negativePercentage: total > 0 ? ((negativeTotal / total) * 100).toFixed(1) + '%' : '0%',
            overallMood: positiveTotal > negativeTotal ? '😊 POSITIVE (Bullish)' : 
                         negativeTotal > positiveTotal ? '😟 NEGATIVE (Bearish)' : '😐 NEUTRAL'
        };

        console.log('\n🎭 SENTIMENT ANALYSIS:');
        console.log('Overall Mood:', result.overallMood);
        console.log('Positive Keywords:', result.positiveCount, '-', result.positivePercentage);
        console.log('Negative Keywords:', result.negativeCount, '-', result.negativePercentage);
        console.log('\nPositive Words:', Object.keys(positiveIndicators).join(', '));
        console.log('Negative Words:', Object.keys(negativeIndicators).join(', '));

        return result;
    }

    // Fungsi analisis trending topics
    function getTrendingTopics(limit = 10) {
        const topics = {};
        
        chatData.forEach(chat => {
            // Ekstrak hashtags
            const hashtags = chat.message.match(/#\w+/g);
            if (hashtags) {
                hashtags.forEach(tag => {
                    topics[tag] = (topics[tag] || 0) + 1;
                });
            }

            // Ekstrak mentions
            const mentions = chat.message.match(/@\w+/g);
            if (mentions) {
                mentions.forEach(mention => {
                    topics[mention] = (topics[mention] || 0) + 1;
                });
            }
        });

        const sorted = Object.entries(topics)
            .sort((a, b) => b[1] - a[1])
            .slice(0, limit)
            .map(([topic, count]) => ({ topic, count }));

        if (sorted.length > 0) {
            console.log('\n🔥 TRENDING TOPICS:');
            console.table(sorted);
        }
        return sorted;
    }

    // Fungsi lengkap analisis
    function fullAnalysis() {
        if (chatData.length === 0) {
            console.warn('⚠️ Belum ada data! Jalankan chatScraper.start() terlebih dahulu.');
            return;
        }

        console.log('\n' + '='.repeat(60));
        console.log('📈 FULL CHAT ANALYSIS');
        console.log('='.repeat(60));
        console.log(`Total Messages: ${chatData.length}`);
        console.log(`Unique Users: ${[...new Set(chatData.map(c => c.username))].length}`);
        console.log(`Time Range: ${chatData[chatData.length - 1]?.timestamp} - ${chatData[0]?.timestamp}`);
        
        const topWords = getTopWords(20, 2, false);
        const cryptoMentions = getCryptoMentions(15);
        const sentiment = analyzeSentiment();
        const trending = getTrendingTopics(10);
        
        return {
            stats: {
                totalMessages: chatData.length,
                uniqueUsers: [...new Set(chatData.map(c => c.username))].length
            },
            topWords,
            cryptoMentions,
            sentiment,
            trending
        };
    }

    // Fungsi export ke JSON
    function exportToJSON() {
        const dataStr = JSON.stringify(chatData, null, 2);
        const blob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `chat_data_${Date.now()}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        console.log('💾 Data berhasil di-export!');
    }

    // Fungsi export ke CSV
    function exportToCSV() {
        if (chatData.length === 0) {
            console.warn('⚠️ Tidak ada data untuk di-export!');
            return;
        }

        const headers = ['ID', 'Row', 'Username', 'User Label', 'Message', 'Timestamp'];
        const csvRows = [headers.join(',')];

        chatData.forEach(chat => {
            const row = [
                chat.id,
                chat.row,
                `"${chat.username}"`,
                `"${chat.userLabel}"`,
                `"${chat.message.replace(/"/g, '""')}"`,
                chat.timestamp
            ];
            csvRows.push(row.join(','));
        });

        const csvStr = csvRows.join('\n');
        const blob = new Blob([csvStr], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `chat_data_${Date.now()}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        console.log('💾 Data berhasil di-export ke CSV!');
    }

    // Fungsi export analysis
    function exportAnalysis() {
        const analysis = fullAnalysis();
        const dataStr = JSON.stringify(analysis, null, 2);
        const blob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `chat_analysis_${Date.now()}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        console.log('💾 Analysis berhasil di-export!');
    }

    // Fungsi start scraping
    function start() {
        if (isRunning) {
            console.warn('⚠️ Scraper sudah berjalan!');
            return;
        }

        console.log('🚀 Memulai live chat scraper...');
        console.log(`⏱️ Interval: ${CONFIG.interval}ms`);
        
        isRunning = true;

        // Scrape pertama kali
        const initialChats = scrapeChat();
        addNewChats(initialChats);

        // Set interval untuk scraping
        scrapeInterval = setInterval(() => {
            const newChats = scrapeChat();
            addNewChats(newChats);
        }, CONFIG.interval);

        // Auto export jika diaktifkan
        if (CONFIG.autoExport) {
            exportInterval = setInterval(() => {
                exportToJSON();
            }, CONFIG.exportInterval);
            console.log(`💾 Auto export diaktifkan (setiap ${CONFIG.exportInterval/1000}s)`);
        }

        console.log('✅ Scraper berjalan! Gunakan chatScraper.stop() untuk menghentikan.');
    }

    // Fungsi stop scraping
    function stop() {
        if (!isRunning) {
            console.warn('⚠️ Scraper tidak sedang berjalan!');
            return;
        }

        clearInterval(scrapeInterval);
        if (exportInterval) {
            clearInterval(exportInterval);
        }

        isRunning = false;
        console.log('🛑 Scraper dihentikan!');
        console.log(`📊 Total data terkumpul: ${chatData.length}`);
    }

    // Fungsi untuk melihat data
    function getData() {
        return chatData;
    }

    // Fungsi untuk melihat statistik
    function getStats() {
        const uniqueUsers = [...new Set(chatData.map(c => c.username))];
        const stats = {
            totalChats: chatData.length,
            uniqueUsers: uniqueUsers.length,
            topUsers: getTopUsers(5),
            firstChat: chatData[chatData.length - 1],
            lastChat: chatData[0]
        };
        console.table(stats.topUsers);
        return stats;
    }

    // Fungsi untuk mendapat top users
    function getTopUsers(limit = 10) {
        const userCount = {};
        chatData.forEach(chat => {
            userCount[chat.username] = (userCount[chat.username] || 0) + 1;
        });

        return Object.entries(userCount)
            .sort((a, b) => b[1] - a[1])
            .slice(0, limit)
            .map(([username, count]) => ({ username, count }));
    }

    // Fungsi untuk clear data
    function clearData() {
        const confirm = window.confirm('Apakah Anda yakin ingin menghapus semua data?');
        if (confirm) {
            chatData = [];
            lastChatId = null;
            console.log('🗑️ Data berhasil dihapus!');
        }
    }

    // Fungsi untuk search chat
    function search(keyword) {
        const results = chatData.filter(chat => 
            chat.message.toLowerCase().includes(keyword.toLowerCase()) ||
            chat.username.toLowerCase().includes(keyword.toLowerCase())
        );
        console.log(`🔍 Ditemukan ${results.length} hasil untuk "${keyword}"`);
        return results;
    }

    // API Public
    window.chatScraper = {
        start,
        stop,
        getData,
        getStats,
        clearData,
        exportJSON: exportToJSON,
        exportCSV: exportToCSV,
        exportAnalysis: exportAnalysis,
        search,
        // Analisis functions
        getTopWords: (limit, minLength, excludeCommon) => getTopWords(limit, minLength, excludeCommon),
        getCryptoMentions: (limit) => getCryptoMentions(limit),
        analyzeSentiment: analyzeSentiment,
        getTrendingTopics: (limit) => getTrendingTopics(limit),
        fullAnalysis: fullAnalysis,
        config: CONFIG,
        isRunning: () => isRunning
    };

    // Tampilkan bantuan
    console.log(`
╔════════════════════════════════════════╗
║  LIVE CHAT SCRAPER + ANALYSIS - v2.0  ║
╚════════════════════════════════════════╝

📌 Basic Commands:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• chatScraper.start()           - Mulai scraping
• chatScraper.stop()            - Stop scraping
• chatScraper.getData()         - Lihat semua data
• chatScraper.getStats()        - Lihat statistik
• chatScraper.clearData()       - Hapus data
• chatScraper.search(text)      - Cari chat

📊 Analysis Commands:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• chatScraper.fullAnalysis()            - Analisis lengkap
• chatScraper.getTopWords(20)           - Kata terpopuler
• chatScraper.getCryptoMentions(15)     - Token yang disebutkan
• chatScraper.analyzeSentiment()        - Analisis sentiment
• chatScraper.getTrendingTopics(10)     - Trending hashtags

💾 Export Commands:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• chatScraper.exportJSON()      - Export data ke JSON
• chatScraper.exportCSV()       - Export data ke CSV
• chatScraper.exportAnalysis()  - Export analisis

🚀 Quick Start: 
1. chatScraper.start()
2. Tunggu beberapa saat
3. chatScraper.fullAnalysis()
    `);

})();