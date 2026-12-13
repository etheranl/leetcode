# [1431. 拥有最多糖果的孩子 (Kids With the Greatest Number of Candies)](https://leetcode.cn/problems/kids-with-the-greatest-number-of-candies/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/kids-with-the-greatest-number-of-candies/description/) · [LeetCode 英文题面](https://leetcode.com/problems/kids-with-the-greatest-number-of-candies/description/) | 源码：[JavaScript](./1431%20Kids%20With%20the%20Greatest%20Number%20of%20Candies.js) · [Go](./1431%20Kids%20With%20the%20Greatest%20Number%20of%20Candies.go) · [Rust](./1431%20Kids%20With%20the%20Greatest%20Number%20of%20Candies.rs)

## 题目描述

<p>有&nbsp;<code>n</code>&nbsp;个有糖果的孩子。给你一个数组&nbsp;<code>candies</code>，其中&nbsp;<code>candies[i]</code>&nbsp;代表第 <code>i</code> 个孩子拥有的糖果数目，和一个整数&nbsp;<code>extraCandies</code>&nbsp;表示你所有的额外糖果的数量。</p>

<p>返回一个长度为&nbsp;<code>n</code>&nbsp;的布尔数组 <code>result</code>，如果把所有的&nbsp;<code>extraCandies</code>&nbsp;给第&nbsp;<code>i</code>&nbsp;个孩子之后，他会拥有所有孩子中&nbsp;<strong>最多&nbsp;</strong>的糖果，那么&nbsp;<code>result[i]</code>&nbsp;为&nbsp;<code>true</code>，否则为 <code>false</code>。</p>

<p>注意，允许有多个孩子同时拥有 <strong>最多</strong>&nbsp;的糖果数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>candies = [2,3,5,1,3], extraCandies = 3
<strong>输出：</strong>[true,true,true,false,true] 
<strong>解释：</strong>如果你把额外的糖果全部给：
孩子 1，将有 2 + 3 = 5 个糖果，是孩子中最多的。
孩子 2，将有 3 + 3 = 6 个糖果，是孩子中最多的。
孩子 3，将有 5 + 3 = 8 个糖果，是孩子中最多的。
孩子 4，将有 1 + 3 = 4 个糖果，不是孩子中最多的。
孩子 5，将有 3 + 3 = 6 个糖果，是孩子中最多的。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>candies = [4,2,1,1,2], extraCandies = 1
<strong>输出：</strong>[true,false,false,false,false] 
<strong>解释：</strong>只有 1 个额外糖果，所以不管额外糖果给谁，只有孩子 1 可以成为拥有糖果最多的孩子。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>candies = [12,1,12], extraCandies = 10
<strong>输出：</strong>[true,false,true]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == candies.length</code></li>
	<li><code>2 &lt;= n &lt;= 100</code></li>
	<li><code>1 &lt;= candies[i] &lt;= 100</code></li>
	<li><code>1 &lt;= extraCandies &lt;= 50</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> $n\le 100$，先求出当前最大值 $mx$，再判断每个孩子加上额外糖果后是否不小于 $mx$。不必模拟真正分配。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $n\le 100$. Compute the current maximum $mx$, then test whether each child plus the extra candies is at least $mx$. No need to simulate giving.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 candies 与 extraCandies"]) --> A["遍历 candies 求当前最大糖果数 mx"]
    A --> B["初始化布尔结果数组 ans"]
    B --> C["依次检查每个孩子的糖果数 v"]
    C --> D{"v + extraCandies ≥ mx?"}
    D -->|"是"| E["向 ans 追加 true"]
    D -->|"否"| F["向 ans 追加 false"]
    E --> G["继续下一个孩子直至结束"]
    F --> G
    G --> Z(["返回布尔结果数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1431 Kids With the Greatest Number of Candies.js](./1431%20Kids%20With%20the%20Greatest%20Number%20of%20Candies.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/kids-with-the-greatest-number-of-candies/description/
 */

/**
 * @param {number[]} candies
 * @param {number} extraCandies
 * @return {boolean[]}
 */
function kidsWithCandies(candies, extraCandies) {
    const max = candies.reduce((r, v)=>Math.max(r, v));
    return candies.map((v)=>v + extraCandies >= max);
}
```

### Go

> 源码：[1431 Kids With the Greatest Number of Candies.go](./1431%20Kids%20With%20the%20Greatest%20Number%20of%20Candies.go)

```go
// @desc see:https://leetcode.com/problems/kids-with-the-greatest-number-of-candies/description/

func kidsWithCandies(candies []int, extraCandies int) (ans []bool) {
	mx := slices.Max(candies)
	for _, candy := range candies {
		ans = append(ans, candy+extraCandies >= mx)
	}
	return
}
```

### Rust

> 源码：[1431 Kids With the Greatest Number of Candies.rs](./1431%20Kids%20With%20the%20Greatest%20Number%20of%20Candies.rs)

```rust
// @desc see:https://leetcode.com/problems/kids-with-the-greatest-number-of-candies/description/

impl Solution {
    pub fn kids_with_candies(candies: Vec<i32>, extra_candies: i32) -> Vec<bool> {
        let max = *candies.iter().max().unwrap();
        candies.iter().map(|v| v + extra_candies >= max).collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1431](https://leetcode.cn/problems/kids-with-the-greatest-number-of-candies/description/) · [LeetCode #1431](https://leetcode.com/problems/kids-with-the-greatest-number-of-candies/description/)。
