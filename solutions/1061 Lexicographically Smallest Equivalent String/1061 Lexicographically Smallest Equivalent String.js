/**
 * @desc see:https://leetcode.com/problems/lexicographically-smallest-equivalent-string/description/
 */

/**
 * @param {string} s1
 * @param {string} s2
 * @param {string} baseStr
 * @return {string}
 */
function smallestEquivalentString(s1, s2, baseStr) {
    const p = Array.from({
        length: 26
    }, (_, i)=>i);
    const find = (x)=>{
        if (p[x] !== x) {
            p[x] = find(p[x]);
        }
        return p[x];
    };
    for(let i = 0; i < s1.length; i++){
        const x = s1.charCodeAt(i) - 'a'.charCodeAt(0);
        const y = s2.charCodeAt(i) - 'a'.charCodeAt(0);
        const px = find(x);
        const py = find(y);
        if (px < py) {
            p[py] = px;
        } else {
            p[px] = py;
        }
    }
    const s = [];
    for(let i = 0; i < baseStr.length; i++){
        const c = baseStr.charCodeAt(i) - 'a'.charCodeAt(0);
        s.push(String.fromCharCode('a'.charCodeAt(0) + find(c)));
    }
    return s.join('');
}
