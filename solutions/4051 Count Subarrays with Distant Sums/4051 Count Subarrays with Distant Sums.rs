// @desc see:https://leetcode.com/problems/count-subarrays-with-distant-sums/description/

struct Bit {
    n: usize,
    c: Vec<i32>,
}

impl Bit {
    fn new(n: usize) -> Self {
        Self {
            n,
            c: vec![0; n + 1],
        }
    }

    fn update(&mut self, mut x: usize, delta: i32) {
        while x <= self.n {
            self.c[x] += delta;
            x += x & x.wrapping_neg();
        }
    }

    fn query(&self, mut x: usize) -> i32 {
        let mut s = 0;
        while x > 0 {
            s += self.c[x];
            x -= x & x.wrapping_neg();
        }
        s
    }
}

impl Solution {
    pub fn distant_subarrays(nums: Vec<i32>, goal: i32, k: i32) -> i64 {
        let n = nums.len();
        let mut s = vec![0_i64; n + 1];
        for (i, &x) in nums.iter().enumerate() {
            s[i + 1] = s[i] + x as i64;
        }

        let mut st = s.clone();
        st.sort_unstable();

        let goal = goal as i64;
        let k = k as i64;
        let mut ans = (n * (n + 1) / 2) as i64;
        let mut bit = Bit::new(st.len() + 1);

        for &v in &s {
            let a = v - goal - k + 1;
            let b = v - goal + k - 1;
            let l = st.partition_point(|&x| x < a) + 1;
            let r = st.partition_point(|&x| x < b + 1);
            if l <= r {
                ans -= (bit.query(r) - bit.query(l - 1)) as i64;
            }
            let pos = st.partition_point(|&x| x < v) + 1;
            bit.update(pos, 1);
        }

        ans
    }
}
