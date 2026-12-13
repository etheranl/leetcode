// @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-parity-alternating/description/

impl Solution {
    pub fn make_parity_alternating(nums: Vec<i32>) -> Vec<i32> {
        if nums.len() == 1 {
            return vec![0, 0];
        }
        let mn = *nums.iter().min().unwrap();
        let mx = *nums.iter().max().unwrap();

        let solve = |k: i64| -> Vec<i32> {
            let mut cnt = 0;
            let mut a = i32::MAX;
            let mut b = i32::MIN;
            for (i, &orig) in nums.iter().enumerate() {
                let mut x = orig;
                if ((orig as i64 - i as i64) & 1) != k {
                    cnt += 1;
                    if x == mn {
                        x += 1;
                    } else if x == mx {
                        x -= 1;
                    }
                }
                a = a.min(x);
                b = b.max(x);
            }
            vec![cnt, (b - a).max(1)]
        };

        let r0 = solve(0);
        let r1 = solve(1);
        if (r0[0], r0[1]) <= (r1[0], r1[1]) {
            r0
        } else {
            r1
        }
    }
}
