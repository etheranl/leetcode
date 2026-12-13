# [1426. 数元素 (Counting Elements) 🔒](https://leetcode.cn/problems/counting-elements/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/counting-elements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/counting-elements/description/) | 源码：[JavaScript](./1426%20Counting%20Elements.js) · [Go](./1426%20Counting%20Elements.go) · [Rust](./1426%20Counting%20Elements.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>arr</code>， 对于元素 <code>x</code> ，只有当 <code>x + 1</code> 也在数组&nbsp;<code>arr</code> 里时，才能记为 <code>1</code> 个数。</p>

<p>如果数组&nbsp;<code>arr</code> 里有重复的数，每个重复的数单独计算。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,2,3]
<strong>输出：</strong>2
<strong>解释：</strong>1 和 2 被计算次数因为 2 和 3 在数组 arr 里。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,1,3,3,5,5,7,7]
<strong>输出：</strong>0
<strong>解释：</strong>所有的数都不算, 因为数组里没有 2、4、6、8。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr.length &lt;= 1000</code></li>
	<li><code>0 &lt;= arr[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> $n\le 1000$，对每个 $x$ 扫描是否存在 $x+1$ 即可，但重复元素会被重复查找。先计数，再对每个出现过的 $x$，若 $x+1$ 也出现，则把 $x$ 的次数计入答案。

我们可以用一个哈希表或数组 $\textit{cnt}$ 记录数组 $\textit{arr}$ 中的每个数出现的次数，然后遍历 $\textit{cnt}$ 中的每个数 $x$，如果 $x+1$ 也在 $\textit{cnt}$ 中，那么就将 $\textit{cnt}[x]$ 加到答案中。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> $n\le 1000$ would allow a scan for $x+1$ per element. After counting, for each seen $x$ we add its frequency if $x+1$ also occurs.

We can use a hash table or array $\textit{cnt}$ to record the frequency of each number in the array $\textit{arr}$. Then, we traverse each number $x$ in $\textit{cnt}$. If $x+1$ also exists in $\textit{cnt}$, we add $\textit{cnt}[x]$ to the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{arr}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 arr"]) --> A["统计各整数出现频次存入计数表 cnt"]
    A --> B["遍历计数表中每个出现的数 x"]
    B --> C{"数 x + 1 在计数表中频次大于 0?"}
    C -->|"是"| D["答案 ans 累加 cnt[x]"]
    C -->|"否"| E["跳过当前数 x"]
    D --> F{"是否检查完所有不同元素?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回满足条件的元素总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1426 Counting Elements.js](./1426%20Counting%20Elements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/counting-elements/description/
 */

/**
 * @param {number[]} arr
 * @return {number}
 */
var countElements = function (arr) {
    const mx = Math.max(...arr);
    const cnt = Array(mx + 1).fill(0);
    for (const x of arr) {
        ++cnt[x];
    }
    let ans = 0;
    for (let i = 0; i < mx; ++i) {
        if (cnt[i + 1] > 0) {
            ans += cnt[i];
        }
    }
    return ans;
};
```

### Go

> 源码：[1426 Counting Elements.go](./1426%20Counting%20Elements.go)

```go
// @desc see:https://leetcode.com/problems/counting-elements/description/

func countElements(arr []int) (ans int) {
	mx := slices.Max(arr)
	cnt := make([]int, mx+1)
	for _, x := range arr {
		cnt[x]++
	}
	for x := 0; x < mx; x++ {
		if cnt[x+1] > 0 {
			ans += cnt[x]
		}
	}
	return
}
```

### Rust

> 源码：[1426 Counting Elements.rs](./1426%20Counting%20Elements.rs)

```rust
// @desc see:https://leetcode.com/problems/counting-elements/description/

use std::collections::HashMap;

impl Solution {
    pub fn count_elements(arr: Vec<i32>) -> i32 {
        let mut cnt = HashMap::new();
        for &num in &arr {
            *cnt.entry(num).or_insert(0) += 1;
        }
        cnt.iter()
            .filter(|&(&x, _)| cnt.contains_key(&(x + 1)))
            .map(|(_, &v)| v)
            .sum()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1426](https://leetcode.cn/problems/counting-elements/description/) · [LeetCode #1426](https://leetcode.com/problems/counting-elements/description/)。
