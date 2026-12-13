// @desc see:https://leetcode.com/problems/longest-common-prefix-of-k-strings-after-removal/description/

impl Solution {
    pub fn longest_common_prefix(words: Vec<String>, k: i32) -> Vec<i32> {
        let k = k as usize;
        let n = words.len();
        let mut ans = vec![0i32; n];
        if n <= k {
            return ans;
        }

        struct TrieNode {
            count: usize,
            depth: usize,
            children: [usize; 26],
        }

        let mut trie = vec![TrieNode {
            count: 0,
            depth: 0,
            children: [0; 26],
        }];

        for word in &words {
            let mut cur = 0usize;
            for b in word.bytes() {
                let idx = (b - b'a') as usize;
                if trie[cur].children[idx] == 0 {
                    let next_depth = trie[cur].depth + 1;
                    let next_id = trie.len();
                    trie[cur].children[idx] = next_id;
                    trie.push(TrieNode {
                        count: 0,
                        depth: next_depth,
                        children: [0; 26],
                    });
                }
                cur = trie[cur].children[idx];
                trie[cur].count += 1;
            }
        }

        let mut max_depth = 0usize;
        for node in trie.iter().skip(1) {
            if node.count >= k {
                max_depth = max_depth.max(node.depth);
            }
        }
        if max_depth == 0 {
            return ans;
        }

        let mut global_count = vec![0usize; max_depth + 1];
        for node in trie.iter().skip(1) {
            if node.count >= k && node.depth <= max_depth {
                global_count[node.depth] += 1;
            }
        }

        let mut fragile_list = vec![Vec::new(); n];
        for (i, word) in words.iter().enumerate() {
            let mut cur = 0usize;
            for b in word.bytes() {
                let idx = (b - b'a') as usize;
                cur = trie[cur].children[idx];
                if trie[cur].count == k {
                    fragile_list[i].push(trie[cur].depth);
                }
            }
        }

        let mut tree = vec![-1i32; 4 * (max_depth + 1)];

        fn build(tree: &mut [i32], global_count: &[usize], idx: usize, l: usize, r: usize) {
            if l == r {
                tree[idx] = if global_count[l] > 0 { l as i32 } else { -1 };
                return;
            }
            let mid = (l + r) / 2;
            build(tree, global_count, idx * 2, l, mid);
            build(tree, global_count, idx * 2 + 1, mid + 1, r);
            tree[idx] = tree[idx * 2].max(tree[idx * 2 + 1]);
        }

        fn update(tree: &mut [i32], idx: usize, l: usize, r: usize, pos: usize, new_val: usize) {
            if l == r {
                tree[idx] = if new_val > 0 { l as i32 } else { -1 };
                return;
            }
            let mid = (l + r) / 2;
            if pos <= mid {
                update(tree, idx * 2, l, mid, pos, new_val);
            } else {
                update(tree, idx * 2 + 1, mid + 1, r, pos, new_val);
            }
            tree[idx] = tree[idx * 2].max(tree[idx * 2 + 1]);
        }

        build(&mut tree, &global_count, 1, 1, max_depth);

        for i in 0..n {
            for &d in &fragile_list[i] {
                update(&mut tree, 1, 1, max_depth, d, global_count[d] - 1);
            }
            ans[i] = tree[1].max(0);
            for &d in &fragile_list[i] {
                update(&mut tree, 1, 1, max_depth, d, global_count[d]);
            }
        }

        ans
    }
}
