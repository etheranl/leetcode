// @desc see:https://leetcode.com/problems/delete-n-nodes-after-m-nodes-of-a-linked-list/description/

impl Solution {
    pub fn delete_nodes(mut head: Option<Box<ListNode>>, m: i32, n: i32) -> Option<Box<ListNode>> {
        let mut cur = &mut head;
        while cur.is_some() {
            for _ in 0..m - 1 {
                if let Some(node) = cur {
                    cur = &mut node.next;
                } else {
                    break;
                }
            }
            let Some(node) = cur else { break; };
            let mut tail = node.next.take();
            for _ in 0..n {
                if let Some(t) = tail {
                    tail = t.next;
                } else {
                    break;
                }
            }
            node.next = tail;
            cur = &mut node.next;
        }
        head
    }
}
