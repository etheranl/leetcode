/**
 * @desc see:https://leetcode.com/problems/convert-doubly-linked-list-to-array-ii/description/
 */

function toArray(node) {
    while(node && node.prev){
        node = node.prev;
    }
    const ans = [];
    for(; node; node = node.next){
        ans.push(node.val);
    }
    return ans;
}
