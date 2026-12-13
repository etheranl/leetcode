# [3435. 最短公共超序列的字母出现频率 (Frequencies of Shortest Supersequences)](https://leetcode.cn/problems/frequencies-of-shortest-supersequences/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`图`、`拓扑排序`、`数组`、`字符串`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/frequencies-of-shortest-supersequences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/frequencies-of-shortest-supersequences/description/) | 源码：[JavaScript](./3435%20Frequencies%20of%20Shortest%20Supersequences.js) · [Go](./3435%20Frequencies%20of%20Shortest%20Supersequences.go) · [Rust](./3435%20Frequencies%20of%20Shortest%20Supersequences.rs)

## 题目描述

<p>给你一个字符串数组&nbsp;<code>words</code>&nbsp;。请你找到 <code>words</code>&nbsp;所有 <strong>最短公共超序列</strong>&nbsp;，且确保它们互相之间无法通过排列得到。</p>

<p><strong>最短公共超序列</strong>&nbsp;指的是一个字符串，<code>words</code>&nbsp;中所有字符串都是它的子序列，且它的长度 <strong>最短</strong>&nbsp;。</p>

<p>请你返回一个二维整数数组&nbsp;<code>freqs</code>&nbsp;，表示所有的最短公共超序列，其中&nbsp;<code>freqs[i]</code>&nbsp;是一个长度为 26 的数组，它依次表示一个最短公共超序列的所有小写英文字母的出现频率。你可以以任意顺序返回这个频率数组。</p>

<p><strong>排列</strong>&nbsp;指的是一个字符串中所有字母重新安排顺序以后得到的字符串。</p>

<p>一个 <strong>子序列</strong>&nbsp;是从一个字符串中删除一些（也可以不删除）字符后，剩余字符不改变顺序连接得到的 <strong>非空</strong>&nbsp;字符串。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>words = ["ab","ba"]</span></p>

<p><strong>输出：</strong>[[1,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]</p>

<p><b>解释：</b></p>

<p>两个最短公共超序列分别是&nbsp;<code>"aba"</code> 和&nbsp;<code>"bab"</code>&nbsp;。输出分别是两者的字母出现频率。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>words = ["aa","ac"]</span></p>

<p><strong>输出：</strong>[[2,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]</p>

<p><strong>解释：</strong></p>

<p>两个最短公共超序列分别是&nbsp;<code>"aac"</code> 和&nbsp;<code>"aca"</code>&nbsp;。由于它们互为排列，所以只保留&nbsp;<code>"aac"</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>words = </span>["aa","bb","cc"]</p>

<p><strong>输出：</strong>[[2,2,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]</p>

<p><strong>解释：</strong></p>

<p><code>"aabbcc"</code>&nbsp;和它所有的排列都是最短公共超序列。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 256</code></li>
	<li><code>words[i].length == 2</code></li>
	<li><code>words</code>&nbsp;中所有字符串由不超过 16 个互不相同的小写英文字母组成。</li>
	<li><code>words</code>&nbsp;中的字符串互不相同。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每个 $\textit{words}[i]$ 长为 $2$，字母不超过 $16$ 种。最短公共超序列的字母频次由「每个字母出现 $1$ 次还是 $2$ 次」决定，并要覆盖所有长度为 $2$ 的约束。
>
> 把字母看成点、二字串看成有向边。若图有环，环上字母在超序列中必须出现两次；无环则一次即可，长度由最长链决定。
>
> 对至多 $16$ 个点枚举哪些点取两次（或枚举补成 DAG 的反馈点集），用拓扑或 Floyd 检查剩余图是否为 DAG，收集所有最短方案的频次数组。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each word has length $2$ and uses at most $16$ letters. A shortest common supersequence's frequencies are $1$ or $2$ per letter and must cover every length-$2$ constraint.
>
> Letters are vertices and words are directed edges. Letters on a cycle must appear twice; on a DAG once is enough and the length follows the longest chain.
>
> With at most $16$ vertices we enumerate which letters are doubled (a feedback vertex set), check that the rest is a DAG, and collect frequency arrays of all shortest supersequences.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二字串数组 words"]) --> A["映射字符为点，二字串为有向边"]
    A --> B["枚举出现 2 次的字符子集 mask"]
    B --> C["删除 mask 中的点，检查剩余图是否为 DAG"]
    C --> D{"是否为无环图?"}
    D -->|"是"| E["更新最小长度并收集对应频次数组"]
    D -->|"否"| B
    E --> B
    B -->|"枚举完成"| Z(["去重并返回所有最短频次方案"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3435 Frequencies of Shortest Supersequences.js](./3435%20Frequencies%20of%20Shortest%20Supersequences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/frequencies-of-shortest-supersequences/description/
 */

/**
 * @param {string[]} words
 * @return {number[][]}
 */
var supersequences = function(words) {
    const charToInt = new Int32Array(26).fill(-1);
    const intToChar = new Int32Array(16);
    let k = 0;
    const getId = (ch) => {
        const c = ch.charCodeAt(0) - 97;
        if (charToInt[c] === -1) {
            intToChar[k] = c;
            charToInt[c] = k++;
        }
        return charToInt[c];
    };

    const inMask = new Int32Array(16);
    let must2 = 0;
    for (const w of words) {
        const u = getId(w[0]);
        const v = getId(w[1]);
        if (u === v) {
            must2 |= 1 << u;
        } else {
            inMask[v] |= 1 << u;
        }
    }

    const total = 1 << k;
    const full = total - 1;
    const popcnt = new Uint8Array(total);
    for (let i = 1; i < total; i++) {
        popcnt[i] = popcnt[i >> 1] + (i & 1);
    }

    let bestPop = k + 1;
    let bestMasks = [];
    for (let mask = 0; mask < total; mask++) {
        if ((mask & must2) !== must2) continue;
        const pc = popcnt[mask];
        if (pc > bestPop) continue;

        let rem = full ^ mask;
        let changed = true;
        while (rem !== 0 && changed) {
            changed = false;
            let tmp = rem;
            while (tmp !== 0) {
                const bit = tmp & -tmp;
                const u = 31 - Math.clz32(bit);
                if ((inMask[u] & rem) === 0) {
                    rem ^= bit;
                    changed = true;
                }
                tmp ^= bit;
            }
        }
        if (rem !== 0) continue;

        if (pc < bestPop) {
            bestPop = pc;
            bestMasks = [mask];
        } else {
            bestMasks.push(mask);
        }
    }

    const result = [];
    for (const mask of bestMasks) {
        const freq = new Array(26).fill(0);
        for (let i = 0; i < k; i++) {
            freq[intToChar[i]] = (mask & (1 << i)) ? 2 : 1;
        }
        result.push(freq);
    }
    return result;
};
```

### Go

> 源码：[3435 Frequencies of Shortest Supersequences.go](./3435%20Frequencies%20of%20Shortest%20Supersequences.go)

```go
// @desc see:https://leetcode.com/problems/frequencies-of-shortest-supersequences/description/

import (
	"math/bits"
)
func supersequences(words []string) [][]int {
	// 收集有哪些字母，同时建图
	all, mask2 := 0, 0
	g := [26][]int{}
	for _, s := range words {
		x, y := int(s[0]-'a'), int(s[1]-'a')
		all |= 1<<x | 1<<y
		if x == y {
			mask2 |= 1 << x
		}
		g[x] = append(g[x], y)
	}

	// 判断是否有环
	hasCycle := func(sub int) bool {
		color := [26]int8{}
		var dfs func(int) bool
		dfs = func(x int) bool {
			color[x] = 1
			for _, y := range g[x] {
				// 只遍历在 sub 中的字母
				if sub>>y&1 == 0 {
					continue
				}
				if color[y] == 1 || color[y] == 0 && dfs(y) {
					return true
				}
			}
			color[x] = 2
			return false
		}
		for i, c := range color {
			// 只遍历在 sub 中的字母
			if c == 0 && sub>>i&1 > 0 && dfs(i) {
				return true
			}
		}
		return false
	}

	set := map[int]struct{}{}
	maxSize := 0
	mask1 := all ^ mask2
	// 枚举 mask1 的所有子集 sub
	for sub, ok := mask1, true; ok; ok = sub != mask1 {
		size := bits.OnesCount(uint(sub))
		// 剪枝：如果 size < maxSize 就不需要判断了
		if size >= maxSize && !hasCycle(sub) {
			if size > maxSize {
				maxSize = size
				clear(set)
			}
			set[sub] = struct{}{}
		}
		sub = (sub - 1) & mask1
	}

	ans := make([][]int, 0, len(set)) // 预分配空间
	for sub := range set {
		cnt := make([]int, 26)
		for i := range cnt {
			cnt[i] = all>>i&1 + (all^sub)>>i&1
		}
		ans = append(ans, cnt)
	}
	return ans
}

func supersequences2(words []string) (ans [][]int) {
	// 收集有哪些字母，同时建图
	all := 0
	g := [26][]int{}
	for _, s := range words {
		x, y := int(s[0]-'a'), int(s[1]-'a')
		all |= 1<<x | 1<<y
		g[x] = append(g[x], y)
	}

	// 判断是否有环
	hasCycle := func(sub int) bool {
		color := [26]int8{}
		var dfs func(int) bool
		dfs = func(x int) bool {
			color[x] = 1
			for _, y := range g[x] {
				// 只遍历不在 sub 中的字母
				if sub>>y&1 > 0 {
					continue
				}
				if color[y] == 1 || color[y] == 0 && dfs(y) {
					return true
				}
			}
			color[x] = 2
			return false
		}
		for i, c := range color {
			// 只遍历不在 sub 中的字母
			if c == 0 && sub>>i&1 == 0 && dfs(i) {
				return true
			}
		}
		return false
	}

	// 快速跳转到下一个要枚举的字母
	nxt := [27]int{26: 26}
	for i := 25; i >= 0; i-- {
		if all>>i&1 > 0 {
			nxt[i] = i
		} else {
			nxt[i] = nxt[i+1]
		}
	}

	type pair struct{ i, sub int }
	q := []pair{{nxt[0], 0}}
	for {
		for _, p := range q {
			if !hasCycle(p.sub) {
				cnt := make([]int, 26)
				for i := range cnt {
					cnt[i] = all>>i&1 + p.sub>>i&1
				}
				ans = append(ans, cnt)
			}
		}
		if ans != nil {
			return
		}
		tmp := q
		q = nil
		for _, p := range tmp {
			for j := p.i; j < 26; j = nxt[j+1] {
				q = append(q, pair{nxt[j+1], p.sub | 1<<j})
			}
		}
	}
}
```

### Rust

> 源码：[3435 Frequencies of Shortest Supersequences.rs](./3435%20Frequencies%20of%20Shortest%20Supersequences.rs)

```rust
// @desc see:https://leetcode.com/problems/frequencies-of-shortest-supersequences/description/

use std::collections::HashSet;

impl Solution {
    pub fn supersequences(words: Vec<String>) -> Vec<Vec<i32>> {
        let mut all = 0u32;
        let mut mask2 = 0u32;
        let mut g: [Vec<usize>; 26] = std::array::from_fn(|_| Vec::new());

        for s in &words {
            let b = s.as_bytes();
            let x = (b[0] - b'a') as usize;
            let y = (b[1] - b'a') as usize;
            all |= (1 << x) | (1 << y);
            if x == y {
                mask2 |= 1 << x;
            }
            g[x].push(y);
        }

        fn dfs(x: usize, sub: u32, g: &[Vec<usize>; 26], color: &mut [u8; 26]) -> bool {
            color[x] = 1;
            for &y in &g[x] {
                if (sub >> y) & 1 == 0 {
                    continue;
                }
                if color[y] == 1 || (color[y] == 0 && dfs(y, sub, g, color)) {
                    return true;
                }
            }
            color[x] = 2;
            false
        }

        let has_cycle = |sub: u32| -> bool {
            let mut color = [0u8; 26];
            for i in 0..26 {
                if color[i] == 0 && (sub >> i) & 1 != 0 && dfs(i, sub, &g, &mut color) {
                    return true;
                }
            }
            false
        };

        let mut set = HashSet::new();
        let mut max_size = 0u32;
        let mask1 = all ^ mask2;
        let mut sub = mask1;
        loop {
            let size = sub.count_ones();
            if size >= max_size && !has_cycle(sub) {
                if size > max_size {
                    max_size = size;
                    set.clear();
                }
                set.insert(sub);
            }
            if sub == 0 {
                break;
            }
            sub = (sub - 1) & mask1;
        }

        set.into_iter()
            .map(|sub| {
                (0..26)
                    .map(|i| (((all >> i) & 1) + (((all ^ sub) >> i) & 1)) as i32)
                    .collect()
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3435](https://leetcode.cn/problems/frequencies-of-shortest-supersequences/description/) · [LeetCode #3435](https://leetcode.com/problems/frequencies-of-shortest-supersequences/description/)。
