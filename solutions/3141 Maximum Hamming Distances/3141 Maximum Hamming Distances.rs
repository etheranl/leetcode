// @desc see:https://leetcode.com/problems/maximum-hamming-distances/description/

impl Solution {
    pub fn max_hamming_distances(nums: Vec<i32>, m: i32) -> Vec<i32> {
        let m = m as usize;
        let limit = 1usize << m;
        let mut dist = vec![-1i32; limit];
        let mut q = Vec::with_capacity(nums.len());

        for &x in &nums {
            let xu = x as usize;
            if dist[xu] == -1 {
                dist[xu] = 0;
                q.push(xu);
            }
        }

        let mut k = 1;
        while !q.is_empty() {
            let mut nxt = Vec::new();
            for &x in &q {
                for i in 0..m {
                    let y = x ^ (1 << i);
                    if dist[y] == -1 {
                        dist[y] = k;
                        nxt.push(y);
                    }
                }
            }
            q = nxt;
            k += 1;
        }

        let full = limit - 1;
        nums.into_iter()
            .map(|x| m as i32 - dist[(x as usize) ^ full])
            .collect()
    }
}
