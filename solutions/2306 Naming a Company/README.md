# [2306. 公司命名 (Naming a Company)](https://leetcode.cn/problems/naming-a-company/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`哈希表`、`字符串`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/naming-a-company/description/) · [LeetCode 英文题面](https://leetcode.com/problems/naming-a-company/description/) | 源码：[JavaScript](./2306%20Naming%20a%20Company.js) · [Go](./2306%20Naming%20a%20Company.go) · [Rust](./2306%20Naming%20a%20Company.rs)

## 题目描述

<p>给你一个字符串数组 <code>ideas</code> 表示在公司命名过程中使用的名字列表。公司命名流程如下：</p>

<ol>
	<li>从 <code>ideas</code> 中选择 2 个 <strong>不同</strong> 名字，称为 <code>idea<sub>A</sub></code> 和 <code>idea<sub>B</sub></code> 。</li>
	<li>交换 <code>idea<sub>A</sub></code> 和 <code>idea<sub>B</sub></code> 的首字母。</li>
	<li>如果得到的两个新名字 <strong>都</strong> 不在 <code>ideas</code> 中，那么 <code>idea<sub>A</sub> idea<sub>B</sub></code>（<strong>串联</strong> <code>idea<sub>A</sub></code> 和 <code>idea<sub>B</sub></code> ，中间用一个空格分隔）是一个有效的公司名字。</li>
	<li>否则，不是一个有效的名字。</li>
</ol>

<p>返回 <strong>不同</strong> 且有效的公司名字的数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>ideas = ["coffee","donuts","time","toffee"]
<strong>输出：</strong>6
<strong>解释：</strong>下面列出一些有效的选择方案：
- ("coffee", "donuts")：对应的公司名字是 "doffee conuts" 。
- ("donuts", "coffee")：对应的公司名字是 "conuts doffee" 。
- ("donuts", "time")：对应的公司名字是 "tonuts dime" 。
- ("donuts", "toffee")：对应的公司名字是 "tonuts doffee" 。
- ("time", "donuts")：对应的公司名字是 "dime tonuts" 。
- ("toffee", "donuts")：对应的公司名字是 "doffee tonuts" 。
因此，总共有 6 个不同的公司名字。

下面列出一些无效的选择方案：
- ("coffee", "time")：在原数组中存在交换后形成的名字 "toffee" 。
- ("time", "toffee")：在原数组中存在交换后形成的两个名字。
- ("coffee", "toffee")：在原数组中存在交换后形成的两个名字。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>ideas = ["lack","back"]
<strong>输出：</strong>0
<strong>解释：</strong>不存在有效的选择方案。因此，返回 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= ideas.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= ideas[i].length &lt;= 10</code></li>
	<li><code>ideas[i]</code> 由小写英文字母组成</li>
	<li><code>ideas</code> 中的所有字符串 <strong>互不相同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：枚举计数

> **思考**
>
> 合法公司名由两个不同想法互换首字母得到，且互换后两串均不在原集合中。两两配对需 $O(n^2)$， $n \le 5 \times 10^4$ 不可行。
>
> 首字母只有 $26$ 种，后缀是否冲突决定一对能否互换。用集合判重后，统计「以字母 $i$ 开头、换成 $j$ 后不在集合中」的个数 $f[i][j]$。再次遍历时，一个义项换成 $j$ 合法，则它可与 $f[j][i]$ 个对方配对，从而在线性于 $n|\Sigma|$ 的时间内计数。

我们定义 $f[i][j]$ 表示 $\textit{ideas}$ 中以第 $i$ 个字母开头，替换为第 $j$ 个字母后，不在 $\textit{ideas}$ 中的字符串的个数。初始时 $f[i][j] = 0$。另外，用一个哈希表 $s$ 记录 $\textit{ideas}$ 中的字符串，方便我们快速判断某个字符串是否在 $\textit{ideas}$ 中。

接下来，我们遍历 $\textit{ideas}$ 中字符串，对于当前遍历到的字符串 $v$，我们枚举替换后的第一个字母 $j$，如果 $v$ 替换后的字符串不在 $\textit{ideas}$ 中，那么我们就更新 $f[i][j] = f[i][j] + 1$。

最后，我们再次遍历 $\textit{ideas}$ 中字符串，对于当前遍历到的字符串 $v$，我们枚举替换后的第一个字母 $j$，如果 $v$ 替换后的字符串不在 $\textit{ideas}$ 中，那么我们就更新答案 $\textit{ans} = \textit{ans} + f[j][i]$。

最终答案即为 $\textit{ans}$。

时间复杂度 $O(nm|\Sigma|)$，空间复杂度 $O(|\Sigma|^2)$。其中 $n$ 和 $m$ 分别是 $\textit{ideas}$ 中字符串的个数和字符串的最大长度，而 $|\Sigma|$ 是字符串中出现的字符集，本题中 $|\Sigma| \leq 26$。

## Solution Explanation (English)

### Solution 1: Enumeration and Counting

> **Thinking**
>
> A valid name swaps the first letters of two distinct ideas, and both results must be absent from the original set. Pairwise checks are $O(n^2)$ and fail for $n \le 5 \times 10^4$.
>
> There are only $26$ first letters; whether suffixes collide decides a swap. After storing ideas in a set, count $f[i][j]$: strings starting with letter $i$ whose first letter can become $j$ without hitting the set. A second pass adds $f[j][i]$ for each idea that may swap to $j$, counting pairs in $O(n|\Sigma|)$ time.

We define $f[i][j]$ to represent the number of strings in $\textit{ideas}$ that start with the $i$-th letter and, when replaced with the $j$-th letter, do not exist in $\textit{ideas}$. Initially, $f[i][j] = 0$. Additionally, we use a hash table $s$ to record the strings in $\textit{ideas}$, allowing us to quickly determine whether a string is in $\textit{ideas}$.

Next, we traverse the strings in $\textit{ideas}$. For the current string $v$, we enumerate the first letter $j$ after replacement. If the string obtained by replacing $v$ is not in $\textit{ideas}$, we update $f[i][j] = f[i][j] + 1$.

Finally, we traverse the strings in $\textit{ideas}$ again. For the current string $v$, we enumerate the first letter $j$ after replacement. If the string obtained by replacing $v$ is not in $\textit{ideas}$, we update the answer $\textit{ans} = \textit{ans} + f[j][i]$.

The final answer is $\textit{ans}$.

The time complexity is $O(nm|\Sigma|)$, and the space complexity is $O(|\Sigma|^2)$, where $n$ and $m$ are the number of strings in $\textit{ideas}$ and the maximum length of the strings, respectively, and $|\Sigma|$ is the character set of the strings, with $|\Sigma| \leq 26$ in this problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入候选词数组 ideas"]) --> A["按首字母分 26 组并各自保存后缀 Set"]
    A --> B["两层枚举首字母对 (i, j)"]
    B --> C["统计两组后缀交集大小 common"]
    C --> D["累加 2 × (|组i| - common) × (|组j| - common)"]
    D --> B
    B -->|"枚举结束"| Z(["返回合法公司命名总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2306 Naming a Company.js](./2306%20Naming%20a%20Company.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/naming-a-company/description/
 */

/**
 * @param {string[]} ideas
 * @return {number}
 */
var distinctNames = function(ideas) {
  const groups = Array.from({ length: 26 }, () => new Set());
  let result = 0;

  for (const idea of ideas) {
    groups[idea.charCodeAt(0) - 97].add(idea.slice(1));
  }

  for (let i = 0; i < 25; i++) {
    for (let j = i + 1; j < 26; j++) {
      const mutualCount = [...groups[i]].filter(suffix => groups[j].has(suffix)).length;
      result += 2 * (groups[i].size - mutualCount) * (groups[j].size - mutualCount);
    }
  }

  return result;
};
```

### Go

> 源码：[2306 Naming a Company.go](./2306%20Naming%20a%20Company.go)

```go
// @desc see:https://leetcode.com/problems/naming-a-company/description/

func distinctNames(ideas []string) (ans int64) {
	s := map[string]bool{}
	for _, v := range ideas {
		s[v] = true
	}
	f := [26][26]int{}
	for _, v := range ideas {
		i := int(v[0] - 'a')
		t := []byte(v)
		for j := 0; j < 26; j++ {
			t[0] = 'a' + byte(j)
			if !s[string(t)] {
				f[i][j]++
			}
		}
	}

	for _, v := range ideas {
		i := int(v[0] - 'a')
		t := []byte(v)
		for j := 0; j < 26; j++ {
			t[0] = 'a' + byte(j)
			if !s[string(t)] {
				ans += int64(f[j][i])
			}
		}
	}
	return
}
```

### Rust

> 源码：[2306 Naming a Company.rs](./2306%20Naming%20a%20Company.rs)

```rust
// @desc see:https://leetcode.com/problems/naming-a-company/description/

use std::collections::HashSet;

impl Solution {
    pub fn distinct_names(ideas: Vec<String>) -> i64 {
        let mut groups = [(); 26].map(|()| HashSet::<u64>::new());

        for idea in ideas {
            let mut iter = idea.bytes();
            let prefix = usize::from(iter.next().unwrap());
            let suffix = iter.fold(0, |result, c| (result << 7) | u64::from(c));

            groups[prefix - usize::from(b'a')].insert(suffix);
        }

        let mut result = 0;
        let mut iter = groups.iter();

        while let Some(left) = iter.next() {
            if !left.is_empty() {
                iter.clone().for_each(|right| {
                    let intersections = left.intersection(right).count();

                    result += (left.len() - intersections) * (right.len() - intersections);
                });
            }
        }

        (result * 2) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2306](https://leetcode.cn/problems/naming-a-company/description/) · [LeetCode #2306](https://leetcode.com/problems/naming-a-company/description/)。
