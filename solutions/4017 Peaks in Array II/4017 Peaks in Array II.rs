// @desc see:https://leetcode.com/problems/peaks-in-array-ii/description/

impl Solution {
    pub fn count_of_peaks(mut nums: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i64> {
        let n = nums.len();
        let mut bit1 = vec![0i32; n + 1];
        let mut bit2 = vec![0i64; n + 1];
        let max_pow = 1usize << (usize::BITS - 1 - n.leading_zeros());

        let add1 = |bit1: &mut [i32], i: usize, val: i32| {
            let mut x = i + 1;
            while x <= n {
                bit1[x] += val;
                x += x & x.wrapping_neg();
            }
        };
        let query1 = |bit1: &[i32], i: isize| -> i32 {
            let mut total = 0;
            let mut x = i + 1;
            while x > 0 {
                total += bit1[x as usize];
                x -= x & (-x);
            }
            total
        };
        let kth1 = |bit1: &[i32], k: i32| -> isize {
            if k <= 0 {
                return -1;
            }
            let mut total = 0;
            let mut pos = 0usize;
            let mut step = max_pow;
            while step > 0 {
                if pos + step <= n && total + bit1[pos + step] < k {
                    total += bit1[pos + step];
                    pos += step;
                }
                step >>= 1;
            }
            pos as isize
        };
        let add2 = |bit2: &mut [i64], i: usize, val: i64| {
            let mut x = i + 1;
            while x <= n {
                bit2[x] += val;
                x += x & x.wrapping_neg();
            }
        };
        let query2 = |bit2: &[i64], i: isize| -> i64 {
            let mut total = 0i64;
            let mut x = i + 1;
            while x > 0 {
                total += bit2[x as usize];
                x -= x & (-x);
            }
            total
        };
        let count = |x: i64| -> i64 { x * (x - 1) / 2 };

        let mut lookup = vec![0u8; n];
        let mut prev: isize = -1;
        for i in 1..n.saturating_sub(1) {
            if nums[i - 1] < nums[i] && nums[i] > nums[i + 1] {
                lookup[i] = 1;
                add1(&mut bit1, i, 1);
                if prev >= 0 {
                    add2(&mut bit2, prev as usize, count((i as isize - prev) as i64));
                }
                prev = i as isize;
            }
        }

        let update = |nums: &[i32], lookup: &mut [u8], bit1: &mut [i32], bit2: &mut [i64], i: isize| {
            if i <= 0 || i >= n as isize - 1 {
                return;
            }
            let iu = i as usize;
            let x = u8::from(nums[iu - 1] < nums[iu] && nums[iu] > nums[iu + 1]);
            if lookup[iu] == x {
                return;
            }
            let d = x as i32 - lookup[iu] as i32;
            lookup[iu] = x;
            add1(bit1, iu, d);
            let j = kth1(bit1, query1(bit1, i - 1));
            if j >= 0 {
                add2(bit2, j as usize, d as i64 * count((i - j) as i64));
            }
            let k = kth1(bit1, query1(bit1, i) + 1);
            if k < n as isize {
                add2(bit2, iu, d as i64 * count((k - i) as i64));
            }
            if j >= 0 && k < n as isize {
                add2(bit2, j as usize, -(d as i64) * count((k - j) as i64));
            }
        };

        let mut result = Vec::new();
        for q in queries {
            if q[0] == 1 {
                let l = q[1] as isize;
                let r = q[2] as isize;
                let base = query1(&bit1, l);
                let cnt = query1(&bit1, r - 1) - base;
                if cnt <= 0 {
                    result.push(0);
                    continue;
                }
                let left = kth1(&bit1, base + 1);
                let right = kth1(&bit1, base + cnt);
                let val = count((r - l) as i64)
                    - (count((left - l) as i64)
                        + (query2(&bit2, right - 1) - query2(&bit2, left - 1))
                        + count((r - right) as i64));
                result.push(val);
            } else {
                let idx = q[1] as isize;
                nums[idx as usize] = q[2];
                update(&nums, &mut lookup, &mut bit1, &mut bit2, idx - 1);
                update(&nums, &mut lookup, &mut bit1, &mut bit2, idx);
                update(&nums, &mut lookup, &mut bit1, &mut bit2, idx + 1);
            }
        }
        result
    }
}
