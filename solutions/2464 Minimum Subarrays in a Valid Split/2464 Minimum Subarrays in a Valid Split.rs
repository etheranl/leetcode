// @desc see:https://leetcode.com/problems/minimum-subarrays-in-a-valid-split/description/

impl Solution {
    pub fn valid_subarray_split(nums: Vec<i32>) -> i32 {
        const INF: i32 = 0x3f3f_3f3f;
        let n = nums.len();
        let mut f = vec![-1i32; n];

        fn gcd(mut a: i32, mut b: i32) -> i32 {
            while b != 0 {
                let t = a % b;
                a = b;
                b = t;
            }
            a
        }

        fn dfs(i: usize, nums: &[i32], f: &mut [i32]) -> i32 {
            let n = nums.len();
            if i >= n {
                return 0;
            }
            if f[i] != -1 {
                return f[i];
            }
            let mut ans = INF;
            for j in i..n {
                if gcd(nums[i], nums[j]) > 1 {
                    ans = ans.min(1 + dfs(j + 1, nums, f));
                }
            }
            f[i] = ans;
            ans
        }

        let ans = dfs(0, &nums, &mut f);
        if ans < INF { ans } else { -1 }
    }
}
