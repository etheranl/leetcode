# [1043. 分隔数组以得到最大和 (Partition Array for Maximum Sum)](https://leetcode.cn/problems/partition-array-for-maximum-sum/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/partition-array-for-maximum-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/partition-array-for-maximum-sum/description/) | 源码：[JavaScript](./1043%20Partition%20Array%20for%20Maximum%20Sum.js) · [Go](./1043%20Partition%20Array%20for%20Maximum%20Sum.go) · [Rust](./1043%20Partition%20Array%20for%20Maximum%20Sum.rs)

## 题目描述

<p>给你一个整数数组 <code>arr</code>，请你将该数组分隔为长度 <strong>最多 </strong>为 k 的一些（连续）子数组。分隔完成后，每个子数组的中的所有值都会变为该子数组中的最大值。</p>

<p>返回将数组分隔变换后能够得到的元素最大和。本题所用到的测试用例会确保答案是一个 32 位整数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,15,7,9,2,5,10], k = 3
<strong>输出：</strong>84
<strong>解释：</strong>数组变为 [15,15,15,9,10,10,10]</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,4,1,5,7,3,6,1,9,9,3], k = 4
<strong>输出：</strong>83
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>arr = [1], k = 1
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr.length &lt;= 500</code></li>
	<li><code>0 &lt;= arr[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= arr.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 划分方案数为指数， $n\le 500$、 $k\le n$ 不能枚举全部切法。最后一段长度至多为 $k$，其贡献等于该段最大值乘长度，之前的部分是规模更小的同类问题。
>
> 令 $f[i]$ 为前 $i$ 个元素的最大和。从 $i$ 往左枚举最后一段起点 $j$，同时维护段内最大值 $mx$，用 $f[j-1]+mx\cdot(i-j+1)$ 更新。
>
> 按 $i$ 递增填表，答案为 $f[n]$。

我们定义 $f[i]$ 表示将数组的前 $i$ 个元素分隔成若干个子数组，最终的最大元素和。初始时 $f[i]=0$，答案为 $f[n]$。

我们考虑如何计算 $f[i]$，其中 $i \geq 1$。

对于 $f[i]$，它的最后一个元素是 $\textit{arr}[i-1]$。由于每个子数组的长度最多为 $k$，并且我们需要求得子数组中的最大值，因此，我们可以从右往左枚举最后一个子数组的第一个元素 $\textit{arr}[j - 1]$，其中 $\max(0, i - k) \lt j \leq i$，过程中维护一个变量 $mx$，表示最后一个子数组中的最大值，那么状态转移方程为：

$$
f[i] = \max\{f[i], f[j - 1] + mx \times (i - j + 1)\}
$$

最终的答案即为 $f[n]$。

时间复杂度 $O(nk)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> The number of partitions is exponential; $n\le 500$ and $k\le n$ forbid listing them. The last piece has length at most $k$ and contributes its maximum times that length; the prefix is the same problem on a smaller array.
>
> $f[i]$ is the best sum of the first $i$ elements. Walking $j$ left from $i$ keeps the piece maximum $mx$ and tries $f[j-1]+mx\cdot(i-j+1)$.
>
> Filling $i$ increasingly yields $f[n]$.

We define $f[i]$ to represent the maximum element sum of the first $i$ elements of the array after separating them into several subarrays. At the beginning, $f[i]=0$, and the answer is $f[n]$.

We consider how to calculate $f[i]$, where $i \geq 1$.

For $f[i]$, its last element is $\textit{arr}[i-1]$. Since the maximum length of each subarray is $k$, and we need to find the maximum value in the subarray, we can enumerate the first element $\textit{arr}[j - 1]$ of the last subarray from right to left, where $\max(0, i - k) \lt j \leq i$, and maintain a variable $mx$ during the process to represent the maximum value in the subarray. The state transition equation is:

$$
f[i] = \max\{f[i], f[j - 1] + mx \times (i - j + 1)\}
$$

The final answer is $f[n]$.

The time complexity is $O(nk)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{arr}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 arr 与最大长度 k"]) --> A["初始化 f[0..n] 为 0"]
    A --> B["外层枚举右端 i 从 1 到 n"]
    B --> C["内层倒推段起点 j 最多 k 步, 维护段内最大值 mx"]
    C --> D["转移 f[i] = max(f[i], f[j-1] + mx * (i - j + 1))"]
    D --> C
    C -->|"内层结束"| B
    B -->|"填表完成"| Z(["返回 f[n]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1043 Partition Array for Maximum Sum.js](./1043%20Partition%20Array%20for%20Maximum%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/partition-array-for-maximum-sum/description/
 */

/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
function maxSumAfterPartitioning(arr, k) {
    const n = arr.length;
    const f = new Array(n + 1).fill(0);
    for(let i = 1; i <= n; ++i){
        let mx = 0;
        for(let j = i; j > Math.max(0, i - k); --j){
            mx = Math.max(mx, arr[j - 1]);
            f[i] = Math.max(f[i], f[j - 1] + mx * (i - j + 1));
        }
    }
    return f[n];
}
```

### Go

> 源码：[1043 Partition Array for Maximum Sum.go](./1043%20Partition%20Array%20for%20Maximum%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/partition-array-for-maximum-sum/description/

func maxSumAfterPartitioning(arr []int, k int) int {
	n := len(arr)
	f := make([]int, n+1)
	for i := 1; i <= n; i++ {
		mx := 0
		for j := i; j > max(0, i-k); j-- {
			mx = max(mx, arr[j-1])
			f[i] = max(f[i], f[j-1]+mx*(i-j+1))
		}
	}
	return f[n]
}
```

### Rust

> 源码：[1043 Partition Array for Maximum Sum.rs](./1043%20Partition%20Array%20for%20Maximum%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/partition-array-for-maximum-sum/description/

struct Cache {
    data: Box<[u32]>,
    mask: usize,
    length: usize,
}

impl Cache {
    fn new(min_capacity: usize) -> Self {
        let capacity = min_capacity.next_power_of_two();

        Self {
            data: vec![0; capacity].into_boxed_slice(),
            mask: capacity - 1,
            length: 0,
        }
    }

    fn push(&mut self, value: u32) {
        self.data[self.length & self.mask] = value;
        self.length += 1;
    }

    fn get(&self, index: usize) -> u32 {
        self.data[index & self.mask]
    }

    fn last(&self) -> u32 {
        self.get(self.length - 1)
    }
}

impl Solution {
    pub fn max_sum_after_partitioning(arr: Vec<i32>, k: i32) -> i32 {
        let k = k as usize;
        let mut cache = Cache::new(k);

        for i in 1..=arr.len() {
            let mut subarray_length = 0;
            let mut max_subarray = 0;
            let mut max = 0;

            for &num in arr[i.saturating_sub(k)..i].iter().rev() {
                let num = num.cast_unsigned();

                subarray_length += 1;
                max_subarray = max_subarray.max(num);
                max = max.max(cache.get((i - 1).wrapping_sub(subarray_length)) + max_subarray * subarray_length as u32);
            }

            cache.push(max);
        }

        cache.last() as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1043](https://leetcode.cn/problems/partition-array-for-maximum-sum/description/) · [LeetCode #1043](https://leetcode.com/problems/partition-array-for-maximum-sum/description/)。
