// @desc see:https://leetcode.com/problems/maximum-price-to-fill-a-bag/description/

impl Solution {
    pub fn max_price(mut items: Vec<Vec<i32>>, mut capacity: i32) -> f64 {
        items.sort_unstable_by(|a, b| {
            (a[1] as i64 * b[0] as i64).cmp(&(a[0] as i64 * b[1] as i64))
        });
        let mut ans = 0.0f64;
        for e in items {
            let (p, w) = (e[0], e[1]);
            let v = w.min(capacity);
            ans += (v as f64) / (w as f64) * (p as f64);
            capacity -= v;
        }
        if capacity > 0 { -1.0 } else { ans }
    }
}
