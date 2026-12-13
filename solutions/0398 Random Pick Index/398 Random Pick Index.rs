// @desc see:https://leetcode.com/problems/random-pick-index/description/

struct Solution {
    nums: Vec<i32>,
    seed: u64,
}

impl Solution {
    fn new(nums: Vec<i32>) -> Self {
        Self {
            nums,
            seed: 0x9e3779b97f4a7c15,
        }
    }

    fn pick(&mut self, target: i32) -> i32 {
        let mut ans = -1;
        let mut count = 0u64;
        let mut x = self.seed;
        for (i, &v) in self.nums.iter().enumerate() {
            if v == target {
                count += 1;
                x ^= x << 13;
                x ^= x >> 7;
                x ^= x << 17;
                if x % count == 0 {
                    ans = i as i32;
                }
            }
        }
        self.seed = x;
        ans
    }
}
