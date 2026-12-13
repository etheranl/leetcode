# [1346. 检查整数及其两倍数是否存在 (Check If N and Its Double Exist)](https://leetcode.cn/problems/check-if-n-and-its-double-exist/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`双指针`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-n-and-its-double-exist/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-n-and-its-double-exist/description/) | 源码：[JavaScript](./1346%20Check%20If%20N%20and%20Its%20Double%20Exist.js) · [Go](./1346%20Check%20If%20N%20and%20Its%20Double%20Exist.go) · [Rust](./1346%20Check%20If%20N%20and%20Its%20Double%20Exist.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>arr</code>，请你检查是否存在两个整数&nbsp;<code>N</code> 和 <code>M</code>，满足&nbsp;<code>N</code>&nbsp;是&nbsp;<code>M</code>&nbsp;的两倍（即，<code>N = 2 * M</code>）。</p>

<p>更正式地，检查是否存在两个下标&nbsp;<code>i</code> 和 <code>j</code> 满足：</p>

<ul>
	<li><code>i != j</code></li>
	<li><code>0 &lt;= i, j &lt; arr.length</code></li>
	<li><code>arr[i] == 2 * arr[j]</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>arr = [10,2,5,3]
<strong>输出：</strong>true
<strong>解释：</strong>N<code> = 10</code> 是 M<code> = 5 的两倍</code>，即 <code>10 = 2 * 5 。</code>
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>arr = [7,1,14,11]
<strong>输出：</strong>true
<strong>解释：</strong>N<code> = 14</code> 是 M<code> = 7 的两倍</code>，即 <code>14 = 2 * 7 </code>。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>arr = [3,1,7,11]
<strong>输出：</strong>false
<strong>解释：</strong>在该情况下不存在 N 和 M 满足 N = 2 * M 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= arr.length &lt;= 500</code></li>
	<li><code>-10^3 &lt;= arr[i] &lt;= 10^3</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 是否存在 $i \neq j$ 使 $\textit{arr}[i]=2\,\textit{arr}[j]$。双重循环在 $n \le 500$ 可过，但一遍哈希即可：扫描时若 $2x$ 或（偶数时） $x/2$ 已出现则成功，否则把 $x$ 放入集合。集合只含左侧元素，自然保证下标不同。

我们定义一个哈希表 $s$，用于记录访问过的元素。

遍历数组 $\textit{arr}$，对于每个元素 $x$，如果 $x$ 的两倍或者 $x$ 的一半在哈希表 $s$ 中，那么返回 `true`。否则将 $x$ 加入哈希表 $s$。

若遍历结束后没有找到满足条件的元素，返回 `false`。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Decide whether some $i \neq j$ satisfies $\textit{arr}[i]=2\,\textit{arr}[j]$. A double loop works for $n \le 500$, but one hash pass is enough: succeed if $2x$ or, when $x$ is even, $x/2$ was already seen; otherwise insert $x$. The set holds only earlier elements, so the indices differ.

We define a hash table $s$ to record the elements that have been visited.

Traverse the array $\textit{arr}$. For each element $x$, if either double of $x$ or half of $x$ is in the hash table $s$, then return `true`. Otherwise, add $x$ to the hash table $s$.

If no element satisfying the condition is found after the traversal, return `false`.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{arr}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 arr"]) --> A["初始化集合 s 存放已访问元素"]
    A --> B["遍历数组中每个元素 x"]
    B --> C{"s 中存在 2*x 或 (x 为偶且存在 x/2)?"}
    C -->|"是"| D(["存在两倍数对, 返回 true"])
    C -->|"否"| E["将 x 加入集合 s 并继续"]
    E --> B
    B -->|"遍历结束"| Z(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1346 Check If N and Its Double Exist.js](./1346%20Check%20If%20N%20and%20Its%20Double%20Exist.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-n-and-its-double-exist/description/
 */

/**
 * @param {number[]} arr
 * @return {boolean}
 */
function checkIfExist(arr) {
    const s = new Set();
    for (const x of arr){
        if (s.has(x * 2) || x % 2 === 0 && s.has(x / 2 | 0)) {
            return true;
        }
        s.add(x);
    }
    return false;
}
```

### Go

> 源码：[1346 Check If N and Its Double Exist.go](./1346%20Check%20If%20N%20and%20Its%20Double%20Exist.go)

```go
// @desc see:https://leetcode.com/problems/check-if-n-and-its-double-exist/description/

func checkIfExist(arr []int) bool {
	s := map[int]bool{}
	for _, x := range arr {
		if s[x*2] || (x%2 == 0 && s[x/2]) {
			return true
		}
		s[x] = true
	}
	return false
}
```

### Rust

> 源码：[1346 Check If N and Its Double Exist.rs](./1346%20Check%20If%20N%20and%20Its%20Double%20Exist.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-n-and-its-double-exist/description/

use std::collections::HashSet;

impl Solution {
    pub fn check_if_exist(arr: Vec<i32>) -> bool {
        let mut seen = HashSet::new();

        arr.into_iter().any(|value| {
            if seen.contains(&(value * 2)) || (value % 2 == 0 && seen.contains(&(value / 2))) {
                true
            } else {
                seen.insert(value);

                false
            }
        })
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1346](https://leetcode.cn/problems/check-if-n-and-its-double-exist/description/) · [LeetCode #1346](https://leetcode.com/problems/check-if-n-and-its-double-exist/description/)。
