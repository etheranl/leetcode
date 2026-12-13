# [3388. 统计数组中的美丽分割 (Count Beautiful Splits in an Array)](https://leetcode.cn/problems/count-beautiful-splits-in-an-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/count-beautiful-splits-in-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-beautiful-splits-in-an-array/description/) | 源码：[JavaScript](./3388%20Count%20Beautiful%20Splits%20in%20an%20Array.js) · [Go](./3388%20Count%20Beautiful%20Splits%20in%20an%20Array.go) · [Rust](./3388%20Count%20Beautiful%20Splits%20in%20an%20Array.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;。</p>

<p>如果数组&nbsp;<code>nums</code>&nbsp;的一个分割满足以下条件，我们称它是一个 <strong>美丽</strong>&nbsp;分割：</p>

<ol>
	<li>数组&nbsp;<code>nums</code>&nbsp;分为三段 <span data-keyword="subarray-nonempty">非空子数组</span>：<code>nums1</code>&nbsp;，<code>nums2</code>&nbsp;和&nbsp;<code>nums3</code>&nbsp;，三个数组&nbsp;<code>nums1</code>&nbsp;，<code>nums2</code>&nbsp;和&nbsp;<code>nums3</code>&nbsp;按顺序连接可以得到 <code>nums</code>&nbsp;。</li>
	<li>子数组&nbsp;<code>nums1</code>&nbsp;是子数组&nbsp;<code>nums2</code>&nbsp;的 <span data-keyword="array-prefix">前缀</span> <strong>或者</strong>&nbsp;<code>nums2</code>&nbsp;是&nbsp;<code>nums3</code>&nbsp;的 <span data-keyword="array-prefix">前缀</span>。</li>
</ol>

<p>请你返回满足以上条件的分割 <strong>数目</strong>&nbsp;。</p>

<p><strong>子数组</strong>&nbsp;指的是一个数组里一段连续 <strong>非空</strong>&nbsp;的元素。</p>

<p><strong>前缀</strong>&nbsp;指的是一个数组从头开始到中间某个元素结束的子数组。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,1,2,1]</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><b>解释：</b></p>

<p>美丽分割如下：</p>

<ol>
	<li><code>nums1 = [1]</code>&nbsp;，<code>nums2 = [1,2]</code>&nbsp;，<code>nums3 = [1]</code>&nbsp;。</li>
	<li><code>nums1 = [1]</code>&nbsp;，<code>nums2 = [1]</code>&nbsp;，<code>nums3 = [2,1]</code>&nbsp;。</li>
</ol>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,3,4]</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>

<p><strong>解释：</strong></p>

<p>没有美丽分割。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 5000</code></li>
	<li><code><font face="monospace">0 &lt;= nums[i] &lt;= 50</font></code></li>
</ul>

## 解题思路（中文）

### 方法一：LCP + 枚举

> **思考**
>
> 把数组切成三段，要求第一段是第二段的前缀，或第二段是第三段的前缀。 $n \le 5000$，枚举两个切点为 $O(n^2)$，但每次朴素比较前缀会再乘线性。
>
> 预处理 $\textit{lcp}[i][j]$ 为两个后缀的最长公共前缀，倒序由 $\textit{lcp}[i+1][j+1]$ 递推，之后比较变为 $O(1)$。
>
> 对切点 $(i,j)$ 检查 $\textit{lcp}[0][i] \ge i$ 或 $\textit{lcp}[i][j] \ge j-i$（并满足长度不超过后段）。

我们可以预处理 $\textit{LCP}[i][j]$ 表示 $\textit{nums}[i:]$ 和 $\textit{nums}[j:]$ 的最长公共前缀长度。初始时 $\textit{LCP}[i][j] = 0$。

接下来，我们倒序枚举 $i$ 和 $j$，对于每一对 $i$ 和 $j$，如果 $\textit{nums}[i] = \textit{nums}[j]$，那么我们可以得到 $\textit{LCP}[i][j] = \textit{LCP}[i + 1][j + 1] + 1$。

最后，我们枚举第一个子数组的结尾位置 $i$（不包括位置 $i$），以及第二个子数组的结尾位置 $j$（不包括位置 $j$），那么第一个子数组的长度为 $i$，第二个子数组的长度为 $j - i$，第三个子数组的长度为 $n - j$。如果 $i \leq j - i$ 且 $\textit{LCP}[0][i] \geq i$，或者 $j - i \leq n - j$ 且 $\textit{LCP}[i][j] \geq j - i$，那么这个分割是美丽的，答案加一。

枚举结束后，答案即为美丽的分割数目。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: LCP + Enumeration

> **Thinking**
>
> We split into three parts so that the first is a prefix of the second, or the second is a prefix of the third. With $n \le 5000$ two cut points are $O(n^2)$, but a naive prefix compare would add another linear factor.
>
> $\textit{lcp}[i][j]$ is the LCP of the two suffixes, built backward from $\textit{lcp}[i+1][j+1]$, after which a compare is $O(1)$.
>
> Cuts $(i,j)$ are beautiful when $\textit{lcp}[0][i] \ge i$ or $\textit{lcp}[i][j] \ge j-i$, with the obvious length constraints.

We can preprocess $\textit{LCP}[i][j]$ to represent the length of the longest common prefix of $\textit{nums}[i:]$ and $\textit{nums}[j:]$. Initially, $\textit{LCP}[i][j] = 0$.

Next, we enumerate $i$ and $j$ in reverse order. For each pair of $i$ and $j$, if $\textit{nums}[i] = \textit{nums}[j]$, then we can get $\textit{LCP}[i][j] = \textit{LCP}[i + 1][j + 1] + 1$.

Finally, we enumerate the ending position $i$ of the first subarray (excluding position $i$) and the ending position $j$ of the second subarray (excluding position $j$). The length of the first subarray is $i$, the length of the second subarray is $j - i$, and the length of the third subarray is $n - j$. If $i \leq j - i$ and $\textit{LCP}[0][i] \geq i$, or $j - i \leq n - j$ and $\textit{LCP}[i][j] \geq j - i$, then this split is beautiful, and we increment the answer by one.

After enumerating, the answer is the number of beautiful splits.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["倒序二维递推 lcp[i][j] 最长公共前缀表"]
    A --> B["双重循环枚举切分点 (i, j)"]
    B --> C{"lcp[0][i] ≥ i 且 j-i ≥ i?"}
    C -->|"是"| D["满足第一段为第二段前缀，ans 加 1"]
    C -->|"否"| E{"lcp[i][j] ≥ j-i 且 n-j ≥ j-i?"}
    E -->|"是"| D
    E -->|"否"| B
    D --> Z(["返回美丽分割总方案数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3388 Count Beautiful Splits in an Array.js](./3388%20Count%20Beautiful%20Splits%20in%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-beautiful-splits-in-an-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function beautifulSplits(nums) {
    const n = nums.length;
    const lcp = Array.from({
        length: n + 1
    }, ()=>Array(n + 1).fill(0));
    for(let i = n - 1; i >= 0; i--){
        for(let j = n - 1; j > i; j--){
            if (nums[i] === nums[j]) {
                lcp[i][j] = lcp[i + 1][j + 1] + 1;
            }
        }
    }
    let ans = 0;
    for(let i = 1; i < n - 1; i++){
        for(let j = i + 1; j < n; j++){
            const a = i <= j - i && lcp[0][i] >= i;
            const b = j - i <= n - j && lcp[i][j] >= j - i;
            if (a || b) {
                ans++;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[3388 Count Beautiful Splits in an Array.go](./3388%20Count%20Beautiful%20Splits%20in%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/count-beautiful-splits-in-an-array/description/

func beautifulSplits(nums []int) (ans int) {
    n := len(nums)
    lcp := make([][]int, n+1)
    for i := range lcp {
        lcp[i] = make([]int, n+1)
    }

    for i := n - 1; i >= 0; i-- {
        for j := n - 1; j > i; j-- {
            if nums[i] == nums[j] {
                lcp[i][j] = lcp[i+1][j+1] + 1
            }
        }
    }

    for i := 1; i < n-1; i++ {
        for j := i + 1; j < n; j++ {
            a := i <= j-i && lcp[0][i] >= i
            b := j-i <= n-j && lcp[i][j] >= j-i
            if a || b {
                ans++
            }
        }
    }

    return
}
```

### Rust

> 源码：[3388 Count Beautiful Splits in an Array.rs](./3388%20Count%20Beautiful%20Splits%20in%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/count-beautiful-splits-in-an-array/description/

impl Solution {
    pub fn beautiful_splits(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut lcp = vec![vec![0u16; n + 1]; n + 1];
        for i in (0..n).rev() {
            for j in ((i + 1)..n).rev() {
                if nums[i] == nums[j] {
                    lcp[i][j] = lcp[i + 1][j + 1] + 1;
                }
            }
        }

        let mut ans = 0i32;
        for i in 1..n.saturating_sub(1) {
            for j in (i + 1)..n {
                let a = i <= j - i && (lcp[0][i] as usize) >= i;
                let b = j - i <= n - j && (lcp[i][j] as usize) >= j - i;
                if a || b {
                    ans += 1;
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
- 题目来源：[力扣中文 #3388](https://leetcode.cn/problems/count-beautiful-splits-in-an-array/description/) · [LeetCode #3388](https://leetcode.com/problems/count-beautiful-splits-in-an-array/description/)。
