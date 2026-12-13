# [1394. 找出数组中的幸运数 (Find Lucky Integer in an Array)](https://leetcode.cn/problems/find-lucky-integer-in-an-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/find-lucky-integer-in-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-lucky-integer-in-an-array/description/) | 源码：[JavaScript](./1394%20Find%20Lucky%20Integer%20in%20an%20Array.js) · [Go](./1394%20Find%20Lucky%20Integer%20in%20an%20Array.go) · [Rust](./1394%20Find%20Lucky%20Integer%20in%20an%20Array.rs)

## 题目描述

<p>在整数数组中，如果一个整数的出现频次和它的数值大小相等，我们就称这个整数为「幸运数」。</p>

<p>给你一个整数数组 <code>arr</code>，请你从中找出并返回一个幸运数。</p>

<ul>
	<li>如果数组中存在多个幸运数，只需返回 <strong>最大</strong> 的那个。</li>
	<li>如果数组中不含幸运数，则返回 <strong>-1 </strong>。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>arr = [2,2,3,4]
<strong>输出：</strong>2
<strong>解释：</strong>数组中唯一的幸运数是 2 ，因为数值 2 的出现频次也是 2 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>arr = [1,2,2,3,3,3]
<strong>输出：</strong>3
<strong>解释：</strong>1、2 以及 3 都是幸运数，只需要返回其中最大的 3 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>arr = [2,2,2,3,3]
<strong>输出：</strong>-1
<strong>解释：</strong>数组中不存在幸运数。
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>arr = [5]
<strong>输出：</strong>-1
</pre>

<p><strong>示例 5：</strong></p>

<pre><strong>输入：</strong>arr = [7,7,7,7,7,7,7]
<strong>输出：</strong>7
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr.length &lt;= 500</code></li>
	<li><code>1 &lt;= arr[i] &lt;= 500</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 幸运数是出现次数等于自身的值，求最大者。计数后遍历键值对，留下 $x=v$ 的最大 $x$，没有则 $-1$。

我们可以用哈希表或数组 $\textit{cnt}$ 统计 $\textit{arr}$ 中每个数字出现的次数，然后遍历 $\textit{cnt}$，找到满足 $\textit{cnt}[x] = x$ 的最大的 $x$ 即可。如果没有这样的 $x$，则返回 $-1$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> A lucky integer occurs as many times as its value; we want the largest. After counting, keep the maximum $x$ with $x=v$, or $-1$ if none exists.

We can use a hash table or an array $\textit{cnt}$ to count the occurrences of each number in $\textit{arr}$. Then, we iterate through $\textit{cnt}$ to find the largest $x$ such that $\textit{cnt}[x] = x$. If there is no such $x$, return $-1$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the $\textit{arr}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 arr"]) --> A["计数数组 cnt 统计每个整数出现次数"]
    A --> B["从大到小枚举可能的数值 x"]
    B --> C{"cnt[x] 恰好等于 x?"}
    C -->|"是"| D(["找到最大幸运数, 返回 x"])
    C -->|"否"| B
    B -->|"枚举结束"| E(["不存在幸运数, 返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1394 Find Lucky Integer in an Array.js](./1394%20Find%20Lucky%20Integer%20in%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-lucky-integer-in-an-array/description/
 */

/**
 * @param {number[]} arr
 * @return {number}
 */
function findLucky(arr) {
    const cnt = Array(501).fill(0);
    for (const x of arr){
        ++cnt[x];
    }
    for(let x = cnt.length - 1; x; --x){
        if (x === cnt[x]) {
            return x;
        }
    }
    return -1;
}
```

### Go

> 源码：[1394 Find Lucky Integer in an Array.go](./1394%20Find%20Lucky%20Integer%20in%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/find-lucky-integer-in-an-array/description/

func findLucky(arr []int) int {
	cnt := [501]int{}
	for _, x := range arr {
		cnt[x]++
	}
	for x := len(cnt) - 1; x > 0; x-- {
		if x == cnt[x] {
			return x
		}
	}
	return -1
}
```

### Rust

> 源码：[1394 Find Lucky Integer in an Array.rs](./1394%20Find%20Lucky%20Integer%20in%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/find-lucky-integer-in-an-array/description/

use std::collections::HashMap;

impl Solution {
    pub fn find_lucky(arr: Vec<i32>) -> i32 {
        let mut cnt = HashMap::new();
        arr.iter().for_each(|&x| *cnt.entry(x).or_insert(0) += 1);
        cnt.iter()
            .filter(|&(&x, &v)| x == v)
            .map(|(&x, _)| x)
            .max()
            .unwrap_or(-1)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1394](https://leetcode.cn/problems/find-lucky-integer-in-an-array/description/) · [LeetCode #1394](https://leetcode.com/problems/find-lucky-integer-in-an-array/description/)。
