/**
 * @desc see:https://leetcode.com/problems/maximum-strong-pair-xor-ii/description/
 */

class Trie {
    children;
    cnt;
    constructor(){
        this.children = [
            null,
            null
        ];
        this.cnt = 0;
    }
    insert(x) {
        let node = this;
        for(let i = 20; i >= 0; i--){
            const v = x >> i & 1;
            if (node.children[v] === null) {
                node.children[v] = new Trie();
            }
            node = node.children[v];
            node.cnt++;
        }
    }
    search(x) {
        let node = this;
        let ans = 0;
        for(let i = 20; i >= 0; i--){
            const v = x >> i & 1;
            if (node.children[v ^ 1] !== null && node.children[v ^ 1].cnt > 0) {
                ans |= 1 << i;
                node = node.children[v ^ 1];
            } else {
                node = node.children[v];
            }
        }
        return ans;
    }
    remove(x) {
        let node = this;
        for(let i = 20; i >= 0; i--){
            const v = x >> i & 1;
            node = node.children[v];
            node.cnt--;
        }
    }
}
/**
 * @param {number[]} nums
 * @return {number}
 */
function maximumStrongPairXor(nums) {
    nums.sort((a, b)=>a - b);
    const tree = new Trie();
    let ans = 0;
    let i = 0;
    for (const y of nums){
        tree.insert(y);
        while(y > nums[i] * 2){
            tree.remove(nums[i++]);
        }
        ans = Math.max(ans, tree.search(y));
    }
    return ans;
}
