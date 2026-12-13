# [244. 最短单词距离 II (Shortest Word Distance II) 🔒](https://leetcode.cn/problems/shortest-word-distance-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`数组`、`哈希表`、`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/shortest-word-distance-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shortest-word-distance-ii/description/) | 源码：[JavaScript](./244%20Shortest%20Word%20Distance%20II.js) · [Go](./244%20Shortest%20Word%20Distance%20II.go) · [Rust](./244%20Shortest%20Word%20Distance%20II.rs)

## 题目描述

<p>请设计一个类，使该类的构造函数能够接收一个字符串数组。然后再实现一个方法，该方法能够分别接收两个单词<em>，</em>并返回列表中这两个单词之间的最短距离。</p>

<p>实现&nbsp;<code>WordDistanc</code>&nbsp;类:</p>

<ul>
	<li><code>WordDistance(String[] wordsDict)</code>&nbsp;用字符串数组 <code>wordsDict</code> 初始化对象。</li>
	<li><code>int shortest(String word1, String word2)</code>&nbsp;返回数组 <code>worddict</code> 中 <code>word1</code> 和 <code>word2</code> 之间的最短距离。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
["WordDistance", "shortest", "shortest"]
[[["practice", "makes", "perfect", "coding", "makes"]], ["coding", "practice"], ["makes", "coding"]]
<strong>输出:</strong>
[null, 3, 1]

<b>解释：</b>
WordDistance wordDistance = new WordDistance(["practice", "makes", "perfect", "coding", "makes"]);
wordDistance.shortest("coding", "practice"); // 返回 3
wordDistance.shortest("makes", "coding");    // 返回 1</pre>

<p>&nbsp;</p>

<p><strong>注意:</strong><meta charset="UTF-8" /></p>

<ul>
	<li><code>1 &lt;= wordsDict.length &lt;= 3 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= wordsDict[i].length &lt;= 10</code></li>
	<li><code>wordsDict[i]</code>&nbsp;由小写英文字母组成</li>
	<li><code>word1</code>&nbsp;和&nbsp;<code>word2</code>&nbsp;在数组&nbsp;<code>wordsDict</code>&nbsp;中</li>
	<li><code>word1 != word2</code></li>
	<li>&nbsp;<code>shortest</code>&nbsp;操作次数不大于&nbsp;<code>5000</code>&nbsp;</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 双指针

> **思考**
>
> 查询会多次出现，每次扫全表偏慢。先把每个词的全部下标存入哈希表，查询时对两个有序下标列双指针求最小间距。

我们用哈希表 $d$ 存储每个单词在数组中出现的所有下标，然后用双指针 $i$ 和 $j$ 分别指向两个单词在数组中出现的下标列表 $a$ 和 $b$，每次更新下标差值的最小值，然后移动下标较小的指针，直到其中一个指针遍历完下标列表。

初始化的时间复杂度为 $O(n)$，其中 $n$ 为数组的长度。每次调用 $\textit{shortest}$ 方法的时间复杂度为 $O(m + n)$，其中 $m$ 为两个单词在数组中出现的下标列表的长度之和。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Many queries would rescan the whole list. Store every index of each word, then two-pointer the two sorted index lists for the minimum gap.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["构造 WordDistance 与查询 shortest"]) --> A["构造: 哈希表存每个单词的有序下标列表"]
    A --> B["查询: 取出 word1 与 word2 下标列表 A, B"]
    B --> C["初始化双指针 i = 0, j = 0 与 minDiff = +∞"]
    C --> D["更新 minDiff = min(minDiff, |A[i] - B[j]|)"]
    D --> E{"A[i] 小于 B[j] ?"}
    E -->|"是"| F["指针 i 右移一位"]
    E -->|"否"| G["指针 j 右移一位"]
    F --> D
    G --> D
    D --> Z(["任一列表扫完返回 minDiff"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[244 Shortest Word Distance II.js](./244%20Shortest%20Word%20Distance%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shortest-word-distance-ii/description/
 */

/**
 * @param {string[]} wordsDict
 */
var WordDistance = function(wordsDict) {
  this.wordIndices = new Map();
  for (let i = 0; i < wordsDict.length; i++) {
    if (!this.wordIndices.has(wordsDict[i])) {
      this.wordIndices.set(wordsDict[i], []);
    }
    this.wordIndices.get(wordsDict[i]).push(i);
  }
};

/**
 * @param {string} word1
 * @param {string} word2
 * @return {number}
 */
WordDistance.prototype.shortest = function(word1, word2) {
  const indices1 = this.wordIndices.get(word1);
  const indices2 = this.wordIndices.get(word2);
  let minDistance = Infinity;
  let i = 0;
  let j = 0;

  while (i < indices1.length && j < indices2.length) {
    minDistance = Math.min(minDistance, Math.abs(indices1[i] - indices2[j]));
    if (indices1[i] < indices2[j]) {
      i++;
    } else {
      j++;
    }
  }

  return minDistance;
};
```

### Go

> 源码：[244 Shortest Word Distance II.go](./244%20Shortest%20Word%20Distance%20II.go)

```go
// @desc see:https://leetcode.com/problems/shortest-word-distance-ii/description/

type WordDistance struct {
	d map[string][]int
}

func Constructor(wordsDict []string) WordDistance {
	d := map[string][]int{}
	for i, w := range wordsDict {
		d[w] = append(d[w], i)
	}
	return WordDistance{d}
}

func (this *WordDistance) Shortest(word1 string, word2 string) int {
	a, b := this.d[word1], this.d[word2]
	ans := 0x3f3f3f3f
	i, j := 0, 0
	for i < len(a) && j < len(b) {
		ans = min(ans, abs(a[i]-b[j]))
		if a[i] <= b[j] {
			i++
		} else {
			j++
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

/**
 * Your WordDistance object will be instantiated and called as such:
 * obj := Constructor(wordsDict);
 * param_1 := obj.Shortest(word1,word2);
 */
```

### Rust

> 源码：[244 Shortest Word Distance II.rs](./244%20Shortest%20Word%20Distance%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/shortest-word-distance-ii/description/

use std::collections::HashMap;
use std::usize;

struct WordDistance {
    indexes: HashMap<String, Vec<usize>>,
}

impl WordDistance {
    fn new(words: Vec<String>) -> Self {
        let mut indexes: HashMap<String, Vec<usize>> = HashMap::new();
        for (i, word) in words.into_iter().enumerate() {
            indexes.entry(word).or_default().push(i);
        }
        WordDistance { indexes }
    }
    fn shortest(&self, word1: String, word2: String) -> i32 {
        let indexes1 = &self.indexes[&word1];
        let indexes2 = &self.indexes[&word2];
        let n1 = indexes1.len();
        let n2 = indexes2.len();
        let mut i1 = 0;
        let mut i2 = 0;
        let mut min = usize::MAX;
        while i1 < n1 && i2 < n2 {
            let v1 = indexes1[i1];
            let v2 = indexes2[i2];
            if v1 < v2 {
                min = usize::min(v2 - v1, min);
                i1 += 1;
            } else {
                min = usize::min(v1 - v2, min);
                i2 += 1;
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
- 题目来源：[力扣中文 #244](https://leetcode.cn/problems/shortest-word-distance-ii/description/) · [LeetCode #244](https://leetcode.com/problems/shortest-word-distance-ii/description/)。
