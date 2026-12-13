// @desc see:https://leetcode.com/problems/find-x-value-of-array-ii/description/

impl Solution {
    pub fn result_array(nums: Vec<i32>, k: i32, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let ku = k as usize;
        let n = nums.len();

        #[derive(Clone)]
        struct Node {
            prod: usize,
            cnt: Vec<i32>,
        }

        let merge = |a: &Node, b: &Node| -> Node {
            let mut cnt = a.cnt.clone();
            for r in 0..ku {
                cnt[a.prod * r % ku] += b.cnt[r];
            }
            Node {
                prod: a.prod * b.prod % ku,
                cnt,
            }
        };

        let id = || Node {
            prod: 1,
            cnt: vec![0; ku],
        };

        let mut tr = vec![id(); 2 * n];
        for i in 0..n {
            let v = nums[i].rem_euclid(k) as usize;
            tr[n + i].prod = v;
            tr[n + i].cnt[v] = 1;
        }
        for i in (1..n).rev() {
            tr[i] = merge(&tr[i << 1], &tr[i << 1 | 1]);
        }

        let mut ans = Vec::with_capacity(queries.len());
        for q in queries {
            let mut pos = q[0] as usize + n;
            let v = q[1].rem_euclid(k) as usize;
            tr[pos].prod = v;
            tr[pos].cnt.fill(0);
            tr[pos].cnt[v] = 1;
            while pos > 1 {
                pos >>= 1;
                tr[pos] = merge(&tr[pos << 1], &tr[pos << 1 | 1]);
            }

            let mut l = q[2] as usize + n;
            let mut r = 2 * n;
            let mut res_l = id();
            let mut res_r = id();
            while l < r {
                if l & 1 == 1 {
                    res_l = merge(&res_l, &tr[l]);
                    l += 1;
                }
                if r & 1 == 1 {
                    r -= 1;
                    res_r = merge(&tr[r], &res_r);
                }
                l >>= 1;
                r >>= 1;
            }
            let res = merge(&res_l, &res_r);
            ans.push(res.cnt[q[3] as usize]);
        }

        ans
    }
}
