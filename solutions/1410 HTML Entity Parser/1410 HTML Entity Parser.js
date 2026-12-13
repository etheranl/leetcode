/**
 * @desc see:https://leetcode.com/problems/html-entity-parser/description/
 */

/**
 * @param {string} text
 * @return {string}
 */
function entityParser(text) {
    const d = {
        '&quot;': '"',
        '&apos;': "'",
        '&amp;': '&',
        '&gt;': '>',
        '&lt;': '<',
        '&frasl;': '/'
    };
    let ans = '';
    let i = 0;
    const n = text.length;
    while(i < n){
        let found = false;
        for(let l = 1; l < 8; ++l){
            const j = i + l;
            if (j <= n) {
                const t = text.substring(i, j);
                if (d.hasOwnProperty(t)) {
                    ans += d[t];
                    i = j;
                    found = true;
                    break;
                }
            }
        }
        if (!found) {
            ans += text[i++];
        }
    }
    return ans;
}
