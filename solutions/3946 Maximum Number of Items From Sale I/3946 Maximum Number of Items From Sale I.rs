// @desc see:https://leetcode.com/problems/maximum-number-of-items-from-sale-i/description/

impl Solution {
    pub fn maximum_sale_items(items: Vec<Vec<i32>>, budget: i32) -> i32 {
        let b = budget as usize;
        let mut f = vec![0i32; b + 1];
        let mut mn = i32::MAX;

        for item in &items {
            let factor = item[0];
            let price = item[1];
            mn = mn.min(price);

            let cnt = items.iter().filter(|j| j[0] % factor == 0).count() as i32;
            let p_us = price as usize;
            for j in (p_us..=b).rev() {
                f[j] = f[j].max(f[j - p_us] + cnt);
            }
        }

        let mut ans = 0;
        for (i, &x) in f.iter().enumerate() {
            let extra = ((b - i) as i32) / mn;
            ans = ans.max(x + extra);
        }
        ans
    }
}
