// @desc see:https://leetcode.com/problems/split-a-circular-linked-list/description/

impl Solution {
    pub fn split_circular_linked_list(
        mut list: Option<Box<ListNode>>,
    ) -> Vec<Option<Box<ListNode>>> {
        let Some(head_ref) = list.as_deref() else {
            return vec![None, None];
        };
        let head_ptr = std::ptr::from_ref(head_ref);
        let mut n = 1usize;
        let mut cur = head_ref;
        while let Some(next) = cur.next.as_deref() {
            if std::ptr::eq(std::ptr::from_ref(next), head_ptr) {
                break;
            }
            n += 1;
            cur = next;
        }

        let steps = n.div_ceil(2) - 1;
        let mut tail = list.as_deref_mut().unwrap();
        for _ in 0..steps {
            tail = tail.next.as_deref_mut().unwrap();
        }
        let second = tail.next.take();
        vec![list, second]
    }
}
