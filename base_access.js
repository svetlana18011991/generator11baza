(function(){'use strict';
var PASSWORD_HASH = 3984224005;
    var SESSION_STORAGE_KEY = 'generator_access_ok_ege_base_v1';
    var REMEMBER_STORAGE_KEY = 'generator_access_remember_ege_base_v1';
    var REMEMBER_DAYS = 30;

    function normalize(value){
        return String(value || '').replace(/\s+/g, '').toLocaleLowerCase('ru-RU');
    }

    function hashPassword(value){
        var hash = 0x811c9dc5;
        value = normalize(value);
        for (var i = 0; i < value.length; i++){
            hash ^= value.charCodeAt(i);
            hash = Math.imul(hash, 0x01000193);
        }
        return hash >>> 0;
    }

    function hasRememberedAccess(){
        try {
            var raw = localStorage.getItem(REMEMBER_STORAGE_KEY);
            if (!raw) return false;
            var data = JSON.parse(raw);
            if (!data || data.hash !== PASSWORD_HASH || !data.expires || Date.now() > data.expires) {
                localStorage.removeItem(REMEMBER_STORAGE_KEY);
                return false;
            }
            return true;
        } catch(e) {
            return false;
        }
    }

    function saveRememberedAccess(){
        try {
            var expires = Date.now() + REMEMBER_DAYS * 24 * 60 * 60 * 1000;
            localStorage.setItem(REMEMBER_STORAGE_KEY, JSON.stringify({ hash: PASSWORD_HASH, expires: expires }));
        } catch(e) {}
    }

    
function hasAccess(){try{if(sessionStorage.getItem(SESSION_STORAGE_KEY)===String(PASSWORD_HASH))return true;}catch(e){}return hasRememberedAccess();}
window.baseAccess={hasAccess,enter(value,remember){if(hashPassword(value)!==PASSWORD_HASH)return false;if(remember)saveRememberedAccess();try{sessionStorage.setItem(SESSION_STORAGE_KEY,String(PASSWORD_HASH));}catch(e){}return hasAccess();}};
})();