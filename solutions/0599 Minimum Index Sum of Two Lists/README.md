# [599. 两个列表的最小索引总和 (Minimum Index Sum of Two Lists)](https://leetcode.cn/problems/minimum-index-sum-of-two-lists/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-index-sum-of-two-lists/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-index-sum-of-two-lists/description/) | 源码：[JavaScript](./599%20Minimum%20Index%20Sum%20of%20Two%20Lists.js) · [Go](./599%20Minimum%20Index%20Sum%20of%20Two%20Lists.go) · [Rust](./599%20Minimum%20Index%20Sum%20of%20Two%20Lists.rs)

## 题目描述

<p>给定两个字符串数组&nbsp;<code>list1</code> 和 <code>list2</code>，找到 <strong>索引和最小的公共字符串</strong>。</p>

<p><strong>公共字符串</strong>&nbsp;是同时出现在&nbsp;<code>list1</code> 和 <code>list2</code>&nbsp;中的字符串。</p>

<p>具有 <strong>最小索引和的公共字符串</strong> 是指，如果它在 <code>list1[i]</code> 和 <code>list2[j]</code> 中出现，那么 <code>i + j</code> 应该是所有其他 <strong>公共字符串</strong> 中的最小值。</p>

<p>返回所有 <strong>具有最小索引和的公共字符串</strong>。以 <strong>任何顺序</strong> 返回答案。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入: </strong>list1 = ["Shogun", "Tapioca Express", "Burger King", "KFC"]，list2 = ["Piatti", "The Grill at Torrey Pines", "Hungry Hunter Steakhouse", "Shogun"]
<strong>输出:</strong> ["Shogun"]
<strong>解释:</strong> 唯一的公共字符串是 “Shogun”。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong>list1 = ["Shogun", "Tapioca Express", "Burger King", "KFC"]，list2 = ["KFC", "Shogun", "Burger King"]
<strong>输出:</strong> ["Shogun"]
<strong>解释:</strong> 具有最小索引和的公共字符串是 “Shogun”，它有最小的索引和 = (0 + 1) = 1。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>list1 = ["happy","sad","good"], list2 = ["sad","happy","good"]
<b>输出：</b>["sad","happy"]
<b>解释：</b>有三个公共字符串：
"happy" 索引和 = (0 + 1) = 1.
"sad" 索引和 = (1 + 0) = 1.
"good" 索引和 = (2 + 2) = 4.
最小索引和的字符串是 "sad" 和 "happy"。</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= list1.length, list2.length &lt;= 1000</code></li>
	<li><code>1 &lt;= list1[i].length, list2[i].length &lt;= 30</code>&nbsp;</li>
	<li><code>list1[i]</code> 和 <code>list2[i]</code> 由空格<meta charset="UTF-8" />&nbsp;<code>' '</code>&nbsp;和英文字母组成。</li>
	<li><code>list1</code> 的所有字符串都是 <strong>唯一</strong> 的。</li>
	<li><code>list2</code> 中的所有字符串都是 <strong>唯一</strong> 的。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 两列表的共同字符串中，下标和最小的全部留下。对每个共同串扫描另一表求下标是 $O(nm)$。
>
> 把 $\textit{list2}$ 做成「字符串 → 下标」哈希表，扫 $\textit{list1}$ 时查表得到下标和。维护当前最小和，相等则追加，更小则重置答案。一次哈希后线性扫描。

我们用一个哈希表 $d$ 记录 $\textit{list2}$ 中的字符串和它们的下标，用一个变量 $mi$ 记录最小的下标和。

然后遍历 $\textit{list1}$，对于每个字符串 $s$，如果 $s$ 在 $\textit{list2}$ 中出现，那么我们计算 $s$ 在 $\textit{list1}$ 中的下标 $i$ 和在 $\textit{list2}$ 中的下标 $j$，如果 $i + j < mi$，我们就更新答案数组 $\textit{ans}$ 为 $s$，并且更新 $mi$ 为 $i + j$；如果 $i + j = mi$，我们就将 $s$ 加入答案数组 $\textit{ans}$。

遍历结束后，返回答案数组 $\textit{ans}$ 即可。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Among common strings, keep those with the smallest index sum. Scanning the other list for every common string is $O(nm)$.
>
> Map $\textit{list2}$ from string to index, then scan $\textit{list1}$ for sums. Keep the current minimum: append on a tie, reset on a smaller sum. One hash build and one linear scan.

We use a hash table $d$ to record the strings in $\textit{list2}$ and their indices, and a variable $mi$ to record the minimum index sum.

Then, we traverse $\textit{list1}$. For each string $s$, if $s$ appears in $\textit{list2}$, we calculate the index $i$ of $s$ in $\textit{list1}$ and the index $j$ in $\textit{list2}$. If $i + j < mi$, we update the answer array $\textit{ans}$ to $s$ and update $mi$ to $i + j$. If $i + j = mi$, we add $s$ to the answer array $\textit{ans}$.

After traversing, return the answer array $\textit{ans}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入两个餐厅列表 list1, list2"]) --> A["将 list1 构建为 名称→下标 哈希表 index"]
    A --> B["遍历 list2 中名称 name 与下标 j"]
    B --> C{"name 存在于 index 中?"}
    C -->|"否"| B
    C -->|"是"| D["计算索引和 sum = index[name] + j"]
    D --> E["若 sum 更小则重置结果集, 相等则追加 name"]
    E --> B
    B --> Z(["返回最小索引和餐厅列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[599 Minimum Index Sum of Two Lists.js](./599%20Minimum%20Index%20Sum%20of%20Two%20Lists.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-index-sum-of-two-lists/description/
 */

/**
 * @param {string[]} list1
 * @param {string[]} list2
 * @return {string[]}
 */
var findRestaurant = function (list1, list2) {
  const index = new Map(list1.map((name, i) => [name, i]));
  let best = Infinity, result = [];
  list2.forEach((name, j) => {
    if (!index.has(name)) return;
    const sum = index.get(name) + j;
    if (sum < best) {
      best = sum;
      result = [name];
    } else if (sum === best) result.push(name);
  });
  return result;
};
```

### Go

> 源码：[599 Minimum Index Sum of Two Lists.go](./599%20Minimum%20Index%20Sum%20of%20Two%20Lists.go)

```go
// @desc see:https://leetcode.com/problems/minimum-index-sum-of-two-lists/description/

func findRestaurant(list1 []string, list2 []string) []string {
	d := map[string]int{}
	for i, s := range list2 {
		d[s] = i
	}
	ans := []string{}
	mi := 1 << 30
	for i, s := range list1 {
		if j, ok := d[s]; ok {
			if i+j < mi {
				mi = i + j
				ans = []string{s}
			} else if i+j == mi {
				ans = append(ans, s)
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[599 Minimum Index Sum of Two Lists.rs](./599%20Minimum%20Index%20Sum%20of%20Two%20Lists.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-index-sum-of-two-lists/description/

use std::collections::HashMap;

impl Solution {
    pub fn find_restaurant(list1: Vec<String>, list2: Vec<String>) -> Vec<String> {
        let mut d = HashMap::new();
        for (i, s) in list2.iter().enumerate() {
            d.insert(s, i);
        }

        let mut ans = Vec::new();
        let mut mi = std::i32::MAX;

        for (i, s) in list1.iter().enumerate() {
            if let Some(&j) = d.get(s) {
                if (i as i32 + j as i32) < mi {
                    mi = i as i32 + j as i32;
                    ans = vec![s.clone()];
                } else if (i as i32 + j as i32) == mi {
                    ans.push(s.clone());
                }
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #599](https://leetcode.cn/problems/minimum-index-sum-of-two-lists/description/) · [LeetCode #599](https://leetcode.com/problems/minimum-index-sum-of-two-lists/description/)。
