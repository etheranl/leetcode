// @desc see:https://leetcode.com/problems/weighted-range-sum-queries/description/

struct Fenwick {
    tree: Vec<[i64; 2]>,
}

impl Fenwick {
    fn new(n: usize) -> Self {
        Self {
            tree: vec![[0; 2]; n + 1],
        }
    }

    fn update(&mut self, mut i: usize, v: i64) {
        let iv = (i as i64) * v;
        while i < self.tree.len() {
            self.tree[i][0] += v;
            self.tree[i][1] += iv;
            i += i & i.wrapping_neg();
        }
    }

    fn pre(&self, mut i: usize) -> [i64; 2] {
        let mut res = [0i64; 2];
        while i > 0 {
            res[0] += self.tree[i][0];
            res[1] += self.tree[i][1];
            i &= i - 1;
        }
        res
    }
}

impl Solution {
    pub fn range_weighted_sum(mut nums: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i64> {
        let mut bit = Fenwick::new(nums.len());
        for (i, &x) in nums.iter().enumerate() {
            bit.update(i + 1, x as i64);
        }

        let mut ans = Vec::new();
        for q in queries {
            if q[0] == 1 {
                let i = q[1] as usize;
                let v = q[2];
                bit.update(i + 1, v as i64 - nums[i] as i64);
                nums[i] = v;
            } else {
                let l = q[1] as usize;
                let r = q[2] as usize;
                let sl = bit.pre(l);
                let sr = bit.pre(r + 1);
                ans.push(sr[1] - sl[1] - (l as i64) * (sr[0] - sl[0]));
            }
        }
        ans
    }
}
