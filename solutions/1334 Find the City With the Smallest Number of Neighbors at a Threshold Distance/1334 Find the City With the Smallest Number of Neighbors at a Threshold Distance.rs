// @desc see:https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/description/

impl Solution {
    pub fn find_the_city(n: i32, edges: Vec<Vec<i32>>, distance_threshold: i32) -> i32 {
        let n = n as usize;
        let distance_threshold = distance_threshold.cast_unsigned();

        // Floyd–Warshall algorithm.

        let mut cache = vec![u32::MAX; n * n].into_boxed_slice();

        for edge in edges {
            let [from, to, weight] = edge.try_into().ok().unwrap();
            let from = from.cast_unsigned() as usize;
            let to = to.cast_unsigned() as usize;
            let weight = weight.cast_unsigned();

            cache[n * from + to] = weight;
            cache[n * to + from] = weight;
        }

        for distance in cache.iter_mut().step_by(n + 1) {
            *distance = 0;
        }

        for middle in 0..n {
            for start in 0..n {
                for end in 0..n {
                    cache[n * start + end] =
                        cache[n * start + end].min(cache[n * start + middle].saturating_add(cache[n * middle + end]));
                }
            }
        }

        // Search.

        let mut candidate = n;
        let mut candidate_neighbors = usize::MAX;

        for (i, row) in cache.chunks_exact(n).enumerate().rev() {
            let count = row.iter().filter(|&&distance| distance <= distance_threshold).count();

            if count < candidate_neighbors {
                candidate_neighbors = count;
                candidate = i;
            }
        }

        candidate as _
    }
}
