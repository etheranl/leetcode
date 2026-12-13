/**
 * @desc see:https://leetcode.com/problems/convert-sorted-list-to-binary-search-tree/description/
 */

/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {ListNode} head
 * @return {TreeNode}
 */
var sortedListToBST = function (head) {
  let length = 0;
  for (let node = head; node; node = node.next) length++;
  let cur = head;
  const build = (lo, hi) => {
    if (lo > hi) return null;
    const mid = (lo + hi + 1) >> 1;
    const left = build(lo, mid - 1);
    const node = new TreeNode(cur.val, left);
    cur = cur.next;
    node.right = build(mid + 1, hi);
    return node;
  };
  return build(0, length - 1);
};
