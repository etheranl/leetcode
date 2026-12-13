// @desc see:https://leetcode.com/problems/minimum-cost-to-merge-sorted-lists/description/

impl Solution {
    pub fn min_merge_cost(lists: Vec<Vec<i32>>) -> i64 {
        let n = lists.len();
        let mut vals: Vec<i32> = lists.iter().flatten().copied().collect();
        vals.sort_unstable();
        vals.dedup();

        let total = 1usize << n;
        let mut cnt = vec![0usize; total];
        let mut med = vec![0i32; total];
        for i in 1..total {
            for (j, v) in lists.iter().enumerate() {
                if (i >> j) & 1 == 1 {
                    cnt[i] += v.len();
                }
            }
            let need = (cnt[i] + 1) / 2;
            let (mut l, mut r) = (0, vals.len() - 1);
            while l < r {
                let mid = (l + r) >> 1;
                let mut le = 0;
                let mut b = i;
                while b > 0 {
                    let id = b.trailing_zeros() as usize;
                    le += lists[id].partition_point(|&x| x <= vals[mid]);
                    if le >= need {
                        break;
                    }
                    b &= b - 1;
                }
                if le >= need {
                    r = mid;
                } else {
                    l = mid + 1;
                }
            }
            med[i] = vals[l];
        }

        let mut f = vec![1_000_000_000_000_000_000i64; total];
        for i in 1..total {
            if i.count_ones() == 1 {
                f[i] = 0;
                continue;
            }
            let mut j = (i - 1) & i;
            while j > 0 {
                let k = i ^ j;
                if j <= k {
                    let d = (med[j] as i64 - med[k] as i64).abs();
                    f[i] = f[i].min(f[j] + f[k] + d);
                }
                j = (j - 1) & i;
            }
            f[i] += cnt[i] as i64;
        }
        f[total - 1]
    }
}
