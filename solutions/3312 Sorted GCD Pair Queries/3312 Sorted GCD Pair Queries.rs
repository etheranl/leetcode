// @desc see:https://leetcode.com/problems/sorted-gcd-pair-queries/description/

impl Solution {
    pub fn gcd_values(nums: Vec<i32>, queries: Vec<i64>) -> Vec<i32> {
        let mx = *nums.iter().max().unwrap() as usize;
        let mut cnt = vec![0i64; mx + 1];
        let mut cnt_g = vec![0i64; mx + 1];
        for x in nums {
            cnt[x as usize] += 1;
        }
        for i in (1..=mx).rev() {
            let mut v = 0i64;
            let mut j = i;
            while j <= mx {
                v += cnt[j];
                cnt_g[i] -= cnt_g[j];
                j += i;
            }
            cnt_g[i] += v * (v - 1) / 2;
        }
        for i in 2..=mx {
            cnt_g[i] += cnt_g[i - 1];
        }
        queries
            .into_iter()
            .map(|q| cnt_g.partition_point(|&v| v <= q) as i32)
            .collect()
    }
}
