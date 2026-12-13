// @desc see:https://leetcode.com/problems/minimum-cost-to-make-two-binary-strings-equal/description/

impl Solution {
    pub fn minimum_cost(s: String, t: String, flip_cost: i32, swap_cost: i32, cross_cost: i32) -> i64 {
        let mut diff = [0i64; 2];
        for (a, b) in s.bytes().zip(t.bytes()) {
            if a != b {
                diff[(a - b'0') as usize] += 1;
            }
        }
        let (fc, sc, cc) = (flip_cost as i64, swap_cost as i64, cross_cost as i64);
        let mut ans = (diff[0] + diff[1]) * fc;
        let mx = diff[0].max(diff[1]);
        let mn = diff[0].min(diff[1]);
        ans = ans.min(mn * sc + (mx - mn) * fc);
        let avg = (mx + mn) / 2;
        ans = ans.min((avg - mn) * cc + avg * sc + (mx + mn - avg * 2) * fc);
        ans
    }
}
