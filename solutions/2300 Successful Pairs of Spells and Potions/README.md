# [2300. 咒语和药水的成功对数 (Successful Pairs of Spells and Potions)](https://leetcode.cn/problems/successful-pairs-of-spells-and-potions/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/successful-pairs-of-spells-and-potions/description/) · [LeetCode 英文题面](https://leetcode.com/problems/successful-pairs-of-spells-and-potions/description/) | 源码：[JavaScript](./2300%20Successful%20Pairs%20of%20Spells%20and%20Potions.js) · [Go](./2300%20Successful%20Pairs%20of%20Spells%20and%20Potions.go) · [Rust](./2300%20Successful%20Pairs%20of%20Spells%20and%20Potions.rs)

## 题目描述

<p>给你两个正整数数组&nbsp;<code>spells</code> 和&nbsp;<code>potions</code>&nbsp;，长度分别为&nbsp;<code>n</code> 和&nbsp;<code>m</code>&nbsp;，其中&nbsp;<code>spells[i]</code>&nbsp;表示第&nbsp;<code>i</code>&nbsp;个咒语的能量强度，<code>potions[j]</code>&nbsp;表示第&nbsp;<code>j</code>&nbsp;瓶药水的能量强度。</p>

<p>同时给你一个整数&nbsp;<code>success</code>&nbsp;。一个咒语和药水的能量强度 <strong>相乘</strong> 如果&nbsp;<strong>大于等于</strong>&nbsp;<code>success</code>&nbsp;，那么它们视为一对&nbsp;<strong>成功</strong>&nbsp;的组合。</p>

<p>请你返回一个长度为 <code>n</code>&nbsp;的整数数组<em>&nbsp;</em><code>pairs</code>，其中<em>&nbsp;</em><code>pairs[i]</code>&nbsp;是能跟第 <code>i</code>&nbsp;个咒语成功组合的 <b>药水</b>&nbsp;数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>spells = [5,1,3], potions = [1,2,3,4,5], success = 7
<b>输出：</b>[4,0,3]
<strong>解释：</strong>
- 第 0 个咒语：5 * [1,2,3,4,5] = [5,<em><strong>10</strong></em>,<em><strong>15</strong></em>,<em><strong>20</strong></em>,<em><strong>25</strong></em>] 。总共 4 个成功组合。
- 第 1 个咒语：1 * [1,2,3,4,5] = [1,2,3,4,5] 。总共 0 个成功组合。
- 第 2 个咒语：3 * [1,2,3,4,5] = [3,6,<em><strong>9</strong></em>,<em><strong>12</strong></em>,<em><strong>15</strong></em>] 。总共 3 个成功组合。
所以返回 [4,0,3] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>spells = [3,1,2], potions = [8,5,8], success = 16
<b>输出：</b>[2,0,2]
<strong>解释：</strong>
- 第 0 个咒语：3 * [8,5,8] = [<em><strong>24</strong></em>,15,<em><strong>24</strong></em>] 。总共 2 个成功组合。
- 第 1 个咒语：1 * [8,5,8] = [8,5,8] 。总共 0 个成功组合。
- 第 2 个咒语：2 * [8,5,8] = [<em><strong>16</strong></em>,10,<em><strong>16</strong></em>] 。总共 2 个成功组合。
所以返回 [2,0,2] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == spells.length</code></li>
	<li><code>m == potions.length</code></li>
	<li><code>1 &lt;= n, m &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= spells[i], potions[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= success &lt;= 10<sup>10</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 二分查找

> **思考**
>
> 若对每个咒语扫描全部药水，时间复杂度为 $O(nm)$。 $n, m \le 10^5$，无法通过。
>
> 固定咒语 $v$ 后，成功条件化为 $\textit{potions}[j] \ge \frac{\textit{success}}{v}$，只取决于药水强度的单调分界。为此先将药水升序排列，再用二分定位第一瓶满足阈值的药水，其后整段后缀均可配对。每个咒语只需一次对数查找。

我们可以对药水数组进行排序，然后遍历咒语数组，对于每个咒语 $v$，利用二分查找找到第一个大于等于 $\frac{\textit{success}}{v}$ 的药水，下标记为 $i$，那么药水的长度减去 $i$ 即为能跟该咒语成功组合的药水数目。

时间复杂度 $O((m + n) \log m)$，空间复杂度 $O(\log n)$。其中 $m$ 和 $n$ 分别为药水数组和咒语数组的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Binary Search

> **Thinking**
>
> Scanning every potion for each spell costs $O(nm)$. With $n, m \le 10^5$, this does not pass.
>
> For a fixed spell $v$, success is $\textit{potions}[j] \ge \frac{\textit{success}}{v}$, a monotone cutoff on potion strength. Sort the potions, then binary-search the first valid bottle; the whole suffix pairs with $v$. Each spell needs one logarithmic query.

We can sort the potion array, then traverse the spell array. For each spell $v$, we use binary search to find the first potion that is greater than or equal to $\frac{\textit{success}}{v}$. We mark its index as $i$. The length of the potion array minus $i$ is the number of potions that can successfully combine with this spell.

The time complexity is $O((m + n) \log m)$, and the space complexity is $O(\log n)$, where $m$ and $n$ are the lengths of the potion array and the spell array, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 spells, potions 与 success"]) --> A["将药水数组 potions 升序排序"]
    A --> B["遍历每道咒语强度 v"]
    B --> C["二分查找首个满足 v × potions[mid] ≥ success 下标"]
    C --> D["将后缀长度 m - left 记入结果"]
    D --> B
    B -->|"遍历结束"| Z(["返回每道咒语成功配对数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2300 Successful Pairs of Spells and Potions.js](./2300%20Successful%20Pairs%20of%20Spells%20and%20Potions.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/successful-pairs-of-spells-and-potions/description/
 */

/**
 * @param {number[]} spells
 * @param {number[]} potions
 * @param {number} success
 * @return {number[]}
 */
var successfulPairs = function(spells, potions, success) {
  const result = [];
  potions.sort((a, b) => a - b);

  for (let i = 0; i < spells.length; i++) {
    let left = 0;
    let right = potions.length - 1;

    while (left <= right) {
      const mid = Math.floor((left + right) / 2);
      if (spells[i] * potions[mid] < success) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }

    result[i] = potions.length - left;
  }

  return result;
};
```

### Go

> 源码：[2300 Successful Pairs of Spells and Potions.go](./2300%20Successful%20Pairs%20of%20Spells%20and%20Potions.go)

```go
// @desc see:https://leetcode.com/problems/successful-pairs-of-spells-and-potions/description/

func successfulPairs(spells []int, potions []int, success int64) (ans []int) {
	sort.Ints(potions)
	m := len(potions)
	for _, v := range spells {
		i := sort.Search(m, func(i int) bool { return int64(potions[i]*v) >= success })
		ans = append(ans, m-i)
	}
	return ans
}
```

### Rust

> 源码：[2300 Successful Pairs of Spells and Potions.rs](./2300%20Successful%20Pairs%20of%20Spells%20and%20Potions.rs)

```rust
// @desc see:https://leetcode.com/problems/successful-pairs-of-spells-and-potions/description/

impl Solution {
    pub fn successful_pairs(spells: Vec<i32>, mut potions: Vec<i32>, success: i64) -> Vec<i32> {
        potions.sort();
        let m = potions.len();
        let mut ans = Vec::with_capacity(spells.len());

        for &v in &spells {
            let target = (success + v as i64 - 1) / v as i64;
            let idx = potions.partition_point(|&p| (p as i64) < target);
            ans.push((m - idx) as i32);
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2300](https://leetcode.cn/problems/successful-pairs-of-spells-and-potions/description/) · [LeetCode #2300](https://leetcode.com/problems/successful-pairs-of-spells-and-potions/description/)。
