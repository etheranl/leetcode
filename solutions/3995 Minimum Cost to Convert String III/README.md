# [3995. 转换字符串的最小成本 III (Minimum Cost to Convert String III)](https://leetcode.cn/problems/minimum-cost-to-convert-string-iii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-to-convert-string-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-to-convert-string-iii/description/) | 源码：[JavaScript](./3995%20Minimum%20Cost%20to%20Convert%20String%20III.js) · [Go](./3995%20Minimum%20Cost%20to%20Convert%20String%20III.go) · [Rust](./3995%20Minimum%20Cost%20to%20Convert%20String%20III.rs)

## 题目描述

<p>给你两个字符串 <code>source</code> 和 <code>target</code>。</p>

<p>同时给你一个二维字符串数组 <code>rules</code>，其中 <code>rules[i] = [pattern<sub>i</sub>, replacement<sub>i</sub>]</code>，以及一个整数数组 <code>costs</code>，其中 <code>costs[i]</code> 是应用 <code>rules[i]</code> 的基本成本。两个数组长度相同。此外，<code>pattern<sub>i</sub></code> 和 <code>replacement<sub>i</sub></code> 的长度也相同。</p>

<p>你可以 <strong>任意</strong> 次数地应用 <strong>任意</strong> 规则。每次应用规则 <code>rule[i]</code> 的过程如下：</p>

<ul>
	<li>选择当前字符串的一个下标 <code>l</code>，使得从 <code>l</code> 到 <code>l + pattern<sub>i</sub>.length - 1</code> 的位置范围存在于当前字符串中，并且这些位置中 <strong>没有</strong> 任何一个在之前的规则应用中被使用过。</li>
	<li>对于 <code>pattern<sub>i</sub></code>&nbsp;每个下标 <code>j</code>，字符 <code>pattern<sub>i</sub>[j]</code> 必须 <strong>等于</strong>&nbsp;当前字符串位置 <code>l + j</code> 处的字符，或者是 <code>'*'</code>。</li>
	<li>将该范围内的字符替换为 <code>replacement<sub>i</sub></code>。替换内容将 <strong>完全</strong> 按照给定的使用，且不包含通配符。</li>
	<li>这次规则应用的成本是 <code>costs[i]</code> <strong>加上</strong> <code>pattern<sub>i</sub></code> 中 <code>'*'</code> 字符的数量。</li>
	<li>一旦某个字符位置在某次规则应用中被使用，它就 <strong>不能</strong> 在 <strong>后续</strong> 的任何规则应用中被再次使用。</li>
</ul>

<p>因为每个 <code>pattern<sub>i</sub></code> 和 <code>replacement<sub>i</sub></code> 的长度都相同，所以在每次规则应用之后，字符的位置都会保留。</p>

<p>返回将 <code>source</code> 转换为 <code>target</code> 所需的 <strong>最小</strong> 总成本。如果无法完成转换，则返回 -1。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">source = "hello", target = "world", rules = [["he","wo"],["llo","rld"]], costs = [3,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">7</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>应用 <code>rules[0]</code>，将 <code>"he"</code> 替换为 <code>"wo"</code>，成本为 3，字符串变为 <code>"wollo"</code>。</li>
	<li>应用 <code>rules[1]</code>，将 <code>"llo"</code> 替换为 <code>"rld"</code>，成本为 4，字符串变为 <code>"world"</code>。</li>
	<li>总成本为 <code>3 + 4 = 7</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">source = "cat", target = "dog", rules = [["c*t","dog"]], costs = [2]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>应用 <code>rules[0]</code> 将 <code>"cat"</code> 替换为 <code>"dog"</code>。通配符 <code>'*'</code> 匹配 <code>'a'</code>，在基本成本 2 的基础上增加 1。</li>
	<li>总成本为 <code>2 + 1 = 3</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">source = "test", target = "next", rules = [["*e*t","next"]], costs = [4]</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>应用 <code>rules[0]</code> 将 <code>"test"</code> 替换为 <code>"next"</code>。第一个通配符匹配 <code>'t'</code>，第二个通配符匹配 <code>'s'</code>，在基本成本 4 的基础上增加 2。</li>
	<li>总成本为 <code>4 + 2 = 6</code>。</li>
</ul>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">source = "ab", target = "bc", rules = [["a*","bd"]], costs = [9]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>没有任何规则应用序列可以将 <code>source</code> 转换为 <code>target</code>，因此答案是 -1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= source.length, target.length &lt;= 5000</code></li>
	<li><code>source</code> 和 <code>target</code> 仅由小写英文字母组成。</li>
	<li><code>1 &lt;= rules.length == costs.length &lt;= 200</code></li>
	<li><code>rules[i] = [pattern<sub>i</sub>, replacement<sub>i</sub>]</code></li>
	<li><code>1 &lt;= pattern<sub>i</sub>.length == replacement<sub>i</sub>.length &lt;= 20</code></li>
	<li><code>pattern<sub>i</sub></code> 至少包含一个小写英文字母，且最多包含 5 个 <code>'*'</code> 字符。</li>
	<li><code>replacement<sub>i</sub></code> 仅包含小写英文字母。</li>
	<li><code>1 &lt;= costs[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 规则覆盖一段且位置不可再用，因此是把 $\textit{source}$ 划分成若干互不重叠的匹配段，每段用一条规则变成 $\textit{target}$ 的对应段。通配符 `*` 增加额外费用。
>
> 对每个起点预处理能覆盖到的规则，再在下标上做最短路：从 $i$ 连向 $i+|\textit{pattern}|$，边权为规则费用加星号个数，仅当模式匹配且替换结果等于目标子串。
>
> 仓库中该题尚无实现代码，思考止于「下标最短路拼接规则」。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A rule covers a slice and used positions cannot be reused, so $\textit{source}$ is partitioned into disjoint matches, each rewritten into the corresponding slice of $\textit{target}$. Each `*` adds one to the cost.
>
> From every index, precompute applicable rules and run a shortest path on indices: an edge $i\to i+|\textit{pattern}|$ has weight equal to the rule cost plus the number of stars, and exists only when the pattern matches and the replacement equals the target slice.
>
> This directory has no implemented solution yet; the walkthrough stops at that index shortest path.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 source, target, rules, costs"]) --> A["按替换串首字母将规则与含星号费用分桶"]
    A --> B["初始化 dp[0] = 0, 其余为 INF"]
    B --> C{"枚举起始下标 i?"}
    C -->|"否"| Z(["若 dp[n] = INF 返回 -1, 否则返回 dp[n]"])
    C -->|"是"| D["若两串字符相同则松弛 dp[i + 1]"]
    D --> E["遍历 target[i] 桶内规则, 校验模式与替换串匹配"]
    E --> F["匹配成功则更新 dp[i + len] 最小值"]
    F --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3995 Minimum Cost to Convert String III.js](./3995%20Minimum%20Cost%20to%20Convert%20String%20III.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-convert-string-iii/description/
 */

/**
 * @param {string} source
 * @param {string} target
 * @param {string[][]} rules
 * @param {number[]} costs
 * @return {number}
 */
var minCost = function(source, target, rules, costs) {
    const n = source.length;
    const INF = 1e9;
    const byFirst = Array.from({ length: 26 }, () => []);
    for (let j = 0; j < rules.length; j++) {
        const p = rules[j][0];
        const r = rules[j][1];
        let c = costs[j];
        for (let k = 0; k < p.length; k++) {
            if (p.charCodeAt(k) === 42) c++;
        }
        byFirst[r.charCodeAt(0) - 97].push([p, r, c]);
    }

    const dp = new Int32Array(n + 1);
    dp.fill(INF);
    dp[0] = 0;
    for (let i = 0; i < n; i++) {
        const cur = dp[i];
        if (cur === INF) continue;
        if (source.charCodeAt(i) === target.charCodeAt(i) && cur < dp[i + 1]) {
            dp[i + 1] = cur;
        }
        const bucket = byFirst[target.charCodeAt(i) - 97];
        for (let b = 0; b < bucket.length; b++) {
            const rule = bucket[b];
            const p = rule[0];
            const r = rule[1];
            const len = p.length;
            if (i + len > n) continue;
            const nextCost = cur + rule[2];
            if (nextCost >= dp[i + len]) continue;
            let ok = true;
            for (let k = 0; k < len; k++) {
                if (r.charCodeAt(k) !== target.charCodeAt(i + k)) {
                    ok = false;
                    break;
                }
                const pc = p.charCodeAt(k);
                if (pc !== 42 && pc !== source.charCodeAt(i + k)) {
                    ok = false;
                    break;
                }
            }
            if (ok) {
                dp[i + len] = nextCost;
            }
        }
    }
    return dp[n] === INF ? -1 : dp[n];
};
```

### Go

> 源码：[3995 Minimum Cost to Convert String III.go](./3995%20Minimum%20Cost%20to%20Convert%20String%20III.go)

```go
// @desc see:https://leetcode.com/problems/minimum-cost-to-convert-string-iii/description/

import "math"

func minCost(source string, target string, rules [][]string, costs []int) int {
	n := len(source)
	const inf = math.MaxInt
	type rule struct {
		p, r string
		cost int
	}
	byFirst := make([][]rule, 26)
	for j := 0; j < len(rules); j++ {
		p := rules[j][0]
		r := rules[j][1]
		c := costs[j]
		for k := 0; k < len(p); k++ {
			if p[k] == '*' {
				c++
			}
		}
		idx := r[0] - 'a'
		byFirst[idx] = append(byFirst[idx], rule{p: p, r: r, cost: c})
	}

	dp := make([]int, n+1)
	for i := range dp {
		dp[i] = inf
	}
	dp[0] = 0
	for i := 0; i < n; i++ {
		cur := dp[i]
		if cur == inf {
			continue
		}
		if source[i] == target[i] && cur < dp[i+1] {
			dp[i+1] = cur
		}
		bucket := byFirst[target[i]-'a']
		for _, rl := range bucket {
			length := len(rl.p)
			if i+length > n {
				continue
			}
			nextCost := cur + rl.cost
			if nextCost >= dp[i+length] {
				continue
			}
			ok := true
			for k := 0; k < length; k++ {
				if rl.r[k] != target[i+k] {
					ok = false
					break
				}
				pc := rl.p[k]
				if pc != '*' && pc != source[i+k] {
					ok = false
					break
				}
			}
			if ok {
				dp[i+length] = nextCost
			}
		}
	}
	if dp[n] == inf {
		return -1
	}
	return dp[n]
}
```

### Rust

> 源码：[3995 Minimum Cost to Convert String III.rs](./3995%20Minimum%20Cost%20to%20Convert%20String%20III.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-cost-to-convert-string-iii/description/

impl Solution {
    pub fn min_cost(source: String, target: String, rules: Vec<Vec<String>>, costs: Vec<i32>) -> i32 {
        const INF: i64 = i64::MAX / 4;
        let src = source.as_bytes();
        let tgt = target.as_bytes();
        let n = src.len();

        let mut by_first: Vec<Vec<(&[u8], &[u8], i64)>> = vec![Vec::new(); 26];
        for (rule, &cost) in rules.iter().zip(costs.iter()) {
            let p = rule[0].as_bytes();
            let r = rule[1].as_bytes();
            let c = cost as i64 + p.iter().filter(|&&b| b == b'*').count() as i64;
            by_first[(r[0] - b'a') as usize].push((p, r, c));
        }

        let mut dp = vec![INF; n + 1];
        dp[0] = 0;
        for i in 0..n {
            let cur = dp[i];
            if cur >= INF {
                continue;
            }
            if src[i] == tgt[i] && cur < dp[i + 1] {
                dp[i + 1] = cur;
            }
            for &(p, r, c) in &by_first[(tgt[i] - b'a') as usize] {
                let len = p.len();
                if i + len > n {
                    continue;
                }
                let next_cost = cur + c;
                if next_cost >= dp[i + len] {
                    continue;
                }
                if r == &tgt[i..i + len]
                    && p.iter()
                        .zip(&src[i..i + len])
                        .all(|(&pc, &sc)| pc == b'*' || pc == sc)
                {
                    dp[i + len] = next_cost;
                }
            }
        }

        if dp[n] >= INF {
            -1
        } else {
            dp[n] as i32
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3995](https://leetcode.cn/problems/minimum-cost-to-convert-string-iii/description/) · [LeetCode #3995](https://leetcode.com/problems/minimum-cost-to-convert-string-iii/description/)。
