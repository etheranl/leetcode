# [2134. 最少交换次数来组合所有的 1 II (Minimum Swaps to Group All 1's Together II)](https://leetcode.cn/problems/minimum-swaps-to-group-all-1s-together-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-swaps-to-group-all-1s-together-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-swaps-to-group-all-1s-together-ii/description/) | 源码：[JavaScript](./2134%20Minimum%20Swaps%20to%20Group%20All%201's%20Together%20II.js) · [Go](./2134%20Minimum%20Swaps%20to%20Group%20All%201's%20Together%20II.go) · [Rust](./2134%20Minimum%20Swaps%20to%20Group%20All%201's%20Together%20II.rs)

## 题目描述

<p><strong>交换</strong> 定义为选中一个数组中的两个 <strong>互不相同</strong> 的位置并交换二者的值。</p>

<p><strong>环形</strong> 数组是一个数组，可以认为 <strong>第一个</strong> 元素和 <strong>最后一个</strong> 元素 <strong>相邻</strong> 。</p>

<p>给你一个 <strong>二进制环形</strong> 数组 <code>nums</code> ，返回在 <strong>任意位置</strong> 将数组中的所有 <code>1</code> 聚集在一起需要的最少交换次数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [0,1,0,1,1,0,0]
<strong>输出：</strong>1
<strong>解释：</strong>这里列出一些能够将所有 1 聚集在一起的方案：
[0,<strong><em>0</em></strong>,<em><strong>1</strong></em>,1,1,0,0] 交换 1 次。
[0,1,<em><strong>1</strong></em>,1,<em><strong>0</strong></em>,0,0] 交换 1 次。
[1,1,0,0,0,0,1] 交换 2 次（利用数组的环形特性）。
无法在交换 0 次的情况下将数组中的所有 1 聚集在一起。
因此，需要的最少交换次数为 1 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [0,1,1,1,0,0,1,1,0]
<strong>输出：</strong>2
<strong>解释：</strong>这里列出一些能够将所有 1 聚集在一起的方案：
[1,1,1,0,0,0,0,1,1] 交换 2 次（利用数组的环形特性）。
[1,1,1,1,1,0,0,0,0] 交换 2 次。
无法在交换 0 次或 1 次的情况下将数组中的所有 1 聚集在一起。
因此，需要的最少交换次数为 2 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>nums = [1,1,0,0,1]
<strong>输出：</strong>0
<strong>解释：</strong>得益于数组的环形特性，所有的 1 已经聚集在一起。
因此，需要的最少交换次数为 0 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>nums[i]</code> 为 <code>0</code> 或者 <code>1</code></li>
</ul>

## 解题思路（中文）

### 方法一：滑动窗口

> **思考**
>
> 环形数组中把全部 $1$ 换到一起，等价于找一个长度为 $k=\textit{count}(1)$ 的窗口，使其中 $1$ 最多，答案为 $k$ 减该最大值。枚举所有窗口若每次重算计数则为二次。
>
> 窗口长度固定，环形只要把下标对 $n$ 取模继续滑 $k$ 步。先统计前 $k$ 个 $1$ 的个数，再每次加右端、减左端。
>
> 扫完一圈后返回 $k-mx$。

我们先统计数组中 $1$ 的个数，记为 $k$，那么题目实际上就是求一个长度为 $k$ 的环形子数组，使得子数组中 $1$ 的个数最多，那么最少交换次数就是 $k$ 减去子数组中 $1$ 的个数最多的那个子数组中 $1$ 的个数。

我们可以使用滑动窗口来解决这个问题，首先统计数组中前 $k$ 个元素中 $1$ 的个数，记为 $\textit{cnt}$，然后我们维护一个长度为 $k$ 的滑动窗口，每次向右移动一个位置，更新 $\textit{cnt}$，同时更新最大的 $\textit{cnt}$ 值，即 $mx = \max(mx, \textit{cnt})$，最后答案就是 $k - mx$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sliding Window

> **Thinking**
>
> Grouping all $1$s on a circle is equivalent to a window of length $k=\textit{count}(1)$ that contains as many $1$s as possible; the answer is $k$ minus that maximum. Recounting every window is quadratic.
>
> A fixed-length circular window is a modular slide of $k$ extra steps. Count $1$s in the first $k$ cells, then add the entering index and drop the leaving one.
>
> After a full pass return $k-mx$.

First, we count the number of $1$s in the array, denoted as $k$. The problem is actually asking for a circular subarray of length $k$ that contains the maximum number of $1$s. Therefore, the minimum number of swaps is $k$ minus the maximum number of $1$s in that subarray.

We can solve this problem using a sliding window. First, we count the number of $1$s in the first $k$ elements of the array, denoted as $\textit{cnt}$. Then, we maintain a sliding window of length $k$. Each time we move the window one position to the right, we update $\textit{cnt}$ and simultaneously update the maximum $\textit{cnt}$ value, i.e., $mx = \max(mx, \textit{cnt})$. Finally, the answer is $k - mx$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入环形数组 nums, 统计 1 总数 k"]) --> A["计算初始窗口 [0, k-1] 内 0 的个数 cnt, 置 minZ = cnt"]
    A --> B["滑窗 i 从 k 到 n + k - 1, 右端取模 i % n"]
    B --> C["移出左端 nums[i - k] 并移入右端 nums[i % n], 更新 cnt"]
    C --> D["更新最小 0 个数 minZ = min(minZ, cnt)"]
    D --> E{"滑窗遍历完成?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回最少交换次数 minZ"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2134 Minimum Swaps to Group All 1's Together II.js](./2134%20Minimum%20Swaps%20to%20Group%20All%201's%20Together%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-swaps-to-group-all-1s-together-ii/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minSwaps(nums) {
    const n = nums.length;
    const k = nums.reduce((a, b) => a + b, 0);
    let cnt = k - nums.slice(0, k).reduce((a, b) => a + b, 0);
    let min = cnt;

    for (let i = k; i < n + k; i++) {
        cnt += nums[i - k] - nums[i % n];
        min = Math.min(min, cnt);
    }

    return min;
}
```

### Go

> 源码：[2134 Minimum Swaps to Group All 1's Together II.go](./2134%20Minimum%20Swaps%20to%20Group%20All%201's%20Together%20II.go)

```go
// @desc see:https://leetcode.com/problems/minimum-swaps-to-group-all-1s-together-ii/description/

func minSwaps(nums []int) int {
	k := 0
	for _, x := range nums {
		k += x
	}
	cnt := 0
	for i := 0; i < k; i++ {
		cnt += nums[i]
	}
	mx := cnt
	n := len(nums)
	for i := k; i < n+k; i++ {
		cnt += nums[i%n] - nums[(i-k+n)%n]
		mx = max(mx, cnt)
	}
	return k - mx
}
```

### Rust

> 源码：[2134 Minimum Swaps to Group All 1's Together II.rs](./2134%20Minimum%20Swaps%20to%20Group%20All%201's%20Together%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-swaps-to-group-all-1s-together-ii/description/

impl Solution {
    pub fn min_swaps(nums: Vec<i32>) -> i32 {
        let k: i32 = nums.iter().sum();
        let n: usize = nums.len();
        let mut cnt: i32 = 0;
        for i in 0..k {
            cnt += nums[i as usize];
        }
        let mut mx: i32 = cnt;
        for i in k..(n as i32) + k {
            cnt += nums[(i % (n as i32)) as usize]
                - nums[((i - k + (n as i32)) % (n as i32)) as usize];
            mx = mx.max(cnt);
        }
        return k - mx;
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2134](https://leetcode.cn/problems/minimum-swaps-to-group-all-1s-together-ii/description/) · [LeetCode #2134](https://leetcode.com/problems/minimum-swaps-to-group-all-1s-together-ii/description/)。
