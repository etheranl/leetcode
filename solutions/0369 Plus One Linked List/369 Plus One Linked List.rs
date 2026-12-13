// @desc see:https://leetcode.com/problems/plus-one-linked-list/description/

impl Solution {
    pub fn plus_one(mut head: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
        let mut last_not_nine = None;
        let mut idx = 0usize;
        let mut cur = head.as_deref();
        while let Some(node) = cur {
            if node.val != 9 {
                last_not_nine = Some(idx);
            }
            idx += 1;
            cur = node.next.as_deref();
        }

        let mut zero_from = match last_not_nine {
            Some(target_idx) => {
                let mut cur_mut = head.as_deref_mut();
                for _ in 0..target_idx {
                    cur_mut = cur_mut.and_then(|n| n.next.as_deref_mut());
                }
                if let Some(target) = cur_mut {
                    target.val += 1;
                    target.next.as_deref_mut()
                } else {
                    None
                }
            }
            None => {
                let mut carry = Box::new(ListNode { val: 1, next: head });
                head = Some(carry);
                head.as_deref_mut().and_then(|n| n.next.as_deref_mut())
            }
        };

        while let Some(node) = zero_from {
            node.val = 0;
            zero_from = node.next.as_deref_mut();
        }
        head
    }
}
