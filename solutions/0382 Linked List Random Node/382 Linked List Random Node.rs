// @desc see:https://leetcode.com/problems/linked-list-random-node/description/

// Definition for singly-linked list.
// #[derive(PartialEq, Eq, Clone, Debug)]
// pub struct ListNode {
//   pub val: i32,
//   pub next: Option<Box<ListNode>>
// }

struct Solution {
    head: Option<Box<ListNode>>,
    seed: u64,
}

impl Solution {
    fn new(head: Option<Box<ListNode>>) -> Self {
        Self {
            head,
            seed: 0x9e3779b97f4a7c15,
        }
    }

    fn get_random(&mut self) -> i32 {
        let mut ans = 0;
        let mut count = 0u64;
        let mut x = self.seed;
        let mut cur = self.head.as_deref();
        while let Some(node) = cur {
            count += 1;
            x ^= x << 13;
            x ^= x >> 7;
            x ^= x << 17;
            if x % count == 0 {
                ans = node.val;
            }
            cur = node.next.as_deref();
        }
        self.seed = x;
        ans
    }
}
