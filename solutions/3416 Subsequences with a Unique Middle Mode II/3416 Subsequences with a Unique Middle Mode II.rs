// @desc see:https://leetcode.com/problems/subsequences-with-a-unique-middle-mode-ii/description/

use std::collections::HashMap;

impl Solution {
    pub fn subsequences_with_middle_mode(nums: Vec<i32>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        const HALF: i64 = (MOD + 1) / 2;

        #[inline]
        fn add(x: i64, y: i64) -> i64 {
            (x + y) % MOD
        }
        #[inline]
        fn sub(x: i64, y: i64) -> i64 {
            (x - y + MOD) % MOD
        }
        #[inline]
        fn mul(x: i64, y: i64) -> i64 {
            (x * y) % MOD
        }
        #[inline]
        fn choose2(n: i64) -> i64 {
            mul(mul(n, n - 1), HALF)
        }

        let mut value_map: HashMap<i32, usize> = HashMap::new();
        let mut compressed = Vec::with_capacity(nums.len());
        for &val in &nums {
            let next_id = value_map.len();
            let id = *value_map.entry(val).or_insert(next_id);
            compressed.push(id);
        }
        let unique_count = value_map.len();
        let mut total_counts = vec![0i64; unique_count];
        for &id in &compressed {
            total_counts[id] += 1;
        }

        let count_valid = |sequence: &[usize], include_equal: bool| -> i64 {
            let length = sequence.len() as i64;
            let mut seen_counts = vec![0i64; unique_count];
            let mut result = 0i64;
            let mut square_sum = 0i64;
            let mut weighted_sum = 0i64;
            let mut weighted_square_sum = 0i64;

            for &c in &total_counts {
                square_sum = add(square_sum, mul(c, c));
            }

            for (pos_u, &value_id) in sequence.iter().enumerate() {
                let pos = pos_u as i64;
                let seen = seen_counts[value_id];
                let mut remaining = total_counts[value_id] - seen;
                let new_square_sum = sub(square_sum, mul(remaining, remaining));
                let new_weighted_sum = sub(weighted_sum, mul(remaining, seen));
                let new_weighted_square_sum =
                    sub(weighted_square_sum, mul(mul(remaining, remaining), seen));
                let suffix_size = (length - pos - remaining).rem_euclid(MOD);
                let prefix_size = (pos - seen).rem_euclid(MOD);

                let mut contribution = mul(sub(mul(suffix_size, suffix_size), new_square_sum), prefix_size);
                contribution = sub(contribution, mul(mul(2, suffix_size), new_weighted_sum));
                contribution = add(contribution, mul(2, new_weighted_square_sum));
                contribution = mul(contribution, mul(seen, HALF));
                result = add(result, contribution);
                result = add(result, mul(choose2(seen), choose2(suffix_size)));

                remaining -= 1;
                result = add(result, mul(choose2(seen), mul(remaining, suffix_size)));

                if include_equal {
                    result = add(result, mul(mul(seen, prefix_size), mul(remaining, suffix_size)));
                    result = add(result, mul(choose2(seen), choose2(remaining)));
                }

                let new_seen = seen + 1;
                seen_counts[value_id] = new_seen;
                square_sum = add(new_square_sum, mul(remaining, remaining));
                weighted_sum = add(new_weighted_sum, mul(remaining, new_seen));
                weighted_square_sum = add(
                    new_weighted_square_sum,
                    mul(mul(remaining, remaining), new_seen),
                );
            }

            result
        };

        let res1 = count_valid(&compressed, true);
        compressed.reverse();
        let res2 = count_valid(&compressed, false);
        add(res1, res2) as i32
    }
}
