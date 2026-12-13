// @desc see:https://leetcode.com/problems/maximum-points-after-enemy-battles/description/

impl Solution {
    pub fn maximum_points(mut enemy_energies: Vec<i32>, current_energy: i32) -> i64 {
        enemy_energies.sort_unstable();
        let min_e = enemy_energies[0] as i64;
        let mut cur = current_energy as i64;
        if cur < min_e {
            return 0;
        }
        let mut ans = 0i64;
        for &e in enemy_energies.iter().rev() {
            ans += cur / min_e;
            cur = cur % min_e + e as i64;
        }
        ans
    }
}
