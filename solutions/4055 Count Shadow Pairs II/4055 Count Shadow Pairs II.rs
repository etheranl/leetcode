// @desc see:https://leetcode.com/problems/count-shadow-pairs-ii/description/

impl Solution {
    fn merge_and_count(nums: &[i32], left: &[usize], right: &[usize]) -> (Vec<usize>, i64) {
        let mut merged = Vec::with_capacity(left.len() + right.len());
        let mut cnt = 0_i64;
        let mut stk1: Vec<i32> = Vec::new();
        let mut stk2_val: Vec<i32> = Vec::new();
        let mut stk2_pos: Vec<usize> = Vec::new();
        let mut i = 0usize;

        for &idx in right {
            while i < left.len() && left[i] < idx {
                let lv = nums[left[i]];
                while let Some(&top) = stk1.last() {
                    if top < lv {
                        stk1.pop();
                    } else {
                        break;
                    }
                }
                if let Some(last_pos) = stk2_pos.last_mut() {
                    if stk1.len() < *last_pos {
                        *last_pos = stk1.len();
                    }
                }
                stk1.push(lv);
                merged.push(left[i]);
                i += 1;
            }
            let rv = nums[idx];
            while let Some(&top) = stk2_val.last() {
                if top >= rv {
                    stk2_val.pop();
                    let base = stk2_pos.pop().unwrap();
                    if let Some(last_pos) = stk2_pos.last_mut() {
                        if base < *last_pos {
                            *last_pos = base;
                        }
                    }
                } else {
                    break;
                }
            }
            let base = stk2_pos.last().copied().unwrap_or(0);
            cnt += (stk1.len() - base) as i64;
            stk2_val.push(rv);
            stk2_pos.push(stk1.len());
            merged.push(idx);
        }

        while i < left.len() {
            merged.push(left[i]);
            i += 1;
        }

        (merged, cnt)
    }

    pub fn shadow_pairs(nums: Vec<i32>) -> i32 {
        let mut vals = nums.clone();
        vals.sort_unstable();
        vals.dedup();

        let mut groups = vec![Vec::new(); vals.len()];
        for (i, &x) in nums.iter().enumerate() {
            let idx = vals.binary_search(&x).unwrap();
            groups[idx].push(i);
        }

        let mut result = 0_i64;
        while groups.len() > 1 {
            let mut next_groups = Vec::with_capacity((groups.len() + 1) / 2);
            let mut i = 0;
            while i + 1 < groups.len() {
                let (merged, cnt) = Self::merge_and_count(&nums, &groups[i], &groups[i + 1]);
                result += cnt;
                next_groups.push(merged);
                i += 2;
            }
            if groups.len() & 1 == 1 {
                next_groups.push(groups.pop().unwrap());
            }
            groups = next_groups;
        }

        result as i32
    }
}
