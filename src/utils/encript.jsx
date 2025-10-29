import CryptoJS from "crypto-js";

function encrypt(text) {
    return CryptoJS.AES.encrypt(text, import.meta.env.VITE_SUPABASE_KEY).toString();
}

function decrypt(text){
    const bytes = CryptoJS.AES.decrypt(text, import.meta.env.VITE_SUPABASE_KEY);
    return JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
}

export { encrypt, decrypt }