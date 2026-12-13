// @desc see:https://leetcode.com/problems/count-pairs-of-points-with-distance-k/description/

impl Solution {
    // Credit: https://leetcode.com/problems/count-pairs-of-points-with-distance-k/solutions/4184117/just-a-runnable-solution-by-ssrlive-728s/
    pub fn count_pairs(coordinates: Vec<Vec<i32>>, k: i32) -> i32 {
        let mut hm = std::collections::HashMap::new();
        let mut result = 0;

        for c in &coordinates {
            for kx in 0..=k {
                result += *hm.get(&(c[0] ^ kx, c[1] ^ (k - kx))).unwrap_or(&0);
            }
            *hm.entry((c[0], c[1])).or_insert(0) += 1;
        }

        result
    }
}
