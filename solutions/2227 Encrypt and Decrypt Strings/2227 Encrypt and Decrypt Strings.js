/**
 * @desc see:https://leetcode.com/problems/encrypt-and-decrypt-strings/description/
 */

/**
 * @param {character[]} keys
 * @param {string[]} values
 * @param {string[]} dictionary
 */
class Encrypter {
    mp = new Map();
    cnt = new Map();
    constructor(keys, values, dictionary){
        for(let i = 0; i < keys.length; i++){
            this.mp.set(keys[i], values[i]);
        }
        for (const w of dictionary){
            const encrypted = this.encrypt(w);
            if (encrypted !== '') {
                this.cnt.set(encrypted, (this.cnt.get(encrypted) || 0) + 1);
            }
        }
    }
    encrypt(word) {
        let res = '';
        for (const c of word){
            if (!this.mp.has(c)) {
                return '';
            }
            res += this.mp.get(c);
        }
        return res;
    }
    decrypt(word) {
        return this.cnt.get(word) || 0;
    }
}
