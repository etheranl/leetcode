/**
 * @desc see:https://leetcode.com/problems/spiral-matrix-iv/description/
 */

/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {number} m
 * @param {number} n
 * @param {ListNode} head
 * @return {number[][]}
 */
function spiralMatrix(m, n, head) {
    const ans = Array.from({
        length: m
    }, ()=>Array(n).fill(-1));
    const dirs = [
        0,
        1,
        0,
        -1,
        0
    ];
    let [i, j, k] = [
        0,
        0,
        0
    ];
    while(1){
        ans[i][j] = head.val;
        head = head.next;
        if (!head) {
            break;
        }
        while(1){
            const [x, y] = [
                i + dirs[k],
                j + dirs[k + 1]
            ];
            if (x >= 0 && x < m && y >= 0 && y < n && ans[x][y] === -1) {
                i = x;
                j = y;
                break;
            }
            k = (k + 1) % 4;
        }
    }
    return ans;
}
