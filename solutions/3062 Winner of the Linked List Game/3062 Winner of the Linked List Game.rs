// @desc see:https://leetcode.com/problems/winner-of-the-linked-list-game/description/

impl Solution {
    pub fn game_result(head: Option<Box<ListNode>>) -> String {
        let mut odd = 0;
        let mut even = 0;
        let mut cur = head.as_deref();
        while let Some(a) = cur {
            let b = a.next.as_deref().unwrap();
            if a.val < b.val {
                odd += 1;
            } else if a.val > b.val {
                even += 1;
            }
            cur = b.next.as_deref();
        }
        if odd > even {
            "Odd".to_string()
        } else if odd < even {
            "Even".to_string()
        } else {
            "Tie".to_string()
        }
    }
}
