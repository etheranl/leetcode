// @desc see:https://leetcode.com/problems/minimize-max-distance-to-gas-station/description/

impl Solution {
    pub fn minmax_gas_dist(mut stations: Vec<i32>, k: i32) -> f64 {
        stations.sort_unstable();
        let stations: Vec<f64> = stations.into_iter().map(|x| x as f64).collect();
        let mut lo = 0.0;
        let mut hi = 1e8;
        while (hi - lo) > 1e-6 {
            let mi = (hi + lo) / 2.0;
            if Self::possible(mi, &stations, k) {
                hi = mi;
            } else {
                lo = mi;
            }
        }
        lo
    }

    fn possible(dist: f64, stations: &[f64], k: i32) -> bool {
        let mut count = 0;
        for i in 1..stations.len() {
            count += ((stations[i] - stations[i - 1]) / dist) as i32;
        }
        count <= k
    }
}
