/**
 * @desc see:https://leetcode.com/problems/delete-n-nodes-after-m-nodes-of-a-linked-list/description/
 */

function deleteNodes(head, m, n) {
    let pre = head;
    while(pre){
        for(let i = 0; i < m - 1 && pre; ++i){
            pre = pre.next;
        }
        if (!pre) {
            break;
        }
        let cur = pre;
        for(let i = 0; i < n && cur; ++i){
            cur = cur.next;
        }
        pre.next = cur?.next || null;
        pre = pre.next;
    }
    return head;
}
