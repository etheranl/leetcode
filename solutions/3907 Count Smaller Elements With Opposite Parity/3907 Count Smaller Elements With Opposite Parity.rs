// @desc see:https://leetcode.com/problems/count-smaller-elements-with-opposite-parity/description/

impl Solution {
    pub fn count_smaller_opposite_parity(nums: Vec<i32>) -> Vec<i32> {
        fn update(bit: &mut [i32], mut x: usize, delta: i32) {
            while x < bit.len() {
                bit[x] += delta;
                x += x & x.wrapping_neg();
            }
        }

        fn query(bit: &[i32], mut x: usize) -> i32 {
            let mut s = 0;
            while x > 0 {
                s += bit[x];
                x -= x & x.wrapping_neg();
            }
            s
        }

        let n = nums.len();
        let mut sorted = nums.clone();
        sorted.sort_unstable();
        sorted.dedup();

        let m = sorted.len();
        let mut bits = [vec![0; m + 1], vec![0; m + 1]];
        let mut ans = vec![0; n];

        for i in (0..n).rev() {
            let x = sorted.binary_search(&nums[i]).unwrap() + 1;
            let parity = (nums[i] & 1) as usize;
            ans[i] = query(&bits[parity ^ 1], x - 1);
            update(&mut bits[parity], x, 1);
        }
        ans
    }
}
