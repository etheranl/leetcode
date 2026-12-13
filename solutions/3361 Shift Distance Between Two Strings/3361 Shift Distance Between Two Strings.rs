// @desc see:https://leetcode.com/problems/shift-distance-between-two-strings/description/

impl Solution {
    pub fn shift_distance(
        s: String,
        t: String,
        next_cost: Vec<i32>,
        previous_cost: Vec<i32>,
    ) -> i64 {
        const M: usize = 26;
        let mut s1 = [0i64; M * 2 + 1];
        let mut s2 = [0i64; M * 2 + 1];
        for i in 0..(M * 2) {
            s1[i + 1] = s1[i] + next_cost[i % M] as i64;
            s2[i + 1] = s2[i] + previous_cost[(i + 1) % M] as i64;
        }

        let mut ans = 0i64;
        for (sb, tb) in s.bytes().zip(t.bytes()) {
            let x = (sb - b'a') as usize;
            let y = (tb - b'a') as usize;
            let z1 = if y < x { y + M } else { y };
            let c1 = s1[z1] - s1[x];
            let z2 = if x < y { x + M } else { x };
            let c2 = s2[z2] - s2[y];
            ans += c1.min(c2);
        }
        ans
    }
}
