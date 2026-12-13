// @desc see:https://leetcode.com/problems/xor-queries-of-a-subarray/description/

impl Solution {
    pub fn xor_queries(arr: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let mut arr = arr;
        let mut acc = 0;

        for value in &mut arr {
            acc ^= *value;
            *value = acc;
        }

        queries
            .into_iter()
            .map(|query| {
                let [left, right] = query.try_into().ok().unwrap();

                arr[right as usize] ^ arr.get((left as usize).wrapping_sub(1)).copied().unwrap_or(0)
            })
            .collect()
    }
}
