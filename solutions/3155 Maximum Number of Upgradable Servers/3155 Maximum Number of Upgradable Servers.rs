// @desc see:https://leetcode.com/problems/maximum-number-of-upgradable-servers/description/

impl Solution {
    pub fn max_upgrades(
        count: Vec<i32>,
        upgrade: Vec<i32>,
        sell: Vec<i32>,
        money: Vec<i32>,
    ) -> Vec<i32> {
        count
            .into_iter()
            .enumerate()
            .map(|(i, cnt)| {
                let c = cnt as i64;
                let s = sell[i] as i64;
                let u = upgrade[i] as i64;
                let m = money[i] as i64;
                c.min((c * s + m) / (u + s)) as i32
            })
            .collect()
    }
}
