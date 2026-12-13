// @desc see:https://leetcode.com/problems/mark-elements-on-array-by-performing-queries/description/

impl Solution {
    pub fn unmarked_sum_array(nums: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i64> {
        let n = nums.len();
        let mut s: i64 = nums.iter().map(|&x| x as i64).sum();
        let mut mark = vec![false; n];
        let mut arr: Vec<(i32, usize)> = nums.iter().enumerate().map(|(i, &x)| (x, i)).collect();
        arr.sort_unstable();
        let mut ans = Vec::with_capacity(queries.len());
        let mut j = 0usize;
        for q in queries {
            let index = q[0] as usize;
            let mut k = q[1];
            if !mark[index] {
                mark[index] = true;
                s -= nums[index] as i64;
            }
            while k > 0 && j < n {
                let (val, idx) = arr[j];
                j += 1;
                if !mark[idx] {
                    mark[idx] = true;
                    s -= val as i64;
                    k -= 1;
                }
            }
            ans.push(s);
        }
        ans
    }
}
