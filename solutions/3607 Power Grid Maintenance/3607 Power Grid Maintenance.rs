// @desc see:https://leetcode.com/problems/power-grid-maintenance/description/

impl Solution {
    pub fn process_queries(c: i32, connections: Vec<Vec<i32>>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let c = c as usize;
        let mut parent: Vec<usize> = (0..=c).collect();
        let mut size = vec![1usize; c + 1];

        fn find(parent: &mut [usize], mut x: usize) -> usize {
            while parent[x] != x {
                parent[x] = parent[parent[x]];
                x = parent[x];
            }
            x
        }

        for conn in &connections {
            let mut pu = find(&mut parent, conn[0] as usize);
            let mut pv = find(&mut parent, conn[1] as usize);
            if pu == pv {
                continue;
            }
            if size[pu] < size[pv] {
                std::mem::swap(&mut pu, &mut pv);
            }
            parent[pv] = pu;
            size[pu] += size[pv];
        }

        let mut comp = vec![Vec::new(); c + 1];
        for i in 1..=c {
            let root = find(&mut parent, i);
            comp[root].push(i);
        }

        let mut ptr = vec![0usize; c + 1];
        let mut offline = vec![false; c + 1];
        let mut ans = Vec::new();

        for q in queries {
            let t = q[0];
            let x = q[1] as usize;
            if t == 2 {
                offline[x] = true;
            } else if !offline[x] {
                ans.push(x as i32);
            } else {
                let root = find(&mut parent, x);
                let list = &comp[root];
                let mut p = ptr[root];
                while p < list.len() && offline[list[p]] {
                    p += 1;
                }
                ptr[root] = p;
                ans.push(if p < list.len() { list[p] as i32 } else { -1 });
            }
        }

        ans
    }
}
