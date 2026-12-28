// config.js - ESM Version
import dotenv from 'dotenv';
dotenv.config();

const config = {
    // MongoDB Configuration (only this is from process.env)
    MONGODB_URL: process.env.MONGODB_URL || '',
    
    // Fixed Database Name
    DB_NAME: process.env.DB_NAME || '',
    
    // Collections Configuration
    COLLECTIONS: {
        SESSIONS: 'whatsapp_sessions',
        NUMBERS: 'active_numbers',
        CONFIGS: 'bot_configs'
    },
    
    // Bot Configuration
    AUTO_VIEW_STATUS: 'true',
    ANTI_STATUS: 'false',
    AUTO_LIKE_STATUS: 'false',
    MENTION_REPLY: 'false',
    AUTO_RECORDING: 'false',
    AUTO_REACT: 'false',
    AUTO_TYPING: 'false',
    ALWAYS_ONLINE: 'false',
    VERSION: '3.0.0 Bᴇᴛᴀ',
    DESCRIPTION: '*© POWERED BY 𝑨𝑨𝑸𝑰𝑳 𝑴𝑫*',
    ANTI_DELETE_PATH: 'inbox',
    ANTI_DELETE: 'false',
    ANTI_EDIT_PATH: 'inbox',
    ANTI_EDIT: 'false',
    STICKER_NAME: '𝑨𝑨𝑸𝑰𝑳 𝑴𝑫',
    ANTI_LINK: 'true',
    WELCOME: 'false',
    GOODBYE: 'false',
    WELCOME_MESSAGE: '⎯꯭᪳𝆺𝅥⃝🎀𝁘𝐘๏̚๏̚𝐔̊ 𝐀ɼ֟፝𝛆̽ 𝐖𝛆̽ɭɕ͛❍ϻ͜͡𝛆̽ 𝐓๏̚ 𝐌ɣ̬ 𝐆ɼ֟፝๏̚ʊ̊℘ 𝐂ʊ̊ʈ𝛆 𝐌𝛆̽ϻ֟፝𝛃𝛆̽ɼ֟፝ 🥹💗🫶🏻⎯꯭᪳ᥫ᭡',
    GOODBYE_MESSAGE: '⎯꯭᪳𝆺𝅥⃝🎀𝁘𝐆๏̚๏̚𝐝𝐛𝐲𝐞 𝐓๏̚ 𝐌ɣ̬ 𝐆ɼ֟፝๏̚ʊ̊℘ 𝐂ʊ̊ʈ𝛆 𝐌𝛆̽ϻ֟፝𝛃𝛆̽ɼ֟፝ 🥹💔🫶🏻⎯꯭᪳ᥫ᭡',
    ADMIN_ACTION: 'false',
    MODE: 'public',
    PREFIX: '.',
    ANTI_CALL: 'false',
    REJECT_MSG: '*Call Rejected Automatically 📵*',
    READ_MESSAGE: 'false',
    AUTO_STATUS_SEEN: 'true',
    OWNER_REACT: 'false',
    AUTO_LIKE_EMOJI: ['💗', '🫠', '🫶', '🫀', '💐'],
    REACT_EMOJIS: ['🌈', '🕊️', '🌚', '🦢', '🎀', '💗', '🌺', '🌝', '🦋', '💐', '👀', '🍂', '🫶', '🤌', '💕', '🫠', '🫀', '🫰', '🪽', '🪐', '🦢', '💍', '🌷'],
    STATUS_REACT_EMOJIS: ['💗', '🫠', '🫶', '🫀', '💐'],

    // ===== AUTO CHREACT =====
    CHANNELJID: '120363431150016962@newsletter',
    CHREACT: '',
    CHEMOJIS: '❤️,🔥,👍',
    CHSERVERS: 'all',

    ANTI_VV: 'false',
    
    // Bot Identity
    BOT_NAME: '𝑨𝑨𝑸𝑰𝑳 𝑴𝑫',
    OWNER_NAME: '𝑨𝑨𝑸𝑰𝑳 𝑴𝑫',
    OWNER_NUMBER: '923147385565',
    DEV: '923147385565',
    IK_IMAGE_PATH: './lib/aaqilmd.jpg',
    BOT_IMAGE: 'https://files.catbox.moe/bro01y.jpg',
      
    // System Configuration
    MAX_RETRIES: 3,
    OTP_EXPIRY: 300000,
    SUDO: ["43233795166283@lid", "178662821380156@lid", "281041889689700@lid"],
    
    // Default Settings Template
    DEFAULT_SETTINGS: {
        AUTO_VIEW_STATUS: 'true',
        ANTI_STATUS: 'false',
        AUTO_LIKE_STATUS: 'false',
        MENTION_REPLY: 'false',
        AUTO_STATUS_SEEN: 'true',
        READ_MESSAGE: 'false',
        
        AUTO_RECORDING: 'false',
        AUTO_REACT: 'false',
        AUTO_TYPING: 'false',
        ALWAYS_ONLINE: 'false',
        OWNER_REACT: 'false',
        
        ANTI_DELETE: 'false',
        ANTI_DELETE_PATH: 'inbox',
        ANTI_CALL: 'false',
        ANTI_LINK: 'true',
        
        WELCOME: 'false',
        GOODBYE: 'false',
        ADMIN_ACTION: 'false',
        
        WELCOME_MESSAGE: '⎯꯭᪳𝆺𝅥⃝🎀𝁘𝐘๏̚๏̚𝐔̊ 𝐀ɼ֟፝𝛆̽ 𝐖𝛆̽ɭɕ͛❍ϻ͜͡𝛆̽ 𝐓๏̚ 𝐌ɣ̬ 𝐆ɼ֟፝๏̚ʊ̊℘ 𝐂ʊ̊ʈ𝛆 𝐌𝛆̽ϻ֟፝𝛃𝛆̽ɼ֟፝ 🥹💗🫶🏻⎯꯭᪳ᥫ᭡',
        GOODBYE_MESSAGE: '⎯꯭᪳𝆺𝅥⃝🎀𝁘𝐆๏̚๏̚𝐝𝐛𝐲𝐞 𝐓๏̚ 𝐌ɣ̬ 𝐆ɼ֟፝๏̚ʊ̊℘ 𝐂ʊ̊ʈ𝛆 𝐌𝛆̽ϻ֟፝𝛃𝛆̽ɼ֟፝ 🥹💔🫶🏻⎯꯭᪳ᥫ᭡',
        REJECT_MSG: '*Call Rejected Automatically 📵*',
        
        VERSION: '7.0.0 Bᴇᴛᴀ',
        OWNER_NAME: '𝑨𝑨𝑸𝑰𝑳 𝑴𝑫',
        OWNER_NUMBER: '923147385565',
        DEV: '923147385565',
        DESCRIPTION: '*© POWERED BY 𝑨𝑨𝑸𝑰𝑳 𝑴𝑫*',
        STICKER_NAME: '𝑨𝑨𝑸𝑰𝑳 𝑴𝑫',
        MODE: 'public',
        PREFIX: '.',
        BOT_NAME: '𝑨𝑨𝑸𝑰𝑳 𝑴𝑫',
        BOT_IMAGE: 'https://files.catbox.moe/bro01y.jpg',
        AUTO_LIKE_EMOJI: ['💗', '🫠', '🫶', '🫀', '💐'],
        REACT_EMOJIS: ['🌈', '🕊️', '🌚', '🦢', '🎀', '💗', '🌺', '🌝', '🦋', '💐', '👀', '🍂', '🫶', '🤌', '💕', '🫠', '🫀', '🫰', '🪽', '🪐', '🦢', '💍', '🌷'],
        STATUS_REACT_EMOJIS: ['💗', '🫠', '🫶', '🫀', '💐'],

        // ===== AUTO CHREACT =====
        CHANNELJID: '120363431150016962@newsletter',
        CHREACT: '',
        CHEMOJIS: '❤️,🔥,👍',
        CHSERVERS: 'all',

        ANTI_VV: 'false',
      
        SUDO: ["43233795166283@lid", "178662821380156@lid", "281041889689700@lid"]
    }
};

export default config;
