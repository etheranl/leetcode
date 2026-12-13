// @desc see:https://leetcode.com/problems/number-of-ways-to-paint-sheets/description/

impl Solution {
    pub fn number_of_ways(n: i32, limit: Vec<i32>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let n64 = n as i64;
        let m = limit.len();
        let mut arr: Vec<i64> = limit.into_iter().map(|x| (x as i64).min(n64 - 1)).collect();
        arr.sort_unstable();

        let mut suffix = vec![0i64; m + 1];
        for i in (0..m).rev() {
            suffix[i] = suffix[i + 1] + arr[i];
        }

        let mut result = 0i64;
        let mut j = 0;
        for i in (0..m).rev() {
            while j < m && arr[i] + arr[j] < n64 {
                j += 1;
            }
            let mut cnt = (arr[i] - n64 + 1) * (m - j) as i64 + suffix[j];
            if i >= j {
                cnt -= 2 * arr[i] - n64 + 1;
            }
            result = (result + cnt).rem_euclid(MOD);
        }
        result as i32
    }
}
