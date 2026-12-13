// @desc see:https://leetcode.com/problems/the-wording-game/description/

impl Solution {
    pub fn can_alice_win(a: Vec<String>, b: Vec<String>) -> bool {
        let (mut i, mut j, mut k) = (1usize, 0usize, 1usize);
        let mut w = &a[0];
        loop {
            if k & 1 == 1 {
                if j == b.len() {
                    return true;
                }
                let wb = w.as_bytes()[0];
                let bb = b[j].as_bytes()[0];
                if (bb == wb && *w < b[j]) || bb == wb + 1 {
                    w = &b[j];
                    k ^= 1;
                }
                j += 1;
            } else {
                if i == a.len() {
                    return false;
                }
                let wb = w.as_bytes()[0];
                let ab = a[i].as_bytes()[0];
                if (ab == wb && *w < a[i]) || ab == wb + 1 {
                    w = &a[i];
                    k ^= 1;
                }
                i += 1;
            }
        }
    }
}
