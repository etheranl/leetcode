/**
 * @desc see:https://leetcode.com/problems/distribute-elements-into-two-arrays-ii/description/
 */

class BinaryIndexedTree {
    n;
    c;
    constructor(n){
        this.n = n;
        this.c = Array(n + 1).fill(0);
    }
    update(x, delta) {
        for(; x <= this.n; x += x & -x){
            this.c[x] += delta;
        }
    }
    query(x) {
        let s = 0;
        for(; x > 0; x -= x & -x){
            s += this.c[x];
        }
        return s;
    }
}
/**
 * @param {number[]} nums
 * @return {number[]}
 */
function resultArray(nums) {
    const st = nums.slice().sort((a, b)=>a - b);
    const n = st.length;
    const search = (x)=>{
        let [l, r] = [
            0,
            n
        ];
        while(l < r){
            const mid = l + r >> 1;
            if (st[mid] >= x) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        return l;
    };
    const tree1 = new BinaryIndexedTree(n + 1);
    const tree2 = new BinaryIndexedTree(n + 1);
    tree1.update(search(nums[0]) + 1, 1);
    tree2.update(search(nums[1]) + 1, 1);
    const arr1 = [
        nums[0]
    ];
    const arr2 = [
        nums[1]
    ];
    for (const x of nums.slice(2)){
        const i = search(x) + 1;
        const a = arr1.length - tree1.query(i);
        const b = arr2.length - tree2.query(i);
        if (a > b) {
            arr1.push(x);
            tree1.update(i, 1);
        } else if (a < b) {
            arr2.push(x);
            tree2.update(i, 1);
        } else if (arr1.length <= arr2.length) {
            arr1.push(x);
            tree1.update(i, 1);
        } else {
            arr2.push(x);
            tree2.update(i, 1);
        }
    }
    return arr1.concat(arr2);
}
