// @desc see:https://leetcode.com/problems/design-graph-with-shortest-path-calculator/description/

// Credit: https://leetcode.com/problems/design-graph-with-shortest-path-calculator/solutions/4275801/rustpython-should-be-at-most-medium-just-3aa5/

struct Graph {
    g: Vec<Vec<(usize, i32)>>,
}

impl Graph {
    fn new(n: i32, edges: Vec<Vec<i32>>) -> Self {
        let mut g = vec![Vec::new(); n as usize];
        for edge in edges {
            g[edge[0] as usize].push((edge[1] as usize, edge[2]))
        }
        Self { g }
    }

    fn add_edge(&mut self, edge: Vec<i32>) {
        self.g[edge[0] as usize].push((edge[1] as usize, edge[2]));
    }

    fn shortest_path(&self, node1: i32, node2: i32) -> i32 {
        let node2 = node2 as usize;
        let mut heap = std::collections::BinaryHeap::from([(0, node1 as usize)]);
        let mut all_cost = vec![i32::MAX; self.g.len()];

        while !heap.is_empty() {
            let (cost, node) = heap.pop().unwrap();
            if node == node2 {
                return -cost;
            }

            for i in 0..self.g[node].len() {
                let (node_nxt, c) = self.g[node][i];
                if -cost + c < all_cost[node_nxt] {
                    all_cost[node_nxt] = -cost + c;
                    heap.push((cost - c, node_nxt));
                }
            }
        }

        return -1;
    }
}
