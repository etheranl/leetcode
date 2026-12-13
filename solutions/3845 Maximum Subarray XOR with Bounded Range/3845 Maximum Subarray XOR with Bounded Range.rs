// @desc see:https://leetcode.com/problems/maximum-subarray-xor-with-bounded-range/description/

use std::collections::VecDeque;

impl Solution {
    pub fn max_xor(nums: Vec<i32>, k: i32) -> i32 {
        struct Trie {
            ch: Vec<[usize; 2]>,
            cnt: Vec<i32>,
            max_bit: usize,
        }

        impl Trie {
            fn new(max_bit: usize) -> Self {
                Self {
                    ch: vec![[0, 0]],
                    cnt: vec![0],
                    max_bit,
                }
            }

            fn update(&mut self, val: i32, delta: i32) {
                let mut cur = 0;
                for bit in (0..=self.max_bit).rev() {
                    let b = ((val >> bit) & 1) as usize;
                    if self.ch[cur][b] == 0 {
                        self.ch[cur][b] = self.ch.len();
                        self.ch.push([0, 0]);
                        self.cnt.push(0);
                    }
                    cur = self.ch[cur][b];
                    self.cnt[cur] += delta;
                }
            }

            fn query(&self, val: i32) -> i32 {
                let mut cur = 0;
                let mut ans = 0;
                for bit in (0..=self.max_bit).rev() {
                    let b = ((val >> bit) & 1) as usize;
                    let opp = 1 - b;
                    let nxt = self.ch[cur][opp];
                    if nxt != 0 && self.cnt[nxt] > 0 {
                        ans |= 1 << bit;
                        cur = nxt;
                    } else {
                        cur = self.ch[cur][b];
                    }
                }
                ans
            }
        }

        let n = nums.len();
        let mut prefix = vec![0i32; n + 1];
        let mut or_all = 0u32;
        for (i, &x) in nums.iter().enumerate() {
            prefix[i + 1] = prefix[i] ^ x;
            or_all |= x as u32;
        }
        let max_bit = (32 - or_all.leading_zeros() as usize)
            .saturating_sub(1)
            .max(14);

        let mut trie = Trie::new(max_bit);
        let mut maxq = VecDeque::new();
        let mut minq = VecDeque::new();
        let mut left = 0usize;
        let mut ans = 0i32;

        trie.update(prefix[0], 1);
        for (right, &x) in nums.iter().enumerate() {
            while let Some(&back) = maxq.back() {
                if nums[back] <= x {
                    maxq.pop_back();
                } else {
                    break;
                }
            }
            while let Some(&back) = minq.back() {
                if nums[back] >= x {
                    minq.pop_back();
                } else {
                    break;
                }
            }
            maxq.push_back(right);
            minq.push_back(right);

            while nums[*maxq.front().unwrap()] as i64 - nums[*minq.front().unwrap()] as i64
                > k as i64
            {
                if *maxq.front().unwrap() == left {
                    maxq.pop_front();
                }
                if *minq.front().unwrap() == left {
                    minq.pop_front();
                }
                trie.update(prefix[left], -1);
                left += 1;
            }

            ans = ans.max(trie.query(prefix[right + 1]));
            trie.update(prefix[right + 1], 1);
        }

        ans
    }
}
