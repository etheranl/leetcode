// @desc see:https://leetcode.com/problems/kth-smallest-amount-with-single-denomination-combination/description/

impl Solution {
    pub fn find_kth_smallest(coins: Vec<i32>, k: i32) -> i64 {
        fn gcd(mut a: i64, mut b: i64) -> i64 {
            while b != 0 {
                let t = a % b;
                a = b;
                b = t;
            }
            a
        }

        fn lcm(a: i64, b: i64) -> i64 {
            a / gcd(a, b) * b
        }

        let n = coins.len();
        let k = k as i64;
        let mut l = 1i64;
        let mut r = 100_000_000_000i64;

        while l < r {
            let mid = l + (r - l) / 2;
            let mut cnt = 0i64;
            for mask in 1usize..(1 << n) {
                let mut v = 1i64;
                for (j, &x) in coins.iter().enumerate() {
                    if (mask >> j) & 1 == 1 {
                        v = lcm(v, x as i64);
                        if v > mid {
                            break;
                        }
                    }
                }
                if mask.count_ones() % 2 == 1 {
                    cnt += mid / v;
                } else {
                    cnt -= mid / v;
                }
            }
            if cnt >= k {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        l
    }
}
