// @desc see:https://leetcode.com/problems/depth-of-bst-given-insertion-order/description/

impl Solution {
    pub fn max_depth_bst(order: Vec<i32>) -> i32 {
        let n = order.len();
        let mut parents = vec![0usize; n + 1];
        let mut insert_orders = vec![0usize; n + 1];
        for (i, &val) in order.iter().enumerate() {
            insert_orders[val as usize] = i + 1;
        }
        let mut stack: Vec<usize> = Vec::with_capacity(n + 1);
        for node in 0..=n {
            let cur_ord = insert_orders[node];
            while let Some(&prev) = stack.last()
                && insert_orders[prev] > cur_ord
            {
                stack.pop();
                if insert_orders[parents[prev]] < cur_ord {
                    parents[prev] = node;
                }
            }
            if let Some(&top) = stack.last() {
                parents[node] = top;
            }
            stack.push(node);
        }
        let mut depths = vec![0i32; n + 1];
        let mut ans = 0;
        for num in order {
            let u = num as usize;
            depths[u] = depths[parents[u]] + 1;
            ans = ans.max(depths[u]);
        }
        ans
    }
}
