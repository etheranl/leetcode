/**
 * @desc see:https://leetcode.com/problems/throne-inheritance/description/
 */

/**
 * @param {string} kingName
 */
class ThroneInheritance {
    king;
    dead = new Set();
    g = new Map();
    constructor(kingName){
        this.king = kingName;
    }
    birth(parentName, childName) {
        this.g.set(parentName, this.g.get(parentName) || []);
        this.g.get(parentName).push(childName);
    }
    death(name) {
        this.dead.add(name);
    }
    getInheritanceOrder() {
        const ans = [];
        const dfs = (x)=>{
            if (!this.dead.has(x)) {
                ans.push(x);
            }
            for (const y of this.g.get(x) || []){
                dfs(y);
            }
        };
        dfs(this.king);
        return ans;
    }
}
