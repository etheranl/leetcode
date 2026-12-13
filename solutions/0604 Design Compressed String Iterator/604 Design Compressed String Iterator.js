/**
 * @desc see:https://leetcode.com/problems/design-compressed-string-iterator/description/
 */

class StringIterator {
    d = [];
    p = 0;
    constructor(compressedString){
        const n = compressedString.length;
        let i = 0;
        while(i < n){
            const c = compressedString[i];
            let x = 0;
            i++;
            while(i < n && !isNaN(Number(compressedString[i]))){
                x = x * 10 + Number(compressedString[i]);
                i++;
            }
            this.d.push([
                c,
                x
            ]);
        }
    }
    next() {
        if (!this.hasNext()) {
            return ' ';
        }
        const ans = this.d[this.p][0];
        this.d[this.p][1]--;
        if (this.d[this.p][1] === 0) {
            this.p++;
        }
        return ans;
    }
    hasNext() {
        return this.p < this.d.length && this.d[this.p][1] > 0;
    }
}
