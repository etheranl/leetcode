// @desc see:https://leetcode.com/problems/k-th-smallest-remaining-even-integer-in-subarray-queries/description/

impl Solution {
    pub fn kth_remaining_integer(nums: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let even_pos: Vec<usize> = nums
            .iter()
            .enumerate()
            .filter_map(|(i, &x)| if x % 2 == 0 { Some(i) } else { None })
            .collect();

        let mut ans = Vec::with_capacity(queries.len());
        for q in queries {
            let l = even_pos.partition_point(|&idx| idx < q[0] as usize);
            let r = even_pos.partition_point(|&idx| idx <= q[1] as usize);
            let pos = &even_pos[l..r];
            let k = q[2] as i64;

            let mut lo = 0usize;
            let mut hi = pos.len();
            while lo < hi {
                let mid = lo + (hi - lo) / 2;
                if (nums[pos[mid]] as i64) / 2 - 1 - (mid as i64) >= k {
                    hi = mid;
                } else {
                    lo = mid + 1;
                }
            }
            ans.push(((lo as i64 + k) * 2) as i32);
        }
        ans
    }
}
