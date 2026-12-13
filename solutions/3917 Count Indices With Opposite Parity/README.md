# [3917. 统计下标的相反奇偶性得分 (Count Indices With Opposite Parity)](https://leetcode.cn/problems/count-indices-with-opposite-parity/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/count-indices-with-opposite-parity/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-indices-with-opposite-parity/description/) | 源码：[JavaScript](./3917%20Count%20Indices%20With%20Opposite%20Parity.js) · [Go](./3917%20Count%20Indices%20With%20Opposite%20Parity.go) · [Rust](./3917%20Count%20Indices%20With%20Opposite%20Parity.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code>。</p>

<p>下标 <code>i</code> 的<strong>&nbsp;分数&nbsp;</strong>定义为满足以下条件的下标 <code>j</code> 的数量：</p>

<ul>
	<li><code>i &lt; j &lt; n</code>，并且</li>
	<li><code>nums[i]</code> 和 <code>nums[j]</code> 的奇偶性不同（一个为偶数，另一个为奇数）。</li>
</ul>

<p>返回一个长度为 <code>n</code> 的整数数组 <code>answer</code>，其中 <code>answer[i]</code> 表示下标 <code>i</code> 的分数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">[2,1,1,0]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>nums[0] = 1</code>，为奇数。因此，下标 <code>j = 1</code> 和 <code>j = 3</code> 满足条件，所以下标 0 的分数为 2。</li>
	<li><code>nums[1] = 2</code>，为偶数。因此，下标 <code>j = 2</code> 满足条件，所以下标 1 的分数为 1。</li>
	<li><code>nums[2] = 3</code>，为奇数。因此，下标 <code>j = 3</code> 满足条件，所以下标 2 的分数为 1。</li>
	<li><code>nums[3] = 4</code>，为偶数。因此，没有下标满足条件，所以下标 3 的分数为 0。</li>
</ul>

<p>因此，<code>answer = [2, 1, 1, 0]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1]</span></p>

<p><strong>输出：</strong> <span class="example-io">[0]</span></p>

<p><strong>解释：</strong></p>

<p><code>nums</code> 中只有一个元素。因此，下标 0 的分数为 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 对每个下标再扫一遍统计相反奇偶的其余元素，时间为 $O(n^2)$。 $n\le 100$ 可以接受，但答案只依赖全局的奇偶个数。
>
> 先统计偶数、奇数各有多少，记为 $\textit{cnt}[0]$、 $\textit{cnt}[1]$。扫到 $x$ 时先把自己从对应计数中去掉，再取相反奇偶的剩余个数。
>
> 这样每个下标 $O(1)$ 作答，不必重复扫描。

我们首先统计数组 $\textit{nums}$ 中偶数和奇数的数量，分别记为 $\textit{cnt}[0]$ 和 $\textit{cnt}[1]$。

然后，我们从左到右遍历数组 $\textit{nums}$，对于下标 $i$，我们先将 $\textit{cnt}[\textit{nums}[i] \bmod 2]$ 减 1，然后将 $\textit{cnt}[\textit{nums}[i] \bmod 2 \oplus 1]$ 的值赋给 $\textit{ans}[i]$。

遍历结束后，返回答案数组 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> Rescanning the rest of the array for opposite parity at every index is $O(n^2)$. That fits $n\le 100$, but the answer depends only on the global odd/even counts.
>
> Count evens and odds first as $\textit{cnt}[0]$ and $\textit{cnt}[1]$. When visiting $x$, decrement its own bucket, then write the remaining opposite-parity count.
>
> Each index is answered in constant time without a second nested scan.

We first count the number of even and odd elements in the array $\textit{nums}$, denoted as $\textit{cnt}[0]$ and $\textit{cnt}[1]$ respectively.

Then, we traverse the array $\textit{nums}$ from left to right. For index $i$, we first decrement $\textit{cnt}[\textit{nums}[i] \bmod 2]$ by 1, then assign $\textit{cnt}[\textit{nums}[i] \bmod 2 \oplus 1]$ to $\textit{ans}[i]$.

After the traversal, return the answer array $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["第一遍遍历统计全局偶数个数 cnt[0] 与奇数个数 cnt[1]"]
    A --> B["第二遍按顺序遍历每个元素 nums[i]"]
    B --> C["排除自身计数后读取相反奇偶余数 cnt[(nums[i] & 1) ^ 1]"]
    C --> D["存入结果 ans[i]"]
    D --> B
    B -->|"遍历结束"| Z(["返回每个下标的相反奇偶得分数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3917 Count Indices With Opposite Parity.js](./3917%20Count%20Indices%20With%20Opposite%20Parity.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-indices-with-opposite-parity/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function countOppositeParity(nums) {
    const cnt = Array(2).fill(0);
    for (const x of nums){
        ++cnt[x & 1];
    }
    const n = nums.length;
    const ans = Array(n).fill(0);
    for(let i = 0; i < n; ++i){
        --cnt[nums[i] & 1];
        ans[i] = cnt[nums[i] & 1 ^ 1];
    }
    return ans;
}
```

### Go

> 源码：[3917 Count Indices With Opposite Parity.go](./3917%20Count%20Indices%20With%20Opposite%20Parity.go)

```go
// @desc see:https://leetcode.com/problems/count-indices-with-opposite-parity/description/

func countOppositeParity(nums []int) []int {
    cnt := [2]int{}
    for _, x := range nums {
        cnt[x&1]++
    }
    n := len(nums)
    ans := make([]int, n)
    for i, x := range nums {
        cnt[x&1]--
        ans[i] = cnt[x&1^1]
    }
    return ans
}
```

### Rust

> 源码：[3917 Count Indices With Opposite Parity.rs](./3917%20Count%20Indices%20With%20Opposite%20Parity.rs)

```rust
// @desc see:https://leetcode.com/problems/count-indices-with-opposite-parity/description/

impl Solution {
    pub fn count_opposite_parity(nums: Vec<i32>) -> Vec<i32> {
        let mut nums = nums;
        let mut total_odds = nums.iter().map(|&num| num & 1).sum::<i32>();
        let mut total_even = nums.len() as i32 - total_odds;

        for num in &mut nums {
            *num = if *num & 1 == 0 {
                total_even -= 1;
                total_odds
            } else {
                total_odds -= 1;
                total_even
            };
        }

        nums
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3917](https://leetcode.cn/problems/count-indices-with-opposite-parity/description/) · [LeetCode #3917](https://leetcode.com/problems/count-indices-with-opposite-parity/description/)。
