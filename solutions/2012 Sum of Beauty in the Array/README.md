# [2012. 数组美丽值求和 (Sum of Beauty in the Array)](https://leetcode.cn/problems/sum-of-beauty-in-the-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-beauty-in-the-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-beauty-in-the-array/description/) | 源码：[JavaScript](./2012%20Sum%20of%20Beauty%20in%20the%20Array.js) · [Go](./2012%20Sum%20of%20Beauty%20in%20the%20Array.go) · [Rust](./2012%20Sum%20of%20Beauty%20in%20the%20Array.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code> 。对于每个下标 <code>i</code>（<code>1 &lt;= i &lt;= nums.length - 2</code>），<code>nums[i]</code> 的 <strong>美丽值</strong> 等于：</p>

<ul>
	<li><code>2</code>，对于所有 <code>0 &lt;= j &lt; i</code> 且 <code>i &lt; k &lt;= nums.length - 1</code> ，满足 <code>nums[j] &lt; nums[i] &lt; nums[k]</code></li>
	<li><code>1</code>，如果满足 <code>nums[i - 1] &lt; nums[i] &lt; nums[i + 1]</code> ，且不满足前面的条件</li>
	<li><code>0</code>，如果上述条件全部不满足</li>
</ul>

<p>返回符合 <code>1 &lt;= i &lt;= nums.length - 2</code> 的所有<em> </em><code>nums[i]</code><em> </em>的 <strong>美丽值的总和</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [1,2,3]
<strong>输出：</strong>2
<strong>解释：</strong>对于每个符合范围 1 &lt;= i &lt;= 1 的下标 i :
- nums[1] 的美丽值等于 2
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [2,4,6,4]
<strong>输出：</strong>1
<strong>解释：</strong>对于每个符合范围 1 &lt;= i &lt;= 2 的下标 i :
- nums[1] 的美丽值等于 1
- nums[2] 的美丽值等于 0
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>nums = [3,2,1]
<strong>输出：</strong>0
<strong>解释：</strong>对于每个符合范围 1 &lt;= i &lt;= 1 的下标 i :
- nums[1] 的美丽值等于 0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：预处理右侧最小值 + 遍历维护左侧最大值

> **思考**
>
> $n \le 10^5$，对每个 $i$ 再扫左右最值会达到平方。美丽度 $2$ 要求 $\textit{nums}[i]$ 严格大于左侧全部、小于右侧全部；美丽度 $1$ 只看相邻。
>
> 右侧最小值可预处理： $\textit{right}[i]$ 为后缀最小。左侧最大值在从左往右扫描时用变量 $l$ 维护。
>
> 对每个中间下标先用 $l$ 与 $\textit{right}[i+1]$ 判定 $2$ 分，否则再看相邻三项是否严格递增。

我们可以预处理出右侧最小值数组 $\textit{right}$，其中 $\textit{right}[i]$ 表示 $\textit{nums}[i..n-1]$ 中的最小值。

然后我们从左到右遍历数组 $\textit{nums}$，同时维护左侧最大值 $l$。对于每个位置 $i$，我们判断 $l < \textit{nums}[i] < \textit{right}[i + 1]$ 是否成立，如果成立则将 $2$ 累加至答案，否则判断 $\textit{nums}[i - 1] < \textit{nums}[i] < \textit{nums}[i + 1]$ 是否成立，如果成立则将 $1$ 累加至答案。

遍历结束后即可得到答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Preprocessing Right Minimum + Traversing to Maintain Left Maximum

> **Thinking**
>
> With $n \le 10^5$, rescanning left/right extrema per $i$ is quadratic. Beauty $2$ needs $\textit{nums}[i]$ strictly above every left value and below every right value; beauty $1$ only looks at neighbors.
>
> Suffix minima $\textit{right}[i]$ are precomputed; a running $l$ tracks the left maximum.
>
> Each middle index first tests $l < \textit{nums}[i] < \textit{right}[i+1]$ for $2$, else the adjacent triple for $1$.

We can preprocess the right minimum array $\textit{right}$, where $\textit{right}[i]$ represents the minimum value in $\textit{nums}[i..n-1]$.

Then we traverse the array $\textit{nums}$ from left to right, while maintaining the maximum value $l$ on the left. For each position $i$, we judge whether $l < \textit{nums}[i] < \textit{right}[i + 1]$ holds. If it does, we add $2$ to the answer. Otherwise, we judge whether $\textit{nums}[i - 1] < \textit{nums}[i] < \textit{nums}[i + 1]$ holds. If it does, we add $1$ to the answer.

After the traversal, we can get the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["预处理后缀最小值数组 right，初始化 l = nums[0], ans = 0"]
    A --> B["遍历下标 i = 1 到 n - 2"]
    B --> C{"l 小于 nums[i] 且 nums[i] 小于 right[i + 1]?"}
    C -->|"是"| D["ans 加 2"]
    C -->|"否"| E{"nums[i - 1] 小于 nums[i] 且 nums[i] 小于 nums[i + 1]?"}
    E -->|"是"| F["ans 加 1"]
    D --> G["更新 l = max(l, nums[i])"]
    F --> G
    E -->|"否"| G
    G --> B
    B -->|"遍历结束"| Z(["返回美丽值总和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2012 Sum of Beauty in the Array.js](./2012%20Sum%20of%20Beauty%20in%20the%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-beauty-in-the-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function sumOfBeauties(nums) {
    const n = nums.length;
    const right = Array(n).fill(nums[n - 1]);
    for(let i = n - 2; i; --i){
        right[i] = Math.min(right[i + 1], nums[i]);
    }
    let ans = 0;
    for(let i = 1, l = nums[0]; i < n - 1; ++i){
        const r = right[i + 1];
        if (l < nums[i] && nums[i] < r) {
            ans += 2;
        } else if (nums[i - 1] < nums[i] && nums[i] < nums[i + 1]) {
            ans += 1;
        }
        l = Math.max(l, nums[i]);
    }
    return ans;
}
```

### Go

> 源码：[2012 Sum of Beauty in the Array.go](./2012%20Sum%20of%20Beauty%20in%20the%20Array.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-beauty-in-the-array/description/

func sumOfBeauties(nums []int) (ans int) {
	n := len(nums)
	right := make([]int, n)
	right[n-1] = nums[n-1]
	for i := n - 2; i > 0; i-- {
		right[i] = min(right[i+1], nums[i])
	}
	for i, l := 1, nums[0]; i < n-1; i++ {
		r := right[i+1]
		if l < nums[i] && nums[i] < r {
			ans += 2
		} else if nums[i-1] < nums[i] && nums[i] < nums[i+1] {
			ans++
		}
		l = max(l, nums[i])
	}
	return
}
```

### Rust

> 源码：[2012 Sum of Beauty in the Array.rs](./2012%20Sum%20of%20Beauty%20in%20the%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-beauty-in-the-array/description/

impl Solution {
    pub fn sum_of_beauties(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut right: Vec<i32> = vec![0; n];
        right[n - 1] = nums[n - 1];
        for i in (1..n - 1).rev() {
            right[i] = right[i + 1].min(nums[i]);
        }
        let mut ans = 0;
        let mut l = nums[0];
        for i in 1..n - 1 {
            let r = right[i + 1];
            if l < nums[i] && nums[i] < r {
                ans += 2;
            } else if nums[i - 1] < nums[i] && nums[i] < nums[i + 1] {
                ans += 1;
            }
            l = l.max(nums[i]);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2012](https://leetcode.cn/problems/sum-of-beauty-in-the-array/description/) · [LeetCode #2012](https://leetcode.com/problems/sum-of-beauty-in-the-array/description/)。
