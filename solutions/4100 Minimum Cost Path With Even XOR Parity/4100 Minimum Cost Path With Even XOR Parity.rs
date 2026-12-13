// @desc see:https://leetcode.com/problems/minimum-cost-path-with-even-xor-parity/description/

impl Solution {
    pub fn min_activation_cost(edges: Vec<Vec<i32>>, values: Vec<i32>) -> i32 {
        const INF: i64 = i64::MAX / 4;
        let mut ans = INF;
        let mut mn = vec![INF; values.len()];

        for e in edges {
            let (x, y, c) = (e[0] as usize, e[1] as usize, e[2] as i64);
            let vx = (values[x] as u32).count_ones() & 1;
            let vy = (values[y] as u32).count_ones() & 1;
            if vx == vy {
                ans = ans.min(c);
            } else if vx == 0 {
                ans = ans.min(mn[x] + c);
                mn[x] = mn[x].min(c);
            } else {
                ans = ans.min(mn[y] + c);
                mn[y] = mn[y].min(c);
            }
        }

        if ans < INF {
            ans as i32
        } else {
            -1
        }
    }
}
