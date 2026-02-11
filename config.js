// ============================================
// 💝 CUSTOMIZE YOUR VALENTINE'S WEBSITE HERE 💝
// ============================================

const CONFIG = {
    // Your Valentine's name that will appear in the title
    // Example: "Jade", "Sarah", "Mike"
    valentineName: "Zainab",

    // The title that appears in the browser tab
    // You can use emojis! 💝 💖 💗 💓 🔥💕
    pageTitle: "Para mi niña hermosa 💝",

    // Floating emojis that appear in the background
    // Find more emojis at: https://emojipedia.org
    floatingEmojis: {
        hearts: ['🖤', '💖', '💝', '🔥', '❤️‍🔥','🌹' ],  // Heart emojis
        bears: ['🐈', '🌹']                       // Cute bear emojis

    },

    // Questions and answers
    // Customize each question and its possible responses
    questions: {
        first: {
            text: "Te caigo bien?",                                    // First interaction
            yesBtn: "Obvio",                                             // Text for "Yes" button
            noBtn: "No",                                               // Text for "No" button
            secretAnswer: "No bobo, TE AMO! 🖤"           // Secret hover message
        },
        second: {
            text: "Cuánto me quieres?",                          // For the love meter
            startText: "Tanto me quieres?!",                                   // Text before the percentage
            nextBtn: "Siguiente 🖤"                                         // Text for the next button
        },
        third: {
            text: "¿Me harías el placer de ser mi San Valentín este 2025? 🌹", // The big question!
            yesBtn: "SI!",                                             // Text for "Yes" button
            noBtn: "No :("                                                 // Text for "No" button
        }
    },

    // Love meter messages
    // They show up depending on how far they slide the meter
    loveMessages: {
        extreme: "Hasta la luna y sin vuelta atrás! 🥰🚀🌙",  // Shows when they go past 5000%
        high: "HEHEHEHEHEHEHEH QUE VERGUENZA AMOR",              // Shows when they go past 1000%
        normal: "Tantisimo!? hehe 🥰"                           // Shows when they go past 100%
    },

    // Messages that appear after they say "Yes!"
    celebration: {
        title: "Let's goo! Me haces el hombre más feliz de todos",
        message: "Prometo hacerte feliz este San Valentin y TODOS los que vienen!",
        emojis: ""  // These will bounce around
    },

    // Color scheme for the website
    // Use https://colorhunt.co or https://coolors.co to find beautiful color combinations
    colors: {
        backgroundStart: "#ea9a9aff",      // Gradient start (try pastel colors for a soft look)
        backgroundEnd: "#ffc3a0",        // Gradient end (should complement backgroundStart)
        buttonBackground: "#dd0404ff",     // Button color (should stand out against the background)
        buttonHover: "#a10c0cff",          // Button hover color (slightly lighter than buttonBackground)
        textColor: "#ff4757"             // Text color (make sure it's readable!)
    },

    // Animation settings
    // Adjust these if you want faster/slower animations
    animations: {
        floatDuration: "15s",           // How long it takes hearts to float up (10-20s recommended)
        floatDistance: "50px",          // How far hearts move sideways (30-70px recommended)
        bounceSpeed: "0.5s",            // Speed of bouncing animations (0.3-0.7s recommended)
        heartExplosionSize: 1.5         // Size of heart explosion effect (1.2-2.0 recommended)
    },

    // Background Music (Optional)
    // Add your own music URL after getting proper licenses
    music: {
        enabled: true,                     // Music feature is enabled
        autoplay: true,                    // Try to autoplay (note: some browsers may block this)
        musicUrl: "https://res.cloudinary.com/dfllkk4fo/video/upload/v1770844294/Ed_Sheeran_-_Perfect_yuhrnl.mp3", // Music streaming URL
        startText: "🎵 Play Music",        // Button text to start music
        stopText: "🔇 Stop Music",         // Button text to stop music
        volume: 0.5                        // Volume level (0.0 to 1.0)
    }
};

// Don't modify anything below this line unless you know what you're doing
window.VALENTINE_CONFIG = CONFIG; 