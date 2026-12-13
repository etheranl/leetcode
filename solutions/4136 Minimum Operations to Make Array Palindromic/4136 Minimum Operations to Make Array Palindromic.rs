// @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-palindromic/description/

use std::collections::HashMap;

impl Solution {
    pub fn min_operations(nums: Vec<i32>) -> i32 {
        let mut ids: HashMap<i32, usize> = HashMap::new();
        let mut parent: Vec<usize> = Vec::new();

        fn find(parent: &mut [usize], mut x: usize) -> usize {
            while parent[x] != x {
                parent[x] = parent[parent[x]];
                x = parent[x];
            }
            x
        }

        let mut get_id = |val: i32, parent: &mut Vec<usize>| -> usize {
            if let Some(&id) = ids.get(&val) {
                id
            } else {
                let id = parent.len();
                parent.push(id);
                ids.insert(val, id);
                id
            }
        };

        let mut ans = 0;
        let n = nums.len();
        for i in 0..n / 2 {
            let x = nums[i];
            let y = nums[n - i - 1];
            if x != y {
                let ix = get_id(x, &mut parent);
                let iy = get_id(y, &mut parent);
                let px = find(&mut parent, ix);
                let py = find(&mut parent, iy);
                if px != py {
                    parent[px] = py;
                    ans += 1;
                }
            }
        }
        ans
    }
}
