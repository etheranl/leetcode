/**
 * @desc see:https://leetcode.com/problems/operations-on-tree/description/
 */

/**
 * @param {number[]} parent
 */
class LockingTree {
    locked;
    parent;
    children;
    constructor(parent){
        const n = parent.length;
        this.locked = Array(n).fill(-1);
        this.parent = parent;
        this.children = Array(n).fill(0).map(()=>[]);
        for(let i = 1; i < n; i++){
            this.children[parent[i]].push(i);
        }
    }
    lock(num, user) {
        if (this.locked[num] === -1) {
            this.locked[num] = user;
            return true;
        }
        return false;
    }
    unlock(num, user) {
        if (this.locked[num] === user) {
            this.locked[num] = -1;
            return true;
        }
        return false;
    }
    upgrade(num, user) {
        let x = num;
        for(; x !== -1; x = this.parent[x]){
            if (this.locked[x] !== -1) {
                return false;
            }
        }
        let find = false;
        const dfs = (x)=>{
            for (const y of this.children[x]){
                if (this.locked[y] !== -1) {
                    this.locked[y] = -1;
                    find = true;
                }
                dfs(y);
            }
        };
        dfs(num);
        if (!find) {
            return false;
        }
        this.locked[num] = user;
        return true;
    }
}
