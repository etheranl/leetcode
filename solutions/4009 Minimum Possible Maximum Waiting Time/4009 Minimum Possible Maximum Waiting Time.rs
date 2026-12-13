// @desc see:https://leetcode.com/problems/minimum-possible-maximum-waiting-time/description/

use std::collections::HashMap;

impl Solution {
    fn dfs(
        i: usize,
        wait1: i32,
        fuel0: i32,
        fuel1: i32,
        demand: &[i32],
        memo: &mut HashMap<(usize, i32, i32, i32), (i32, i32)>,
    ) -> (i32, i32) {
        if i == demand.len() {
            return (0, 0);
        }

        let key = (i, wait1, fuel0, fuel1);
        if let Some(&res) = memo.get(&key) {
            return res;
        }

        let (mut max_num, mut best_wait_time) = (0, 0);
        let wait0 = if i > 0 { demand[i - 1] } else { 0 };
        let d = demand[i];

        if d <= fuel0 {
            let (p_num, p_wait) = Self::dfs(i + 1, (wait1 - wait0).max(0), fuel0 - d, fuel1, demand, memo);
            max_num = p_num + 1;
            best_wait_time = p_wait.max(wait0);
        }

        if d <= fuel1 {
            let (p_num, p_wait) = Self::dfs(i + 1, (wait0 - wait1).max(0), fuel1 - d, fuel0, demand, memo);
            let num = p_num + 1;
            let time = p_wait.max(wait1);
            if num > max_num || (num == max_num && time < best_wait_time) {
                max_num = num;
                best_wait_time = time;
            }
        }

        let res = (max_num, best_wait_time);
        memo.insert(key, res);
        res
    }

    pub fn min_max_waiting_time(demand: Vec<i32>, fuel: Vec<i32>) -> i32 {
        let mut memo = HashMap::new();
        let (max_num, best_wait_time) = Self::dfs(0, 0, fuel[0], fuel[1], &demand, &mut memo);
        if max_num == 0 {
            -1
        } else {
            best_wait_time
        }
    }
}
