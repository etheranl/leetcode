// @desc see:https://leetcode.com/problems/number-of-self-divisible-permutations/description/

impl Solution {
    pub fn self_divisible_permutation_count(n: i32) -> i32 {
        fn gcd(mut a: usize, mut b: usize) -> usize {
            while b != 0 {
                let t = a % b;
                a = b;
                b = t;
            }
            a
        }

        let n = n as usize;
        let mut f = vec![0i32; 1usize << n];
        f[(1usize << n) - 1] = 1;
        for mask in (0usize..((1usize << n) - 1)).rev() {
            let i = mask.count_ones() as usize + 1;
            let mut sum = 0;
            for j in 0..n {
                if (mask >> j) & 1 == 0 && gcd(i, j + 1) == 1 {
                    sum += f[mask | (1 << j)];
                }
            }
            f[mask] = sum;
        }
        f[0]
    }
}
