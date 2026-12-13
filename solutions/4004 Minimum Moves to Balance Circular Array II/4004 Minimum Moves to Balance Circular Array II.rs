// @desc see:https://leetcode.com/problems/minimum-moves-to-balance-circular-array-ii/description/

use std::collections::VecDeque;

#[derive(Clone)]
struct Edge {
    to: usize,
    cap: i64,
    cost: i64,
    rev: usize,
}

struct MinCostMaxFlow {
    n: usize,
    graph: Vec<Vec<Edge>>,
}

impl MinCostMaxFlow {
    const INF: i64 = 1_000_000_000_000_000;

    fn new(n: usize) -> Self {
        Self {
            n,
            graph: vec![Vec::new(); n],
        }
    }

    fn add_edge(&mut self, u: usize, v: usize, cap: i64, cost: i64) {
        let rev_u = self.graph[v].len();
        let rev_v = self.graph[u].len();
        self.graph[u].push(Edge {
            to: v,
            cap,
            cost,
            rev: rev_u,
        });
        self.graph[v].push(Edge {
            to: u,
            cap: 0,
            cost: -cost,
            rev: rev_v,
        });
    }

    fn min_cost_flow(&mut self, source: usize, sink: usize, max_flow: i64) -> i64 {
        let mut total_cost = 0i64;
        let mut current_flow = 0i64;

        while current_flow < max_flow {
            let mut dist = vec![Self::INF; self.n];
            let mut parent_node = vec![usize::MAX; self.n];
            let mut parent_edge = vec![usize::MAX; self.n];
            let mut in_queue = vec![false; self.n];

            let mut queue = VecDeque::new();
            dist[source] = 0;
            in_queue[source] = true;
            queue.push_back(source);

            while let Some(u) = queue.pop_front() {
                in_queue[u] = false;
                for (i, e) in self.graph[u].iter().enumerate() {
                    if e.cap > 0 && dist[e.to] > dist[u] + e.cost {
                        dist[e.to] = dist[u] + e.cost;
                        parent_node[e.to] = u;
                        parent_edge[e.to] = i;
                        if !in_queue[e.to] {
                            in_queue[e.to] = true;
                            queue.push_back(e.to);
                        }
                    }
                }
            }

            if dist[sink] == Self::INF {
                return -1;
            }

            let mut push_flow = max_flow - current_flow;
            let mut cur = sink;
            while cur != source {
                let p = parent_node[cur];
                let idx = parent_edge[cur];
                push_flow = push_flow.min(self.graph[p][idx].cap);
                cur = p;
            }

            let mut cur = sink;
            while cur != source {
                let p = parent_node[cur];
                let idx = parent_edge[cur];
                let rev = self.graph[p][idx].rev;
                self.graph[p][idx].cap -= push_flow;
                self.graph[cur][rev].cap += push_flow;
                cur = p;
            }

            current_flow += push_flow;
            total_cost += push_flow * dist[sink];
        }

        total_cost
    }
}

impl Solution {
    pub fn min_moves(balance: Vec<i32>) -> i64 {
        let mut total_balance = 0i64;
        let mut total_deficit = 0i64;

        for &x in &balance {
            total_balance += x as i64;
            if x < 0 {
                total_deficit += -(x as i64);
            }
        }

        if total_balance < 0 {
            return -1;
        }
        if total_deficit == 0 {
            return 0;
        }

        let n = balance.len();
        let source = n;
        let sink = n + 1;
        let mut mcmf = MinCostMaxFlow::new(n + 2);

        for (i, &x) in balance.iter().enumerate() {
            if x > 0 {
                mcmf.add_edge(source, i, x as i64, 0);
            } else if x < 0 {
                mcmf.add_edge(i, sink, -(x as i64), 0);
            }
            mcmf.add_edge(i, (i + 1) % n, MinCostMaxFlow::INF, 1);
            mcmf.add_edge(i, (i + n - 1) % n, MinCostMaxFlow::INF, 1);
        }

        mcmf.min_cost_flow(source, sink, total_deficit)
    }
}
