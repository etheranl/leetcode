// @desc see:https://leetcode.com/problems/threshold-majority-queries/description/

impl Solution {
    pub fn subarray_majority(nums: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let n = nums.len();
        let m = queries.len();

        let mut a = nums.clone();
        a.sort_unstable();
        a.dedup();
        let index_to_value: Vec<usize> = nums
            .iter()
            .map(|&x| a.binary_search(&x).unwrap())
            .collect();

        let mut cnt = vec![0i32; a.len() + 1];
        let mut max_cnt = 0i32;
        let mut min_val = 0i32;

        let add = |i: usize, cnt: &mut [i32], max_cnt: &mut i32, min_val: &mut i32| {
            let v = index_to_value[i];
            cnt[v] += 1;
            let c = cnt[v];
            let x = nums[i];
            if c > *max_cnt {
                *max_cnt = c;
                *min_val = x;
            } else if c == *max_cnt {
                *min_val = (*min_val).min(x);
            }
        };

        let mut ans = vec![0i32; m];
        let block_size = ((n as f64) / ((m * 2) as f64).sqrt()).ceil().max(1.0) as usize;

        #[derive(Clone, Copy)]
        struct Query {
            bid: usize,
            l: usize,
            r: usize,
            threshold: i32,
            qid: usize,
        }

        let mut qs = Vec::new();
        for (i, q) in queries.iter().enumerate() {
            let l = q[0] as usize;
            let r = q[1] as usize + 1;
            let threshold = q[2];
            if r - l > block_size {
                qs.push(Query {
                    bid: l / block_size,
                    l,
                    r,
                    threshold,
                    qid: i,
                });
                continue;
            }
            for j in l..r {
                add(j, &mut cnt, &mut max_cnt, &mut min_val);
            }
            ans[i] = if max_cnt >= threshold { min_val } else { -1 };
            for &v in &index_to_value[l..r] {
                cnt[v] -= 1;
            }
            max_cnt = 0;
        }

        qs.sort_unstable_by_key(|q| (q.bid, q.r));

        let mut r = 0usize;
        for i in 0..qs.len() {
            let q = qs[i];
            let l0 = (q.bid + 1) * block_size;
            if i == 0 || q.bid > qs[i - 1].bid {
                r = l0;
                cnt.fill(0);
                max_cnt = 0;
            }
            while r < q.r {
                add(r, &mut cnt, &mut max_cnt, &mut min_val);
                r += 1;
            }
            let (tmp_max_cnt, tmp_min_val) = (max_cnt, min_val);
            for l in q.l..l0 {
                add(l, &mut cnt, &mut max_cnt, &mut min_val);
            }
            ans[q.qid] = if max_cnt >= q.threshold { min_val } else { -1 };
            max_cnt = tmp_max_cnt;
            min_val = tmp_min_val;
            for &v in &index_to_value[q.l..l0] {
                cnt[v] -= 1;
            }
        }
        ans
    }
}
