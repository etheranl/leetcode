// @desc see:https://leetcode.com/problems/minimum-operations-to-equalize-subarrays/description/

impl Solution {
    pub fn min_operations(nums: Vec<i32>, k: i32, queries: Vec<Vec<i32>>) -> Vec<i64> {
        #[derive(Clone, Copy, Default)]
        struct Node {
            left: usize,
            right: usize,
            cnt: i32,
            total: i64,
        }

        fn update(
            prev: usize,
            l: usize,
            r: usize,
            idx: usize,
            val: i64,
            nodes: &mut Vec<Node>,
        ) -> usize {
            let cur = nodes.len();
            let p_node = nodes[prev];
            nodes.push(Node {
                left: p_node.left,
                right: p_node.right,
                cnt: p_node.cnt + 1,
                total: p_node.total + val,
            });
            if l < r {
                let mid = (l + r) / 2;
                if idx <= mid {
                    let nl = update(p_node.left, l, mid, idx, val, nodes);
                    nodes[cur].left = nl;
                } else {
                    let nr = update(p_node.right, mid + 1, r, idx, val, nodes);
                    nodes[cur].right = nr;
                }
            }
            cur
        }

        let n = nums.len();
        let mut prefix = vec![0i32; n + 1];
        let mut vals = Vec::with_capacity(n);
        for i in 0..n {
            prefix[i + 1] = prefix[i] + i32::from(i > 0 && nums[i] % k != nums[i - 1] % k);
            vals.push(nums[i] / k);
        }

        let mut uniq = vals.clone();
        uniq.sort_unstable();
        uniq.dedup();
        let m = uniq.len();

        let depth = if m > 1 { m.ilog2() as usize + 3 } else { 2 };
        let mut nodes = Vec::with_capacity(n * depth + 2);
        nodes.push(Node::default());

        let mut roots = vec![0usize; n + 1];
        for i in 0..n {
            let idx = uniq.binary_search(&vals[i]).unwrap();
            roots[i + 1] = update(roots[i], 0, m - 1, idx, vals[i] as i64, &mut nodes);
        }

        queries
            .into_iter()
            .map(|q| {
                let ql = q[0] as usize;
                let qr = q[1] as usize;
                if prefix[qr + 1] - prefix[ql + 1] > 0 {
                    return -1;
                }
                let len = (qr - ql + 1) as i32;
                let mut med_cnt = (len / 2) + 1;
                let mut a = roots[ql];
                let mut b = roots[qr + 1];
                let all_total = nodes[b].total - nodes[a].total;
                let mut left_cnt = 0i64;
                let mut left_total = 0i64;
                let (mut l, mut r) = (0usize, m - 1);
                while l < r {
                    let mid = (l + r) / 2;
                    let la = nodes[a].left;
                    let lb = nodes[b].left;
                    let c = nodes[lb].cnt - nodes[la].cnt;
                    if med_cnt <= c {
                        a = la;
                        b = lb;
                        r = mid;
                    } else {
                        left_cnt += c as i64;
                        left_total += nodes[lb].total - nodes[la].total;
                        med_cnt -= c;
                        a = nodes[a].right;
                        b = nodes[b].right;
                        l = mid + 1;
                    }
                }
                let med_val = uniq[l] as i64;
                let right_cnt = len as i64 - left_cnt;
                let right_total = all_total - left_total;
                (left_cnt * med_val - left_total) + (right_total - right_cnt * med_val)
            })
            .collect()
    }
}
