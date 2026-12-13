// @desc see:https://leetcode.com/problems/minimum-amount-of-damage-dealt-to-bob/description/

impl Solution {
    pub fn min_damage(power: i32, damage: Vec<i32>, health: Vec<i32>) -> i64 {
        let power = power as i64;
        let mut enemies: Vec<(i64, i64)> = health
            .into_iter()
            .zip(damage)
            .map(|(h, d)| (((h as i64) - 1) / power + 1, d as i64))
            .collect();
        enemies.sort_unstable_by(|p, q| (p.0 * q.1).cmp(&(q.0 * p.1)));

        let mut total_turns = 0i64;
        let mut ans = 0i64;
        for (k, d) in enemies {
            total_turns += k;
            ans += total_turns * d;
        }
        ans
    }
}
