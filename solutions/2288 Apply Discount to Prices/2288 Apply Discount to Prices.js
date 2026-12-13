/**
 * @desc see:https://leetcode.com/problems/apply-discount-to-prices/description/
 */

/**
 * @param {string} sentence
 * @param {number} discount
 * @return {string}
 */
function discountPrices(sentence, discount) {
    const sell = (100 - discount) / 100;
    const reg = new RegExp(/^(\$)(([1-9]\d*\.?\d*)|(0\.\d*))$/g);
    const words = sentence.split(' ').map((d)=>{
        if (!reg.test(d)) return d;
        return d.replace(reg, (s, $1, $2)=>{
            return `$${(sell * $2).toFixed(2)}`;
        });
    });
    return words.join(' ');
}
