// @desc see:https://leetcode.com/problems/maximum-strong-pair-xor-ii/description/

struct Trie {
    children: Vec<[usize; 2]>,
    cnt: Vec<i32>,
}

impl Trie {
    fn new() -> Self {
        Self {
            children: vec![[0, 0]],
            cnt: vec![0],
        }
    }

    fn insert(&mut self, x: i32) {
        let mut node = 0;
        for i in (0..=29).rev() {
            let v = ((x >> i) & 1) as usize;
            if self.children[node][v] == 0 {
                self.children[node][v] = self.children.len();
                self.children.push([0, 0]);
                self.cnt.push(0);
            }
            node = self.children[node][v];
            self.cnt[node] += 1;
        }
    }

    fn remove(&mut self, x: i32) {
        let mut node = 0;
        for i in (0..=29).rev() {
            let v = ((x >> i) & 1) as usize;
            node = self.children[node][v];
            self.cnt[node] -= 1;
        }
    }

    fn search(&self, x: i32) -> i32 {
        let mut node = 0;
        let mut ans = 0;
        for i in (0..=29).rev() {
            let v = ((x >> i) & 1) as usize;
            let nxt = self.children[node][v ^ 1];
            if nxt != 0 && self.cnt[nxt] > 0 {
                ans |= 1 << i;
                node = nxt;
            } else {
                node = self.children[node][v];
            }
        }
        ans
    }
}

impl Solution {
    pub fn maximum_strong_pair_xor(mut nums: Vec<i32>) -> i32 {
        nums.sort_unstable();
        let mut tree = Trie::new();
        let mut i = 0;
        let mut ans = 0;
        for &y in &nums {
            tree.insert(y);
            while (y as i64) > (nums[i] as i64) * 2 {
                tree.remove(nums[i]);
                i += 1;
            }
            ans = ans.max(tree.search(y));
        }
        ans
    }
}
