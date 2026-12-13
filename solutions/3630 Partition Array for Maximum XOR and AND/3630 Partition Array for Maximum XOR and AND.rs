// @desc see:https://leetcode.com/problems/partition-array-for-maximum-xor-and-and/description/

impl Solution {
    pub fn maximize_xor_and_xor(nums: Vec<i32>) -> i64 {
        let n = nums.len();
        #[derive(Clone, Copy, Default)]
        struct Sub {
            and: i32,
            xor: i32,
            or: i32,
        }

        let mut sub_sum = vec![Sub::default(); 1 << n];
        sub_sum[0].and = -1;
        for (i, &x) in nums.iter().enumerate() {
            let high_bit = 1usize << i;
            for mask in 0..high_bit {
                let p = sub_sum[mask];
                sub_sum[high_bit | mask] = Sub {
                    and: p.and & x,
                    xor: p.xor ^ x,
                    or: p.or | x,
                };
            }
        }
        sub_sum[0].and = 0;

        let mx = *nums.iter().max().unwrap_or(&0) as u32;
        let sz = (32 - mx.leading_zeros()) as usize;
        let mut b = vec![0i32; sz];

        let insert = |b: &mut [i32], mut x: i32| {
            while x > 0 {
                let i = (31 - x.leading_zeros()) as usize;
                if b[i] == 0 {
                    b[i] = x;
                    return;
                }
                x ^= b[i];
            }
        };

        let max_xor = |b: &[i32]| -> i64 {
            let mut res = 0i32;
            for &v in b.iter().rev() {
                res = res.max(res ^ v);
            }
            res as i64
        };

        let mut ans = 0i64;
        let u = (1usize << n) - 1;
        for i in 0..=u {
            let j = u ^ i;
            let bound = sub_sum[i].and as i64
                + (sub_sum[j].or as i64) * 2
                - sub_sum[j].xor as i64;
            if bound > ans {
                b.fill(0);
                let xor = sub_sum[j].xor;
                let mut sub = j;
                while sub > 0 {
                    let idx = sub.trailing_zeros() as usize;
                    insert(&mut b, nums[idx] & !xor);
                    sub &= sub - 1;
                }
                let val = sub_sum[i].and as i64 + xor as i64 + max_xor(&b) * 2;
                ans = ans.max(val);
            }
        }
        ans
    }
}
