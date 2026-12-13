# [3485. 删除元素后 K 个字符串的最长公共前缀 (Longest Common Prefix of K Strings After Removal)](https://leetcode.cn/problems/longest-common-prefix-of-k-strings-after-removal/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字典树`、`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-common-prefix-of-k-strings-after-removal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-common-prefix-of-k-strings-after-removal/description/) | 源码：[JavaScript](./3485%20Longest%20Common%20Prefix%20of%20K%20Strings%20After%20Removal.js) · [Go](./3485%20Longest%20Common%20Prefix%20of%20K%20Strings%20After%20Removal.go) · [Rust](./3485%20Longest%20Common%20Prefix%20of%20K%20Strings%20After%20Removal.rs)

## 题目描述

<p>给你一个字符串数组 <code>words</code> 和一个整数 <code>k</code>。</p>

<p>对于范围 <code>[0, words.length - 1]</code> 中的每个下标&nbsp;<code>i</code>，在移除第&nbsp;<code>i</code>&nbsp;个元素后的剩余数组中，找到任意&nbsp;<code>k</code> 个字符串（<code>k</code>&nbsp;个下标 <strong>互不相同</strong>）的 <strong>最长公共前缀</strong> 的 <strong>长度</strong>。</p>

<p>返回一个数组 <code>answer</code>，其中 <code>answer[i]</code> 是 <code>i</code>&nbsp;个元素的答案。如果移除第&nbsp;<code>i</code>&nbsp;个元素后，数组中的字符串少于 <code>k</code> 个，<code>answer[i]</code> 为 0。</p>

<p>一个字符串的 <strong>前缀</strong> 是一个从字符串的开头开始并延伸到字符串内任何位置的子字符串。</p>
一个 <strong>子字符串</strong> 是字符串中一段连续的字符序列。

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">words = ["jump","run","run","jump","run"], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">[3,4,4,3,4]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>移除下标&nbsp;0 处的元素&nbsp;<code>"jump"</code>&nbsp;：
	<ul>
		<li><code>words</code> 变为： <code>["run", "run", "jump", "run"]</code>。 <code>"run"</code> 出现了 3 次。选择任意两个得到的最长公共前缀是 <code>"run"</code> （长度为 3）。</li>
	</ul>
	</li>
	<li>移除下标&nbsp;1 处的元素&nbsp;<code>"run"</code>&nbsp;：
	<ul>
		<li><code>words</code> 变为： <code>["jump", "run", "jump", "run"]</code>。 <code>"jump"</code> 出现了 2 次。选择这两个得到的最长公共前缀是 <code>"jump"</code> （长度为 4）。</li>
	</ul>
	</li>
	<li>移除下标&nbsp;2 处的元素&nbsp;<code>"run"</code>&nbsp;：
	<ul>
		<li><code>words</code> 变为： <code>["jump", "run", "jump", "run"]</code>。 <code>"jump"</code> 出现了 2 次。选择这两个得到的最长公共前缀是 <code>"jump"</code> （长度为 4）。</li>
	</ul>
	</li>
	<li>移除下标&nbsp;3 处的元素&nbsp;<code>"jump"</code>&nbsp;：
	<ul>
		<li><code>words</code> 变为： <code>["jump", "run", "run", "run"]</code>。 <code>"run"</code> 出现了 3 次。选择任意两个得到的最长公共前缀是 <code>"run"</code> （长度为 3）。</li>
	</ul>
	</li>
	<li>移除下标&nbsp;4 处的元素&nbsp;<code>"run"</code>&nbsp;：
	<ul>
		<li><code>words</code> 变为： <code>["jump", "run", "run", "jump"]</code>。 <code>"jump"</code> 出现了 2 次。选择这两个得到的最长公共前缀是 <code>"jump"</code> （长度为 4）。</li>
	</ul>
	</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">words = ["dog","racer","car"], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">[0,0,0]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>移除任何元素的结果都是 0。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= words.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= words[i].length &lt;= 10<sup>4</sup></code></li>
	<li><code>words[i]</code> 由小写英文字母组成。</li>
	<li><code>words[i].length</code> 的总和小于等于 <code>10<sup>5</sup></code>。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 对每个被删掉的单词，问剩下字符串中任意 $k$ 个的最长公共前缀。总长 $\le 10^5$，不能每次重算。
>
> Trie 上结点计数 $\ge k$ 的最大深度就是全局答案。删掉一个词只会让「计数恰好为 $k$」的祖先变得不足 $k$，这些深度是脆弱的。
>
> 用线段树按深度维护「仍有多少结点计数 $\ge k$」。删词时把脆弱深度减一，查询最大仍合法深度，再恢复。若 $n-1<k$ 则全 $0$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> For each deleted word we want the LCP of any $k$ remaining strings. The total length is $\le 10^5$, so each query cannot rebuild the trie.
>
> The maximum depth of a trie node with count $\ge k$ is the global answer. Deleting a word only hurts ancestors whose count is exactly $k$.
>
> A segment tree keyed by depth stores how many nodes still have count $\ge k$. We decrement the fragile depths of the deleted word, query the max surviving depth, and roll back. If $n-1<k$, every answer is $0$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 words 与 k"]) --> A{"n - 1 小于 k?"}
    A -->|"是"| B(["全返回 0"])
    A -->|"否"| C["建 Trie 统计结点计数，并用线段树按深度维护计数 ≥ k 的结点数"]
    C --> D["枚举待删词，将路径上计数恰由 k 降为 k-1 的深度从线段树减一"]
    D --> E["查询线段树最大有效深度记入答案"]
    E --> F["恢复该词路径计数及线段树，处理下一个词"]
    F --> D
    D -->|"完成"| Z(["返回答案数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3485 Longest Common Prefix of K Strings After Removal.js](./3485%20Longest%20Common%20Prefix%20of%20K%20Strings%20After%20Removal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-common-prefix-of-k-strings-after-removal/description/
 */

/**
 * @param {string[]} words
 * @param {number} k
 * @return {number[]}
 */
var longestCommonPrefix = function(words, k) {
    const n = words.length;
    const ans = new Array(n).fill(0);
    if (n - 1 < k) return ans;

    let totalLen = 0;
    for (const w of words) totalLen += w.length;

    const next = new Int32Array((totalLen + 1) * 26);
    const cnt = new Int32Array(totalLen + 1);
    const dep = new Int32Array(totalLen + 1);
    const parent = new Int32Array(totalLen + 1);
    let nodeCount = 0;

    for (const w of words) {
        let cur = 0;
        for (let i = 0; i < w.length; i++) {
            const c = w.charCodeAt(i) - 97;
            const slot = cur * 26 + c;
            let nxt = next[slot];
            if (nxt === 0) {
                nxt = ++nodeCount;
                next[slot] = nxt;
                dep[nxt] = dep[cur] + 1;
                parent[nxt] = cur;
            }
            cur = nxt;
            cnt[cur]++;
        }
    }

    let maxDepth = 0;
    let topCount = 0;
    let topNode = 0;
    for (let i = 1; i <= nodeCount; i++) {
        if (cnt[i] >= k) {
            if (dep[i] > maxDepth) {
                maxDepth = dep[i];
                topCount = 1;
                topNode = i;
            } else if (dep[i] === maxDepth) {
                topCount++;
            }
        }
    }

    if (maxDepth === 0) return ans;
    if (topCount >= 2 || cnt[topNode] > k) {
        ans.fill(maxDepth);
        return ans;
    }

    for (let cur = topNode; cur !== 0; cur = parent[cur]) {
        cnt[cur]--;
    }

    let secondMaxDepth = 0;
    for (let i = 1; i <= nodeCount; i++) {
        if (cnt[i] >= k && dep[i] > secondMaxDepth) {
            secondMaxDepth = dep[i];
        }
    }

    for (let i = 0; i < n; i++) {
        const w = words[i];
        if (w.length < maxDepth) {
            ans[i] = maxDepth;
            continue;
        }
        let cur = 0;
        for (let j = 0; j < maxDepth; j++) {
            cur = next[cur * 26 + (w.charCodeAt(j) - 97)];
        }
        ans[i] = cur === topNode ? secondMaxDepth : maxDepth;
    }
    return ans;
};
```

### Go

> 源码：[3485 Longest Common Prefix of K Strings After Removal.go](./3485%20Longest%20Common%20Prefix%20of%20K%20Strings%20After%20Removal.go)

```go
// @desc see:https://leetcode.com/problems/longest-common-prefix-of-k-strings-after-removal/description/

type trieNode struct {
	count    int
	depth    int
	children [26]int
}

func longestCommonPrefix(words []string, k int) []int {
	n := len(words)
	ans := make([]int, n)
	if n-1 < k {
		return ans
	}

	trie := []trieNode{{}}
	for i := range trie[0].children {
		trie[0].children[i] = -1
	}
	for _, word := range words {
		cur := 0
		for _, c := range word {
			idx := int(c - 'a')
			if trie[cur].children[idx] == -1 {
				trie[cur].children[idx] = len(trie)
				node := trieNode{depth: trie[cur].depth + 1}
				for j := range node.children {
					node.children[j] = -1
				}
				trie = append(trie, node)
			}
			cur = trie[cur].children[idx]
			trie[cur].count++
		}
	}

	maxDepth := 0
	for i := 1; i < len(trie); i++ {
		if trie[i].count >= k {
			maxDepth = max(maxDepth, trie[i].depth)
		}
	}

	globalCount := make([]int, maxDepth+1)
	for i := 1; i < len(trie); i++ {
		if trie[i].count >= k && trie[i].depth <= maxDepth {
			globalCount[trie[i].depth]++
		}
	}

	fragileList := make([][]int, n)
	for i, word := range words {
		cur := 0
		for _, c := range word {
			idx := int(c - 'a')
			cur = trie[cur].children[idx]
			if trie[cur].count == k {
				fragileList[i] = append(fragileList[i], trie[cur].depth)
			}
		}
	}

	segSize := maxDepth
	if segSize < 1 {
		return ans
	}

	tree := make([]int, 4*(segSize+1))
	for i := range tree {
		tree[i] = -1
	}

	var build func(idx, l, r int)
	build = func(idx, l, r int) {
		if l == r {
			if globalCount[l] > 0 {
				tree[idx] = l
			} else {
				tree[idx] = -1
			}
			return
		}
		mid := (l + r) / 2
		build(idx*2, l, mid)
		build(idx*2+1, mid+1, r)
		tree[idx] = max(tree[idx*2], tree[idx*2+1])
	}

	var update func(idx, l, r, pos, newVal int)
	update = func(idx, l, r, pos, newVal int) {
		if l == r {
			if newVal > 0 {
				tree[idx] = l
			} else {
				tree[idx] = -1
			}
			return
		}
		mid := (l + r) / 2
		if pos <= mid {
			update(idx*2, l, mid, pos, newVal)
		} else {
			update(idx*2+1, mid+1, r, pos, newVal)
		}
		tree[idx] = max(tree[idx*2], tree[idx*2+1])
	}

	build(1, 1, segSize)
	for i := 0; i < n; i++ {
		for _, d := range fragileList[i] {
			update(1, 1, segSize, d, globalCount[d]-1)
		}
		res := tree[1]
		if res == -1 {
			ans[i] = 0
		} else {
			ans[i] = res
		}
		for _, d := range fragileList[i] {
			update(1, 1, segSize, d, globalCount[d])
		}
	}
	return ans
}
```

### Rust

> 源码：[3485 Longest Common Prefix of K Strings After Removal.rs](./3485%20Longest%20Common%20Prefix%20of%20K%20Strings%20After%20Removal.rs)

```rust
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
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3485](https://leetcode.cn/problems/longest-common-prefix-of-k-strings-after-removal/description/) · [LeetCode #3485](https://leetcode.com/problems/longest-common-prefix-of-k-strings-after-removal/description/)。
