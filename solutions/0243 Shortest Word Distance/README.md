# [243. 最短单词距离 (Shortest Word Distance) 🔒](https://leetcode.cn/problems/shortest-word-distance/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/shortest-word-distance/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shortest-word-distance/description/) | 源码：[JavaScript](./243%20Shortest%20Word%20Distance.js) · [Go](./243%20Shortest%20Word%20Distance.go) · [Rust](./243%20Shortest%20Word%20Distance.rs)

## 题目描述

<p>给定一个字符串数组&nbsp;<code>wordDict</code>&nbsp;和两个已经存在于该数组中的不同的字符串&nbsp;<code>word1</code> 和 <code>word2</code> 。返回列表中这两个单词之间的最短距离。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> wordsDict = ["practice", "makes", "perfect", "coding", "makes"], word1 = "coding", word2 = "practice"
<strong>输出:</strong> 3
</pre>

<p><strong>示例&nbsp;2:</strong></p>

<pre>
<strong>输入:</strong> wordsDict = ["practice", "makes", "perfect", "coding", "makes"], word1 = "makes", word2 = "coding"
<strong>输出:</strong> 1</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong><meta charset="UTF-8" /></p>

<ul>
	<li><code>1 &lt;= wordsDict.length &lt;= 3 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= wordsDict[i].length &lt;= 10</code></li>
	<li><code>wordsDict[i]</code>&nbsp;由小写英文字母组成</li>
	<li><code>word1</code>&nbsp;和&nbsp;<code>word2</code>&nbsp;在&nbsp;<code>wordsDict</code> 中</li>
	<li><code>word1 != word2</code></li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> $\textit{word1}\neq \textit{word2}$，最短距离是它们最近一次出现下标之差。记下各自最近位置，扫描时更新最小值即可。

遍历数组 `wordsDict`，找到 $\textit{word1}$ 和 $\textit{word2}$ 的下标 $i$ 和 $j$，求 $i-j$ 的最小值。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{wordsDict}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $\textit{word1}\neq \textit{word2}$, so the shortest distance is the gap between their latest indices. Track those two positions and update the minimum as we scan.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 wordsDict, word1, word2"]) --> A["初始化下标 i1 = -1, i2 = -1, ans = +∞"]
    A --> B["遍历数组第 i 个单词 w"]
    B --> C{"w 匹配 word1 或 word2 ?"}
    C -->|"匹配 word1"| D["更新 i1 = i"]
    C -->|"匹配 word2"| E["更新 i2 = i"]
    D --> F{"i1 与 i2 均已有效?"}
    E --> F
    F -->|"是"| G["更新 ans = min(ans, |i1 - i2|)"]
    G --> B
    B --> Z(["遍历结束返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[243 Shortest Word Distance.js](./243%20Shortest%20Word%20Distance.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shortest-word-distance/description/
 */

/**
 * @param {string[]} wordsDict
 * @param {string} word1
 * @param {string} word2
 * @return {number}
 */
var shortestDistance = function(wordsDict, word1, word2) {
  let result = Infinity;
  let index1 = -1;
  let index2 = -1;

  for (let i = 0; i < wordsDict.length; i++) {
    if (wordsDict[i] === word1) {
      index1 = i;
      if (index2 !== -1) {
        result = Math.min(result, index1 - index2);
      }
    } else if (wordsDict[i] === word2) {
      index2 = i;
      if (index1 !== -1) {
        result = Math.min(result, index2 - index1);
      }
    }
  }

  return result;
};
```

### Go

> 源码：[243 Shortest Word Distance.go](./243%20Shortest%20Word%20Distance.go)

```go
// @desc see:https://leetcode.com/problems/shortest-word-distance/description/

func shortestDistance(wordsDict []string, word1 string, word2 string) int {
	ans := 0x3f3f3f3f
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

> 源码：[243 Shortest Word Distance.rs](./243%20Shortest%20Word%20Distance.rs)

```rust
// @desc see:https://leetcode.com/problems/shortest-word-distance/description/

use std::collections::HashMap;
use std::i32;

impl Solution {
    pub fn shortest_distance(words: Vec<String>, word1: String, word2: String) -> i32 {
        let mut pos: HashMap<String, Vec<i32>> = HashMap::new();
        let mut min = i32::MAX;
        for i in 0..words.len() {
            let w = &words[i];
            if let Some(v) = pos.get_mut(w) {
                v.push(i as i32);
            } else {
                pos.insert(w.clone(), vec![i as i32]);
            }
        }
        let v1 = pos.get(&word1).unwrap();
        let v2 = pos.get(&word2).unwrap();
        for &i in v1 {
            for &j in v2 {
                min = i32::min(min, (i - j).abs());
            }
        }
        min
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #243](https://leetcode.cn/problems/shortest-word-distance/description/) · [LeetCode #243](https://leetcode.com/problems/shortest-word-distance/description/)。
