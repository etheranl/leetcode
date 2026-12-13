// @desc see:https://leetcode.com/problems/sort-array-by-moving-items-to-empty-space/description/

impl Solution {
    pub fn sort_array(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let f = |arr: &[usize], k: usize| -> i32 {
            let mut vis = vec![false; n];
            let mut cnt = 0i32;
            for i in 0..n {
                if i == arr[i] || vis[i] {
                    continue;
                }
                cnt += 1;
                let mut j = i;
                while !vis[j] {
                    vis[j] = true;
                    cnt += 1;
                    j = arr[j];
                }
            }
            if arr[k] != k {
                cnt -= 2;
            }
            cnt
        };

        let a: Vec<usize> = nums.iter().map(|&v| v as usize).collect();
        let b: Vec<usize> = nums.iter().map(|&v| (v as usize + n - 1) % n).collect();
        f(&a, 0).min(f(&b, n - 1))
    }
}
