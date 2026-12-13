// @desc see:https://leetcode.com/problems/minimum-deletions-to-make-alternating-substring/description/

impl Solution {
    pub fn min_deletions(s: String, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let bytes = s.as_bytes();
        let n = bytes.len();
        let mut nums = vec![0i32; n];
        let mut bit = vec![0i32; n + 1];

        let update = |bit: &mut [i32], mut x: usize, delta: i32| {
            while x < bit.len() {
                bit[x] += delta;
                x += x & x.wrapping_neg();
            }
        };
        let query = |bit: &[i32], mut x: usize| -> i32 {
            let mut res = 0;
            while x > 0 {
                res += bit[x];
                x -= x & x.wrapping_neg();
            }
            res
        };

        for i in 1..n {
            if bytes[i] == bytes[i - 1] {
                nums[i] = 1;
                update(&mut bit, i + 1, 1);
            }
        }

        let mut ans = Vec::new();
        for q in queries {
            if q[0] == 1 {
                let j = q[1] as usize;
                let nv = nums[j] ^ 1;
                update(&mut bit, j + 1, nv - nums[j]);
                nums[j] = nv;
                if j + 1 < n {
                    let nv2 = nums[j + 1] ^ 1;
                    update(&mut bit, j + 2, nv2 - nums[j + 1]);
                    nums[j + 1] = nv2;
                }
            } else {
                let (l, r) = (q[1] as usize, q[2] as usize);
                ans.push(query(&bit, r + 1) - query(&bit, l + 1));
            }
        }
        ans
    }
}
