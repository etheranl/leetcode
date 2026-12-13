// @desc see:https://leetcode.com/problems/total-score-of-dungeon-runs/description/

impl Solution {
    pub fn total_score(hp: i32, damage: Vec<i32>, requirement: Vec<i32>) -> i64 {
        let n = damage.len();
        let hp = hp as i64;
        let mut sum = Vec::with_capacity(n + 1);
        sum.push(0i64);
        let mut ans = (n as i64) * (n as i64 + 1) / 2;
        for i in 0..n {
            let cur = sum[i] + damage[i] as i64;
            sum.push(cur);
            let low = cur + requirement[i] as i64 - hp;
            if low > 0 {
                ans -= sum[..=i].partition_point(|&x| x < low) as i64;
            }
        }
        ans
    }
}
