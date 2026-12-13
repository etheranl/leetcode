// @desc see:https://leetcode.com/problems/maximum-valid-split-positions-ii/description/

impl Solution {
    fn gcd(mut a: i32, mut b: i32) -> i32 {
        while b != 0 {
            let t = a % b;
            a = b;
            b = t;
        }
        a
    }

    fn mark(nums: &[i32]) -> Vec<bool> {
        let n = nums.len();
        let mut pos = vec![false; n];
        pos[0] = true;
        let mut g = nums[0];
        for i in 1..n {
            let ng = Self::gcd(g, nums[i]);
            pos[i] = ng != g;
            g = ng;
        }
        pos
    }

    fn calc(arr: &[i32]) -> i32 {
        let n = arr.len();
        if n < 2 {
            return 0;
        }
        let mut pre = vec![0; n];
        let mut suf = vec![0; n];
        pre[0] = arr[0];
        for i in 1..n {
            pre[i] = Self::gcd(pre[i - 1], arr[i]);
        }
        suf[n - 1] = arr[n - 1];
        for i in (0..n - 1).rev() {
            suf[i] = Self::gcd(suf[i + 1], arr[i]);
        }
        let mut ans = 0;
        for i in 0..n - 1 {
            if pre[i] == suf[i + 1] {
                ans += 1;
            }
        }
        ans
    }

    pub fn max_valid_splits(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let pos1 = Self::mark(&nums);
        let rev: Vec<i32> = nums.iter().copied().rev().collect();
        let pos2 = Self::mark(&rev);

        let mut ans = Self::calc(&nums);
        let mut arr = Vec::with_capacity(n - 1);
        for i in 0..n {
            if pos1[i] || pos2[n - 1 - i] {
                arr.clear();
                for (j, &x) in nums.iter().enumerate() {
                    if i != j {
                        arr.push(x);
                    }
                }
                ans = ans.max(Self::calc(&arr));
            }
        }
        ans
    }
}
