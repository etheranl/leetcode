// @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-modulo-alternating-i/description/

impl Solution {
    pub fn min_operations(nums: Vec<i32>, k: i32) -> i32 {
        let rems: Vec<i32> = nums.into_iter().map(|v| v.rem_euclid(k)).collect();
        let mut ans = i32::MAX;
        for x in 0..k {
            for y in 0..k {
                if x == y {
                    continue;
                }
                let mut cnt = 0;
                for (i, &v) in rems.iter().enumerate() {
                    let target = if i & 1 == 1 { y } else { x };
                    let diff = (target - v).abs();
                    cnt += diff.min(k - diff);
                }
                ans = ans.min(cnt);
            }
        }
        ans
    }
}
