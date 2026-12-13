# [2364. 统计坏数对的数目 (Count Number of Bad Pairs)](https://leetcode.cn/problems/count-number-of-bad-pairs/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`数学`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/count-number-of-bad-pairs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-number-of-bad-pairs/description/) | 源码：[JavaScript](./2364%20Count%20Number%20of%20Bad%20Pairs.js) · [Go](./2364%20Count%20Number%20of%20Bad%20Pairs.go) · [Rust](./2364%20Count%20Number%20of%20Bad%20Pairs.rs)

## 题目描述

<p>给你一个下标从<strong>&nbsp;0</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code>&nbsp;。如果 <code>i &lt; j</code>&nbsp;且&nbsp;<code>j - i != nums[j] - nums[i]</code>&nbsp;，那么我们称&nbsp;<code>(i, j)</code>&nbsp;是一个 <strong>坏</strong><strong>数对</strong>&nbsp;。</p>

<p>请你返回 <code>nums</code>&nbsp;中 <strong>坏数对</strong>&nbsp;的总数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [4,1,3,3]
<b>输出：</b>5
<b>解释：</b>数对 (0, 1) 是坏数对，因为 1 - 0 != 1 - 4 。
数对 (0, 2) 是坏数对，因为 2 - 0 != 3 - 4, 2 != -1 。
数对 (0, 3) 是坏数对，因为 3 - 0 != 3 - 4, 3 != -1 。
数对 (1, 2) 是坏数对，因为 2 - 1 != 3 - 1, 1 != 2 。
数对 (2, 3) 是坏数对，因为 3 - 2 != 3 - 3, 1 != 0 。
总共有 5 个坏数对，所以我们返回 5 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [1,2,3,4,5]
<b>输出：</b>0
<strong>解释：</strong>没有坏数对。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：式子转换 + 哈希表

> **思考**
>
> 坏数对满足 $j-i \ne \textit{nums}[j]-\textit{nums}[i]$，即 $i-\textit{nums}[i] \ne j-\textit{nums}[j]$。 $n \le 10^5$，应统计互补的好对。
>
> 从左到右扫描，当前下标 $i$ 与此前同余 $i-\textit{nums}[i]$ 的个数之差即新增坏对，再把该键加一。前缀计数避免双重循环。

根据题目描述，我们可以得知，对于任意的 $i \lt j$，如果 $j - i \neq \textit{nums}[j] - \textit{nums}[i]$，则 $(i, j)$ 是一个坏数对。

我们可以将式子转换为 $i - \textit{nums}[i] \neq j - \textit{nums}[j]$。这启发我们用哈希表 $\textit{cnt}$ 来统计 $i - \textit{nums}[i]$ 的出现次数。

遍历数组，对于当前元素 $\textit{nums}[i]$，我们将 $i - \textit{cnt}[i - \textit{nums}[i]]$ 加到答案中，然后将 $i - \textit{nums}[i]$ 的出现次数加 $1$。

最后，我们返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Equation Transformation + Hash Table

> **Thinking**
>
> A bad pair has $j-i \ne \textit{nums}[j]-\textit{nums}[i]$, i.e. $i-\textit{nums}[i] \ne j-\textit{nums}[j]$. $n \le 10^5$, so we count via the complementary good pairs.
>
> Scan left to right: index $i$ adds $i$ minus the previous count of $i-\textit{nums}[i]$ bad pairs, then increment that key. Prefix counts avoid a double loop.

According to the problem description, for any $i \lt j$, if $j - i \neq \textit{nums}[j] - \textit{nums}[i]$, then $(i, j)$ is a bad pair.

We can transform the equation into $i - \textit{nums}[i] \neq j - \textit{nums}[j]$. This suggests using a hash table $\textit{cnt}$ to count the occurrences of $i - \textit{nums}[i]$.

While iterating through the array, for the current element $\textit{nums}[i]$, we add $i - \textit{cnt}[i - \textit{nums}[i]]$ to the answer, and then increment the count of $i - \textit{nums}[i]$ by $1$.

Finally, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化哈希表 cnt 与 ans = 0"]
    A --> B["遍历下标 i, 令特征值 x = i - nums[i]"]
    B --> C["坏对数增加 i - cnt[x] (排除同特征好对)"]
    C --> D["将 cnt[x] 次数加 1"]
    D -->|"继续遍历"| B
    D -->|"遍历结束"| Z(["返回坏数对总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2364 Count Number of Bad Pairs.js](./2364%20Count%20Number%20of%20Bad%20Pairs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-number-of-bad-pairs/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function countBadPairs(nums) {
    const cnt = new Map();
    let ans = 0;
    for(let i = 0; i < nums.length; ++i){
        const x = i - nums[i];
        ans += i - (cnt.get(x) ?? 0);
        cnt.set(x, (cnt.get(x) ?? 0) + 1);
    }
    return ans;
}
```

### Go

> 源码：[2364 Count Number of Bad Pairs.go](./2364%20Count%20Number%20of%20Bad%20Pairs.go)

```go
// @desc see:https://leetcode.com/problems/count-number-of-bad-pairs/description/

func countBadPairs(nums []int) (ans int64) {
	cnt := map[int]int{}
	for i, x := range nums {
		x = i - x
		ans += int64(i - cnt[x])
		cnt[x]++
	}
	return
}
```

### Rust

> 源码：[2364 Count Number of Bad Pairs.rs](./2364%20Count%20Number%20of%20Bad%20Pairs.rs)

```rust
// @desc see:https://leetcode.com/problems/count-number-of-bad-pairs/description/

use std::collections::HashMap;

impl Solution {
    pub fn count_bad_pairs(nums: Vec<i32>) -> i64 {
        let mut cnt: HashMap<i32, i64> = HashMap::new();
        let mut ans: i64 = 0;
        for (i, &num) in nums.iter().enumerate() {
            let x = i as i32 - num;
            let count = *cnt.get(&x).unwrap_or(&0);
            ans += i as i64 - count;
            *cnt.entry(x).or_insert(0) += 1;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2364](https://leetcode.cn/problems/count-number-of-bad-pairs/description/) · [LeetCode #2364](https://leetcode.com/problems/count-number-of-bad-pairs/description/)。
