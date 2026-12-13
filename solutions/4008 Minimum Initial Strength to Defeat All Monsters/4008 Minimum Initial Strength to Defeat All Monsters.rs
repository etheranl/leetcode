// @desc see:https://leetcode.com/problems/minimum-initial-strength-to-defeat-all-monsters/description/

impl Solution {
    pub fn min_initial_strength(monsters: Vec<i32>, boosts: Vec<Vec<i32>>) -> i64 {
        let n = monsters.len();
        let mut d = vec![0i64; n + 1];
        for b in &boosts {
            d[b[0] as usize] += b[2] as i64;
            d[b[1] as usize + 1] -= b[2] as i64;
        }

        let check = |mut v: i64| -> bool {
            let mut bonus = 0i64;
            for (i, &a) in monsters.iter().enumerate() {
                bonus += d[i];
                if v + bonus < a as i64 {
                    return false;
                }
                v = (v - a as i64).max(0);
            }
            true
        };

        let (mut left, mut right) = (0i64, 1_000_000_000_000_000i64);
        while left < right {
            let mid = left + (right - left) / 2;
            if check(mid) {
                right = mid;
            } else {
                left = mid + 1;
            }
        }
        left
    }
}
