# [2157. 字符串分组 (Groups of Strings)](https://leetcode.cn/problems/groups-of-strings/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`并查集`、`数组`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/groups-of-strings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/groups-of-strings/description/) | 源码：[JavaScript](./2157%20Groups%20of%20Strings.js) · [Go](./2157%20Groups%20of%20Strings.go) · [Rust](./2157%20Groups%20of%20Strings.rs)

## 题目描述

<p>给你一个下标从&nbsp;<strong>0&nbsp;</strong>开始的字符串数组&nbsp;<code>words</code>&nbsp;。每个字符串都只包含 <strong>小写英文字母</strong>&nbsp;。<code>words</code>&nbsp;中任意一个子串中，每个字母都至多只出现一次。</p>

<p>如果通过以下操作之一，我们可以从 <code>s1</code>&nbsp;的字母集合得到 <code>s2</code>&nbsp;的字母集合，那么我们称这两个字符串为 <strong>关联的</strong>&nbsp;：</p>

<ul>
	<li>往&nbsp;<code>s1</code>&nbsp;的字母集合中添加一个字母。</li>
	<li>从&nbsp;<code>s1</code>&nbsp;的字母集合中删去一个字母。</li>
	<li>将 <code>s1</code>&nbsp;中的一个字母替换成另外任意一个字母（也可以替换为这个字母本身）。</li>
</ul>

<p>数组&nbsp;<code>words</code>&nbsp;可以分为一个或者多个无交集的 <strong>组</strong>&nbsp;。如果一个字符串与另一个字符串关联，那么它们应当属于同一个组。</p>

<p>注意，你需要确保分好组后，一个组内的任一字符串与其他组的字符串都不关联。可以证明在这个条件下，分组方案是唯一的。</p>

<p>请你返回一个长度为 <code>2</code>&nbsp;的数组&nbsp;<code>ans</code>&nbsp;：</p>

<ul>
	<li><code>ans[0]</code>&nbsp;是&nbsp;<code>words</code>&nbsp;分组后的&nbsp;<strong>总组数</strong>&nbsp;。</li>
	<li><code>ans[1]</code>&nbsp;是字符串数目最多的组所包含的字符串数目。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>words = ["a","b","ab","cde"]
<b>输出：</b>[2,3]
<b>解释：</b>
- words[0] 可以得到 words[1] （将 'a' 替换为 'b'）和 words[2] （添加 'b'）。所以 words[0] 与 words[1] 和 words[2] 关联。
- words[1] 可以得到 words[0] （将 'b' 替换为 'a'）和 words[2] （添加 'a'）。所以 words[1] 与 words[0] 和 words[2] 关联。
- words[2] 可以得到 words[0] （删去 'b'）和 words[1] （删去 'a'）。所以 words[2] 与 words[0] 和 words[1] 关联。
- words[3] 与 words 中其他字符串都不关联。
所以，words 可以分成 2 个组 ["a","b","ab"] 和 ["cde"] 。最大的组大小为 3 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>words = ["a","ab","abc"]
<b>输出：</b>[1,3]
<strong>解释：</strong>
- words[0] 与 words[1] 关联。
- words[1] 与 words[0] 和 words[2] 关联。
- words[2] 与 words[1] 关联。
由于所有字符串与其他字符串都关联，所以它们全部在同一个组内。
所以最大的组大小为 3 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= words[i].length &lt;= 26</code></li>
	<li><code>words[i]</code>&nbsp;只包含小写英文字母。</li>
	<li><code>words[i]</code> 中每个字母最多只出现一次。</li>
</ul>

## 解题思路（中文）

### 方法一：状态压缩（位运算） + 并查集

> **思考**
>
> 两个单词若能通过加、删或替换一个字母互相得到，则属于同一组。单词可看成 $26$ 位掩码，枚举邻居若按字符串比较则过慢。 $n\le 2\times 10^4$，需把掩码放进并查集。
>
> 每个掩码与「翻转一位」（加或删）以及「先删一位再加另一位」（替换）的掩码合并。相同掩码本身已是一组，计入该组大小。
>
> 扫描全部已出现掩码做合并，维护连通块个数与最大块大小。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Two words are related if one insert, delete, or substitution turns one into the other. Words are 26-bit masks; comparing strings as neighbors is too slow. With $n\le 2\times 10^4$ we union masks.
>
> Union each mask with every one-bit flip (insert/delete) and every “clear one bit, set another” (substitution). Duplicate masks already share a component and inflate its size.
>
> Iterate existing masks, union neighbors, and track the number of components and the largest size.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串数组 words"]) --> A["将每个单词转为 26 位字母掩码并统计各掩码频次"]
    A --> B["枚举去重掩码 mask 及存在的比特位 i"]
    B --> C["删去位 i (异或 bit(i)) 若目标掩码存在则在并查集 union"]
    B --> D["把位 i 替换为缺失位 j 后若存在也在并查集 union"]
    C --> E["汇总连通块总数及含重复词的各块最大规模"]
    D --> E
    E --> Z(["返回 [分组总数, 最大分组大小]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2157 Groups of Strings.js](./2157%20Groups%20of%20Strings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/groups-of-strings/description/
 */

/**
 * @param {string[]} words
 * @return {number[]}
 */
var groupStrings = function(words) {
  const n = words.length;
  const masks = words.map(word => {
    let mask = 0;
    for (let i = 0; i < word.length; i++) {
      mask |= (1 << (word.charCodeAt(i) - 'a'.charCodeAt(0)));
    }
    return mask;
  });
  const uf = new UnionFind(n);
  const maskToIndex = new Map();
  for (let i = 0; i < n; i++) {
    if (maskToIndex.has(masks[i])) {
      uf.union(maskToIndex.get(masks[i]), i);
    } else {
      maskToIndex.set(masks[i], i);
    }
  }
  const processed = new Set();

  for (let i = 0; i < n; i++) {
    const mask = masks[i];
    if (processed.has(mask)) continue;
    processed.add(mask);

    for (let bit = 0; bit < 26; bit++) {
      if ((mask & (1 << bit)) === 0) {
        const newMask = mask | (1 << bit);
        if (maskToIndex.has(newMask)) {
          uf.union(i, maskToIndex.get(newMask));
        }
      }
    }

    for (let bit = 0; bit < 26; bit++) {
      if ((mask & (1 << bit)) !== 0) {
        const newMask = mask & ~(1 << bit);
        if (maskToIndex.has(newMask)) {
          uf.union(i, maskToIndex.get(newMask));
        }
      }
    }

    for (let remove = 0; remove < 26; remove++) {
      if ((mask & (1 << remove)) !== 0) {
        for (let add = 0; add < 26; add++) {
          if ((mask & (1 << add)) === 0) {
            const newMask = (mask & ~(1 << remove)) | (1 << add);
            if (maskToIndex.has(newMask)) {
              uf.union(i, maskToIndex.get(newMask));
            }
          }
        }
      }
    }
  }

  return [uf.count, uf.getMaxSize()];
};

class UnionFind {
  constructor(n) {
    this.parent = Array(n).fill().map((_, i) => i);
    this.rank = Array(n).fill(0);
    this.count = n;
    this.sizes = Array(n).fill(1);
  }

  find(x) {
    if (this.parent[x] !== x) {
      this.parent[x] = this.find(this.parent[x]);
    }
    return this.parent[x];
  }

  union(x, y) {
    const rootX = this.find(x);
    const rootY = this.find(y);

    if (rootX === rootY) return false;

    if (this.rank[rootX] < this.rank[rootY]) {
      this.parent[rootX] = rootY;
      this.sizes[rootY] += this.sizes[rootX];
    } else if (this.rank[rootX] > this.rank[rootY]) {
      this.parent[rootY] = rootX;
      this.sizes[rootX] += this.sizes[rootY];
    } else {
      this.parent[rootY] = rootX;
      this.rank[rootX]++;
      this.sizes[rootX] += this.sizes[rootY];
    }

    this.count--;
    return true;
  }

  getMaxSize() {
    let maxSize = 0;
    for (let i = 0; i < this.parent.length; i++) {
      if (this.parent[i] === i) {
        maxSize = Math.max(maxSize, this.sizes[i]);
      }
    }
    return maxSize;
  }
}
```

### Go

> 源码：[2157 Groups of Strings.go](./2157%20Groups%20of%20Strings.go)

```go
// @desc see:https://leetcode.com/problems/groups-of-strings/description/

func groupStrings(words []string) []int {
	p := map[int]int{}
	size := map[int]int{}
	mx, n := 0, len(words)
	var find func(int) int
	find = func(x int) int {
		if p[x] != x {
			p[x] = find(p[x])
		}
		return p[x]
	}
	union := func(a, b int) {
		if _, ok := p[b]; !ok {
			return
		}
		pa, pb := find(a), find(b)
		if pa == pb {
			return
		}
		p[pa] = pb
		size[pb] += size[pa]
		mx = max(mx, size[pb])
		n--
	}

	for _, word := range words {
		x := 0
		for _, c := range word {
			x |= 1 << (c - 'a')
		}
		p[x] = x
		size[x]++
		mx = max(mx, size[x])
		if size[x] > 1 {
			n--
		}
	}
	for x := range p {
		for i := 0; i < 26; i++ {
			union(x, x^(1<<i))
			if ((x >> i) & 1) != 0 {
				for j := 0; j < 26; j++ {
					if ((x >> j) & 1) == 0 {
						union(x, x^(1<<i)|(1<<j))
					}
				}
			}
		}
	}
	return []int{n, mx}
}
```

### Rust

> 源码：[2157 Groups of Strings.rs](./2157%20Groups%20of%20Strings.rs)

```rust
// @desc see:https://leetcode.com/problems/groups-of-strings/description/

use std::cell::Cell;
use std::collections::hash_map::Entry;
use std::collections::{HashMap, VecDeque};

impl Solution {
    pub fn group_strings(words: Vec<String>) -> Vec<i32> {
        // Build graph.

        let mut nodes = Vec::<(Cell<u16>, Vec<u16>)>::new();
        let mut word_ids = HashMap::<u32, u16>::new();
        let mut buckets = HashMap::<u32, u16>::new();

        for word in words {
            let word = word
                .into_bytes()
                .into_iter()
                .fold(0_u32, |word, c| word | (1 << (c - b'a')));

            match word_ids.entry(word) {
                Entry::Occupied(entry) => *nodes[usize::from(*entry.get())].0.get_mut() += 1,
                Entry::Vacant(entry) => {
                    let word_id = nodes.len() as _;
                    let mut node_neighbors = Vec::with_capacity(word.count_ones() as usize);
                    let mut word_bits = word;

                    while word_bits != 0 {
                        let bit = word_bits.isolate_lowest_one();
                        let group = word ^ bit;

                        match buckets.entry(group) {
                            Entry::Occupied(entry) => {
                                // Link numbers connected by replacing a letter.

                                let sibling = *entry.get();

                                node_neighbors.push(sibling);
                                nodes[usize::from(sibling)].1.push(word_id);
                            }
                            Entry::Vacant(entry) => {
                                entry.insert(word_id);
                            }
                        }

                        word_bits ^= bit;
                    }

                    entry.insert(word_id);
                    nodes.push((Cell::new(1), node_neighbors));
                }
            }
        }

        for (key, lhs) in buckets {
            if let Some(&rhs) = word_ids.get(&key) {
                // Link numbers connected by adding or removing a letter.

                nodes[usize::from(rhs)].1.push(lhs);
                nodes[usize::from(lhs)].1.push(rhs);
            }
        }

        // BFS.

        let mut groups = 0_u32;
        let mut max_group_size = 0_u16;
        let mut queue = VecDeque::new();

        for (count, neighbors) in &nodes {
            let count = count.take();
            let mut neighbors = neighbors;

            if count != 0 {
                groups += 1;

                let mut group_size = count;

                loop {
                    for &neighbor in neighbors {
                        let (neighbor_count, neighbor_neighbors) = &nodes[usize::from(neighbor)];
                        let neighbor_count = neighbor_count.take();

                        if neighbor_count != 0 {
                            group_size += neighbor_count;
                            queue.push_back(neighbor_neighbors);
                        }
                    }

                    if let Some(neighbor_neighbors) = queue.pop_front() {
                        neighbors = neighbor_neighbors;
                    } else {
                        break;
                    }
                }

                max_group_size = max_group_size.max(group_size);
            }
        }

        vec![groups as _, i32::from(max_group_size)]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2157](https://leetcode.cn/problems/groups-of-strings/description/) · [LeetCode #2157](https://leetcode.com/problems/groups-of-strings/description/)。
