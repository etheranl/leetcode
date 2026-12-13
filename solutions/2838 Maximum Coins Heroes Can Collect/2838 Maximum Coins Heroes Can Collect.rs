// @desc see:https://leetcode.com/problems/maximum-coins-heroes-can-collect/description/

impl Solution {
    pub fn maximum_coins(heroes: Vec<i32>, monsters: Vec<i32>, coins: Vec<i32>) -> Vec<i64> {
        let m = monsters.len();
        let mut idx: Vec<usize> = (0..m).collect();
        idx.sort_unstable_by_key(|&i| monsters[i]);
        let mut s = vec![0i64; m + 1];
        for (i, &j) in idx.iter().enumerate() {
            s[i + 1] = s[i] + coins[j] as i64;
        }
        heroes
            .into_iter()
            .map(|h| {
                let i = idx.partition_point(|&j| monsters[j] <= h);
                s[i]
            })
            .collect()
    }
}
