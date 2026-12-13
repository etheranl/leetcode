// @desc see:https://leetcode.com/problems/count-k-products-in-range/description/

impl Solution {
    pub fn count_k_products(k: i32, l: i32, r: i32) -> i32 {
        let mut l = l as i64;
        let r = r as i64;
        if k <= 1 {
            l = l.max(2);
            return if l > r { 0 } else { (r - l + 1) as i32 };
        }

        let mut min_prod = 1i64;
        for i in 2..=k as i64 {
            match min_prod.checked_mul(i) {
                Some(p) if p <= r => min_prod = p,
                _ => return 0,
            }
        }
        if l < min_prod {
            l = min_prod;
        }
        if l > r {
            return 0;
        }

        let mut lookup = vec![0u8; (r - l + 1) as usize];
        let mut result = 0i32;

        fn backtrack(
            total: i64,
            mut curr: i64,
            cnt: i32,
            l: i64,
            r: i64,
            lookup: &mut [u8],
            result: &mut i32,
        ) {
            if cnt == 1 {
                let start = curr.max((l + total - 1) / total);
                let mut prod = total * start;
                while prod <= r {
                    let idx = (prod - l) as usize;
                    if lookup[idx] == 0 {
                        lookup[idx] = 1;
                        *result += 1;
                    }
                    prod += total;
                }
                return;
            }

            let mut mn = total as i128;
            for i in 0..cnt as i128 {
                mn *= curr as i128 + i;
            }
            let r128 = r as i128;
            while mn <= r128 {
                backtrack(total * curr, curr + 1, cnt - 1, l, r, lookup, result);
                mn = (mn / curr as i128) * (curr as i128 + cnt as i128);
                curr += 1;
            }
        }

        backtrack(1, 2, k - 1, l, r, &mut lookup, &mut result);
        result
    }
}
