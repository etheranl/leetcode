# [245. 最短单词距离 III (Shortest Word Distance III) 🔒](https://leetcode.cn/problems/shortest-word-distance-iii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/shortest-word-distance-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shortest-word-distance-iii/description/) | 源码：[JavaScript](./245%20Shortest%20Word%20Distance%20III.js) · [Go](./245%20Shortest%20Word%20Distance%20III.go) · [Rust](./245%20Shortest%20Word%20Distance%20III.rs)

## 题目描述

<p>给定一个字符串数组&nbsp;<code>wordsDict</code> 和两个字符串 <code>word1</code> 和 <code>word2</code> ，返回这两个单词在列表中出现的最短距离。</p>

<p>注意：<code>word1</code> 和 <code>word2</code>&nbsp;是有可能相同的，并且它们将分别表示为列表中 <strong>两个独立的单词</strong> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>wordsDict = ["practice", "makes", "perfect", "coding", "makes"], word1 = "makes", word2 = "coding"
<strong>输出：</strong>1
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>wordsDict = ["practice", "makes", "perfect", "coding", "makes"], word1 = "makes", word2 = "makes"
<strong>输出：</strong>3
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= wordsDict.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= wordsDict[i].length &lt;= 10</code></li>
	<li><code>wordsDict[i]</code> 由小写英文字母组成</li>
	<li><code>word1</code> 和 <code>word2</code> 都在 <code>wordsDict</code> 中</li>
</ul>

## 解题思路（中文）

### 方法一：分情况讨论

> **思考**
>
> $\textit{word1}$ 可以等于 $\textit{word2}$，此时最短距离是同一单词相邻两次出现的间距；否则仍是两个词最近出现之差。
>
> 分情况维护最近下标：相同则只记上一次出现，不同则分别更新。

我们首先判断 $\textit{word1}$ 和 $\textit{word2}$ 是否相等：

- 如果相等，遍历数组 $\textit{wordsDict}$，找到两个 $\textit{word1}$ 的下标 $i$ 和 $j$，求 $i-j$ 的最小值。
- 如果不相等，遍历数组 $\textit{wordsDict}$，找到 $\textit{word1}$ 和 $\textit{word2}$ 的下标 $i$ 和 $j$，求 $i-j$ 的最小值。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{wordsDict}$ 的长度。

## Solution Explanation (English)

### Solution 1: Case Analysis

> **Thinking**
>
> $\textit{word1}$ may equal $\textit{word2}$, in which case the answer is the gap between consecutive occurrences of that word; otherwise it is the usual two-word gap.
>
> Track the last index accordingly: one pointer when the words coincide, two pointers when they differ.

First, we check whether $\textit{word1}$ and $\textit{word2}$ are equal:

- If they are equal, iterate through the array $\textit{wordsDict}$ to find two indices $i$ and $j$ of $\textit{word1}$, and compute the minimum value of $i-j$.
- If they are not equal, iterate through the array $\textit{wordsDict}$ to find the indices $i$ of $\textit{word1}$ and $j$ of $\textit{word2}$, and compute the minimum value of $i-j$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{wordsDict}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 wordsDict, word1, word2"]) --> A{"word1 等于 word2 ?"}
    A -->|"是"| B["仅记上次位置 prev, 相邻命中更新 i - prev"]
    A -->|"否"| C["分别维护最近下标 i1, i2, 均有效时更新 |i1 - i2|"]
    B --> D["取所有命中间距的最小值"]
    C --> D
    D --> Z(["返回最短单词距离"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[245 Shortest Word Distance III.js](./245%20Shortest%20Word%20Distance%20III.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shortest-word-distance-iii/description/
 */

function shortestWordDistance(wordsDict, word1, word2) {
    let ans = wordsDict.length;
    if (word1 === word2) {
        let j = -1;
        for(let i = 0; i < wordsDict.length; i++){
            if (wordsDict[i] === word1) {
                if (j !== -1) {
                    ans = Math.min(ans, i - j);
                }
                j = i;
            }
        }
    } else {
        let i = -1, j = -1;
        for(let k = 0; k < wordsDict.length; k++){
            if (wordsDict[k] === word1) {
                i = k;
            }
            if (wordsDict[k] === word2) {
                j = k;
            }
            if (i !== -1 && j !== -1) {
                ans = Math.min(ans, Math.abs(i - j));
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[245 Shortest Word Distance III.go](./245%20Shortest%20Word%20Distance%20III.go)

```go
// @desc see:https://leetcode.com/problems/shortest-word-distance-iii/description/

func shortestWordDistance(wordsDict []string, word1 string, word2 string) int {
	ans := len(wordsDict)
	if word1 == word2 {
		j := -1
		for i, w := range wordsDict {
			if w == word1 {
				if j != -1 {
					ans = min(ans, i-j)
				}
				j = i
			}
		}
	} else {
		i, j := -1, -1
		for k, w := range wordsDict {
			if w == word1 {
				i = k
			}
			if w == word2 {
				j = k
			}
			if i != -1 && j != -1 {
				ans = min(ans, abs(i-j))
			}
		}
	}
	return ans
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[245 Shortest Word Distance III.rs](./245%20Shortest%20Word%20Distance%20III.rs)

```rust
// @desc see:https://leetcode.com/problems/shortest-word-distance-iii/description/

use std::collections::HashMap;

impl Solution {
    pub fn shortest_word_distance(words: Vec<String>, word1: String, word2: String) -> i32 {
        let mut hm: HashMap<String, Vec<usize>> = HashMap::new();
        for (i, word) in words.into_iter().enumerate() {
            hm.entry(word).or_default().push(i);
        }
        let mut min = std::usize::MAX;
        let indexes1 = &hm[&word1];
        let indexes2 = &hm[&word2];
        let n1 = indexes1.len();
        let n2 = indexes2.len();
        if word1 == word2 {
            for i in 1..n1 {
                min = min.min(indexes1[i] - indexes1[i - 1]);
            }
        } else {
            let mut i1 = 0;
            let mut i2 = 0;
            while i1 < n1 && i2 < n2 {
                if indexes1[i1] < indexes2[i2] {
                    min = min.min(indexes2[i2] - indexes1[i1]);
                    i1 += 1;
                } else {
                    min = min.min(indexes1[i1] - indexes2[i2]);
                    i2 += 1;
                }
            }
        }
        min as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #245](https://leetcode.cn/problems/shortest-word-distance-iii/description/) · [LeetCode #245](https://leetcode.com/problems/shortest-word-distance-iii/description/)。
