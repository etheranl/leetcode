# [813. 最大平均值和的分组 (Largest Sum of Averages)](https://leetcode.cn/problems/largest-sum-of-averages/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/largest-sum-of-averages/description/) · [LeetCode 英文题面](https://leetcode.com/problems/largest-sum-of-averages/description/) | 源码：[JavaScript](./813%20Largest%20Sum%20of%20Averages.js) · [Go](./813%20Largest%20Sum%20of%20Averages.go) · [Rust](./813%20Largest%20Sum%20of%20Averages.rs)

## 题目描述

<p>给定数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>k</code>&nbsp;。我们将给定的数组&nbsp;<code>nums</code>&nbsp;分成 <strong>最多</strong>&nbsp;<code>k</code>&nbsp;个非空子数组，且数组内部是连续的&nbsp;。&nbsp;<strong>分数</strong> 由每个子数组内的平均值的总和构成。</p>

<p>注意我们必须使用 <code>nums</code> 数组中的每一个数进行分组，并且分数不一定需要是整数。</p>

<p>返回我们所能得到的最大 <strong>分数</strong> 是多少。答案误差在&nbsp;<code>10<sup>-6</sup></code>&nbsp;内被视为是正确的。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> nums = [9,1,2,3,9], k = 3
<strong>输出:</strong> 20.00000
<strong>解释:</strong> 
nums 的最优分组是[9], [1, 2, 3], [9]. 得到的分数是 9 + (1 + 2 + 3) / 3 + 9 = 20. 
我们也可以把 nums 分成[9, 1], [2], [3, 9]. 
这样的分组得到的分数为 5 + 2 + 6 = 13, 但不是最大值.
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> nums = [1,2,3,4,5,6,7], k = 4
<strong>输出:</strong> 20.50000
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= k &lt;= nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 记忆化搜索

> **思考**
>
> 把数组分成至多 $k$ 段、最大化各段平均值之和。段的分界未知，朴素子集划分过多； $n,k\le 100$，按「从 $i$ 起还剩 $k$ 段」搜索并记忆化即可。
>
> 前缀和使一段 $[i,j)$ 的平均值 $O(1)$ 可得。 $k=1$ 时整段只能作为最后一组；否则枚举第一段右端，递归剩余。

我们可以先预处理得到前缀和数组 $s$，方便快速得到子数组的和。

接下来，我们设计一个函数 $\textit{dfs}(i, k)$，表示从数组下标 $i$ 开始，最多分成 $k$ 组的最大平均值和。答案为 $\textit{dfs}(0, k)$。

函数 $\textit{dfs}(i, k)$ 的执行逻辑如下：

当 $i = n$ 时，表示已经遍历到数组末尾，此时返回 $0$。

当 $k = 1$ 时，表示只剩下一组，此时返回从下标 $i$ 开始到数组末尾的平均值。

否则，我们在 $[i + 1, n)$ 的区间内枚举下一个分组的开始位置 $j$，计算从 $i$ 到 $j - 1$ 的平均值 $\frac{s[j] - s[i]}{j - i}$，加上 $\textit{dfs}(j, k - 1)$ 的结果，取所有结果的最大值。

时间复杂度 $O(n^2k)$，空间复杂度 $O(nk)$。其中 $n$ 表示数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Memoized Search

> **Thinking**
>
> We split the array into at most $k$ contiguous groups and maximize the sum of group averages. The cut positions are unknown; $n,k\le 100$ allow a memoized search on “from index $i$ with $k$ groups left”.
>
> Prefix sums make a group average $O(1)$. When $k=1$ the suffix is one group; otherwise we try every end of the first group and recurse.

We can preprocess to obtain the prefix sum array $s$, which allows us to quickly get the sum of subarrays.

Next, we design a function $\textit{dfs}(i, k)$, which represents the maximum sum of averages when dividing the array starting from index $i$ into at most $k$ groups. The answer is $\textit{dfs}(0, k)$.

The execution logic of the function $\textit{dfs}(i, k)$ is as follows:

- When $i = n$, it means we have traversed to the end of the array, and we return $0$.
- When $k = 1$, it means there is only one group left, and we return the average value from index $i$ to the end of the array.
- Otherwise, we enumerate the starting position $j$ of the next group in the interval $[i + 1, n)$, calculate the average value from $i$ to $j - 1$ as $\frac{s[j] - s[i]}{j - i}$, add the result of $\textit{dfs}(j, k - 1)$, and take the maximum value of all results.

The time complexity is $O(n^2k)$, and the space complexity is $O(nk)$, where $n$ represents the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与最多组数 k"]) --> A["预处理前缀和数组 s 与记忆表 f[n][k+1]"]
    A --> B["定义 dfs(i, k) 求后缀 [i..n-1] 分至多 k 组最大均值和"]
    B --> C{"k 等于 1?"}
    C -->|"是"| D["整段归为一组：返回 (s[n] - s[i]) / (n - i)"]
    C -->|"否"| E["枚举分割点 j，取段均值 + dfs(j, k-1) 最大值"]
    E --> F["结果存入 f[i][k] 并返回"]
    D --> Z(["最终返回 dfs(0, k)"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[813 Largest Sum of Averages.js](./813%20Largest%20Sum%20of%20Averages.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/largest-sum-of-averages/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function largestSumOfAverages(nums, k) {
    const n = nums.length;
    const s = Array(n + 1).fill(0);
    for(let i = 0; i < n; i++){
        s[i + 1] = s[i] + nums[i];
    }
    const f = Array.from({
        length: n
    }, ()=>Array(k + 1).fill(0));
    const dfs = (i, k)=>{
        if (i === n) {
            return 0;
        }
        if (f[i][k] > 0) {
            return f[i][k];
        }
        if (k === 1) {
            return (s[n] - s[i]) / (n - i);
        }
        for(let j = i + 1; j < n; j++){
            f[i][k] = Math.max(f[i][k], dfs(j, k - 1) + (s[j] - s[i]) / (j - i));
        }
        return f[i][k];
    };
    return dfs(0, k);
}
```

### Go

> 源码：[813 Largest Sum of Averages.go](./813%20Largest%20Sum%20of%20Averages.go)

```go
// @desc see:https://leetcode.com/problems/largest-sum-of-averages/description/

func largestSumOfAverages(nums []int, k int) float64 {
	n := len(nums)
	s := make([]int, n+1)
	for i, x := range nums {
		s[i+1] = s[i] + x
	}
	f := make([][]float64, n)
	for i := range f {
		f[i] = make([]float64, k+1)
	}
	var dfs func(int, int) float64
	dfs = func(i, k int) float64 {
		if i == n {
			return 0
		}
		if f[i][k] > 0 {
			return f[i][k]
		}
		if k == 1 {
			return float64(s[n]-s[i]) / float64(n-i)
		}
		ans := 0.0
		for j := i + 1; j < n; j++ {
			ans = math.Max(ans, float64(s[j]-s[i])/float64(j-i)+dfs(j, k-1))
		}
		f[i][k] = ans
		return ans
	}
	return dfs(0, k)
}
```

### Rust

> 源码：[813 Largest Sum of Averages.rs](./813%20Largest%20Sum%20of%20Averages.rs)

```rust
// @desc see:https://leetcode.com/problems/largest-sum-of-averages/description/

impl Solution {
    pub fn largest_sum_of_averages(nums: Vec<i32>, k: i32) -> f64 {
        let n = nums.len() as u32;
        let k = k.cast_unsigned();

        let cumulative_sums = {
            let mut sum = 0;

            nums.iter()
                .map(|&num| {
                    sum += num;

                    f64::from(sum)
                })
                .collect::<Vec<_>>()
        };

        let get_average = |start, end| {
            (cumulative_sums[end as usize - 1] - cumulative_sums[start as usize - 1]) / f64::from(end - start)
        };

        let mut cache = (1..)
            .zip(&cumulative_sums)
            .map(|(count, &sum)| sum / f64::from(count))
            .collect::<Vec<_>>();

        for max_count in 2..=k {
            for length in (max_count..=n).rev() {
                cache[length as usize - 1] = (max_count - 1..)
                    .zip(&cache[max_count as usize - 2..length as usize - 1])
                    .map(|(start, &max_sum)| max_sum + get_average(start, length))
                    .max_by(|lhs, rhs| lhs.partial_cmp(rhs).unwrap())
                    .unwrap();
            }
        }

        *cache.last().unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #813](https://leetcode.cn/problems/largest-sum-of-averages/description/) · [LeetCode #813](https://leetcode.com/problems/largest-sum-of-averages/description/)。
