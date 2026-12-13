# [2006. 差的绝对值为 K 的数对数目 (Count Number of Pairs With Absolute Difference K)](https://leetcode.cn/problems/count-number-of-pairs-with-absolute-difference-k/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/count-number-of-pairs-with-absolute-difference-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-number-of-pairs-with-absolute-difference-k/description/) | 源码：[JavaScript](./2006%20Count%20Number%20of%20Pairs%20With%20Absolute%20Difference%20K.js) · [Go](./2006%20Count%20Number%20of%20Pairs%20With%20Absolute%20Difference%20K.go) · [Rust](./2006%20Count%20Number%20of%20Pairs%20With%20Absolute%20Difference%20K.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>k</code>&nbsp;，请你返回数对&nbsp;<code>(i, j)</code>&nbsp;的数目，满足&nbsp;<code>i &lt; j</code>&nbsp;且&nbsp;<code>|nums[i] - nums[j]| == k</code>&nbsp;。</p>

<p><code>|x|</code>&nbsp;的值定义为：</p>

<ul>
	<li>如果&nbsp;<code>x &gt;= 0</code>&nbsp;，那么值为&nbsp;<code>x</code>&nbsp;。</li>
	<li>如果&nbsp;<code>x &lt; 0</code>&nbsp;，那么值为&nbsp;<code>-x</code>&nbsp;。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [1,2,2,1], k = 1
<b>输出：</b>4
<b>解释：</b>差的绝对值为 1 的数对为：
- [<em><strong>1</strong></em>,<em><strong>2</strong></em>,2,1]
- [<em><strong>1</strong></em>,2,<em><strong>2</strong></em>,1]
- [1,<em><strong>2</strong></em>,2,<em><strong>1</strong></em>]
- [1,2,<em><strong>2</strong></em>,<em><strong>1</strong></em>]
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [1,3], k = 3
<b>输出：</b>0
<b>解释：</b>没有任何数对差的绝对值为 3 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>nums = [3,2,1,5,4], k = 2
<b>输出：</b>3
<b>解释：</b>差的绝对值为 2 的数对为：
- [<em><strong>3</strong></em>,2,<em><strong>1</strong></em>,5,4]
- [<em><strong>3</strong></em>,2,1,<em><strong>5</strong></em>,4]
- [3,<em><strong>2</strong></em>,1,5,<em><strong>4</strong></em>]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 200</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
	<li><code>1 &lt;= k &lt;= 99</code></li>
</ul>

## 解题思路（中文）

### 方法一：暴力枚举

> **思考**
>
> $n \le 200$，枚举全部 $i<j$ 并判断绝对值是否为 $k$，次数约 $2 \times 10^4$，约束允许。值域与 $k$ 都很小，这一方法不依赖额外结构。
>
> 双重循环直接对应题目定义，实现与正确性都直观。

我们注意到，数组 $\textit{nums}$ 的长度不超过 $200$，因此我们可以枚举所有的数对 $(i, j)$，其中 $i < j$，并判断 $|\textit{nums}[i] - \textit{nums}[j]|$ 是否等于 $k$，是则答案加一。

最后返回答案即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Brute Force Enumeration

> **Thinking**
>
> With $n \le 200$, enumerating all $i<j$ and testing $|\textit{nums}[i]-\textit{nums}[j]|=k$ is about $2 \times 10^4$ pairs, which fits. Values and $k$ are small, so no extra structure is required.
>
> The double loop matches the definition directly.

We notice that the length of the array $\textit{nums}$ does not exceed $200$, so we can enumerate all pairs $(i, j)$, where $i < j$, and check if $|\textit{nums}[i] - \textit{nums}[j]|$ equals $k$. If it does, we increment the answer by one.

Finally, we return the answer.

The time complexity is $O(n^2)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与目标差 k"]) --> A["初始化频次哈希表 cnt 与答案 ans = 0"]
    A --> B["顺序遍历数组元素 num"]
    B --> C["查询哈希表中 num - k 与 num + k 的历史频次并累加到 ans"]
    C --> D["将当前元素存入哈希表：cnt[num] 加 1"]
    D --> B
    B -->|"遍历结束"| Z(["返回满足条件的数对数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2006 Count Number of Pairs With Absolute Difference K.js](./2006%20Count%20Number%20of%20Pairs%20With%20Absolute%20Difference%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-number-of-pairs-with-absolute-difference-k/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function countKDifference(nums, k) {
    let ans = 0;
    let cnt = new Map();
    for (let num of nums){
        ans += (cnt.get(num - k) || 0) + (cnt.get(num + k) || 0);
        cnt.set(num, (cnt.get(num) || 0) + 1);
    }
    return ans;
}
```

### Go

> 源码：[2006 Count Number of Pairs With Absolute Difference K.go](./2006%20Count%20Number%20of%20Pairs%20With%20Absolute%20Difference%20K.go)

```go
// @desc see:https://leetcode.com/problems/count-number-of-pairs-with-absolute-difference-k/description/

func countKDifference(nums []int, k int) int {
	n := len(nums)
	ans := 0
	for i := 0; i < n; i++ {
		for j := i + 1; j < n; j++ {
			if abs(nums[i]-nums[j]) == k {
				ans++
			}
		}
	}
	return ans
}

func abs(x int) int {
	if x > 0 {
		return x
	}
	return -x
}
```

### Rust

> 源码：[2006 Count Number of Pairs With Absolute Difference K.rs](./2006%20Count%20Number%20of%20Pairs%20With%20Absolute%20Difference%20K.rs)

```rust
// @desc see:https://leetcode.com/problems/count-number-of-pairs-with-absolute-difference-k/description/

impl Solution {
    pub fn count_k_difference(nums: Vec<i32>, k: i32) -> i32 {
        let mut res = 0;
        let n = nums.len();
        for i in 0..n - 1 {
            for j in i..n {
                if (nums[i] - nums[j]).abs() == k {
                    res += 1;
                }
            }
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2006](https://leetcode.cn/problems/count-number-of-pairs-with-absolute-difference-k/description/) · [LeetCode #2006](https://leetcode.com/problems/count-number-of-pairs-with-absolute-difference-k/description/)。
