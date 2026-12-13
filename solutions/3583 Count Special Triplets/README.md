# [3583. 统计特殊三元组 (Count Special Triplets)](https://leetcode.cn/problems/count-special-triplets/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/count-special-triplets/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-special-triplets/description/) | 源码：[JavaScript](./3583%20Count%20Special%20Triplets.js) · [Go](./3583%20Count%20Special%20Triplets.go) · [Rust](./3583%20Count%20Special%20Triplets.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p><strong>特殊三元组 </strong>定义为满足以下条件的下标三元组 <code>(i, j, k)</code>：</p>

<ul>
	<li><code>0 &lt;= i &lt; j &lt; k &lt; n</code>，其中 <code>n = nums.length</code></li>
	<li><code>nums[i] == nums[j] * 2</code></li>
	<li><code>nums[k] == nums[j] * 2</code></li>
</ul>

<p>返回数组中&nbsp;<strong>特殊三元组&nbsp;</strong>的总数。</p>

<p>由于答案可能非常大，请返回结果对 <code>10<sup>9</sup> + 7</code> 取余数后的值。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [6,3,6]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>唯一的特殊三元组是 <code>(i, j, k) = (0, 1, 2)</code>，其中：</p>

<ul>
	<li><code>nums[0] = 6</code>, <code>nums[1] = 3</code>, <code>nums[2] = 6</code></li>
	<li><code>nums[0] = nums[1] * 2 = 3 * 2 = 6</code></li>
	<li><code>nums[2] = nums[1] * 2 = 3 * 2 = 6</code></li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [0,1,0,0]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>唯一的特殊三元组是 <code>(i, j, k) = (0, 2, 3)</code>，其中：</p>

<ul>
	<li><code>nums[0] = 0</code>, <code>nums[2] = 0</code>, <code>nums[3] = 0</code></li>
	<li><code>nums[0] = nums[2] * 2 = 0 * 2 = 0</code></li>
	<li><code>nums[3] = nums[2] * 2 = 0 * 2 = 0</code></li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [8,4,2,8,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>共有两个特殊三元组：</p>

<ul>
	<li><code>(i, j, k) = (0, 1, 3)</code>
    <ul>
    	<li><code>nums[0] = 8</code>, <code>nums[1] = 4</code>, <code>nums[3] = 8</code></li>
    	<li><code>nums[0] = nums[1] * 2 = 4 * 2 = 8</code></li>
    	<li><code>nums[3] = nums[1] * 2 = 4 * 2 = 8</code></li>
    </ul>
    </li>
    <li><code>(i, j, k) = (1, 2, 4)</code>
    <ul>
    	<li><code>nums[1] = 4</code>, <code>nums[2] = 2</code>, <code>nums[4] = 4</code></li>
    	<li><code>nums[1] = nums[2] * 2 = 2 * 2 = 4</code></li>
    	<li><code>nums[4] = nums[2] * 2 = 2 * 2 = 4</code></li>
    </ul>
    </li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举中间数字 + 哈希表

> **思考**
>
> 特殊三元组满足 $\textit{nums}[i]=\textit{nums}[k]=2\cdot \textit{nums}[j]$。枚举两端为 $O(n^2)$；改为枚举中间 $j$，左右 $2x$ 的出现次数之积即贡献。
>
> 先把全体计入 $\textit{right}$，从左扫 $x$：先从右侧减去当前，累加 $\textit{left}[2x]\cdot\textit{right}[2x]$，再把 $x$ 加入左侧。模 $10^9+7$。

我们可以枚举中间数字 $\textit{nums}[j]$，用两个哈希表 $\textit{left}$ 和 $\textit{right}$ 分别记录 $\textit{nums}[j]$ 左侧和右侧的数字出现次数。

我们首先将所有数字加入 $\textit{right}$ 中，然后从左到右遍历每个数字 $\textit{nums}[j]$，在遍历过程中：

1. 将 $\textit{nums}[j]$ 从 $\textit{right}$ 中移除。
2. 计算 $\textit{nums}[j]$ 左侧的数字 $\textit{nums}[i] = \textit{nums}[j] * 2$ 的出现次数，记为 $\textit{left}[\textit{nums}[j] * 2]$。
3. 计算 $\textit{nums}[j]$ 右侧的数字 $\textit{nums}[k] = \textit{nums}[j] * 2$ 的出现次数，记为 $\textit{right}[\textit{nums}[j] * 2]$。
4. 将 $\textit{left}[\textit{nums}[j] * 2]$ 和 $\textit{right}[\textit{nums}[j] * 2]$ 相乘，得到以 $\textit{nums}[j]$ 为中间数字的特殊三元组数量，并将结果累加到答案中。
5. 将 $\textit{nums}[j]$ 加入 $\textit{left}$ 中。

最后返回答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumerate Middle Number + Hash Table

> **Thinking**
>
> A special triple has $\textit{nums}[i]=\textit{nums}[k]=2\cdot \textit{nums}[j]$. Enumerating the two ends is quadratic. Fix the middle $j$ and multiply the counts of $2x$ on each side.
>
> Load every value into $\textit{right}$. Scan $x$ from the left: decrement it on the right, add $\textit{left}[2x]\cdot\textit{right}[2x]$, then increment it on the left. Reduce modulo $10^9+7$.

We can enumerate the middle number $\textit{nums}[j]$, and use two hash tables, $\textit{left}$ and $\textit{right}$, to record the occurrence counts of numbers to the left and right of $\textit{nums}[j]$, respectively.

First, we add all numbers to $\textit{right}$. Then, we traverse each number $\textit{nums}[j]$ from left to right. During the traversal:

1. Remove $\textit{nums}[j]$ from $\textit{right}$.
2. Count the occurrences of the number $\textit{nums}[i] = \textit{nums}[j] * 2$ to the left of $\textit{nums}[j]$, denoted as $\textit{left}[\textit{nums}[j] * 2]$.
3. Count the occurrences of the number $\textit{nums}[k] = \textit{nums}[j] * 2$ to the right of $\textit{nums}[j]$, denoted as $\textit{right}[\textit{nums}[j] * 2]$.
4. Multiply $\textit{left}[\textit{nums}[j] * 2]$ and $\textit{right}[\textit{nums}[j] * 2]$ to get the number of special triplets with $\textit{nums}[j]$ as the middle number, and add the result to the answer.
5. Add $\textit{nums}[j]$ to $\textit{left}$.

Finally, return the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["统计所有元素频次放入 right 哈希表"]
    A --> B["初始化 left 表与答案 ans = 0"]
    B --> C["从左到右扫描元素 x"]
    C --> D["先将 right[x] 减一"]
    D --> E["累加 left[2x] * right[2x] 到 ans 并取模"]
    E --> F["将 left[x] 加一后继续扫描"]
    F --> Z(["遍历结束返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3583 Count Special Triplets.js](./3583%20Count%20Special%20Triplets.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-special-triplets/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function specialTriplets(nums) {
    const left = new Map();
    const right = new Map();
    for (const x of nums){
        right.set(x, (right.get(x) || 0) + 1);
    }
    let ans = 0;
    const mod = 1e9 + 7;
    for (const x of nums){
        right.set(x, (right.get(x) || 0) - 1);
        const lx = left.get(x * 2) || 0;
        const rx = right.get(x * 2) || 0;
        ans = (ans + lx * rx % mod) % mod;
        left.set(x, (left.get(x) || 0) + 1);
    }
    return ans;
}
```

### Go

> 源码：[3583 Count Special Triplets.go](./3583%20Count%20Special%20Triplets.go)

```go
// @desc see:https://leetcode.com/problems/count-special-triplets/description/

func specialTriplets(nums []int) int {
	left := make(map[int]int)
	right := make(map[int]int)
	for _, x := range nums {
		right[x]++
	}
	ans := int64(0)
	mod := int64(1e9 + 7)
	for _, x := range nums {
		right[x]--
		ans = (ans + int64(left[x*2])*int64(right[x*2])%mod) % mod
		left[x]++
	}
	return int(ans)
}
```

### Rust

> 源码：[3583 Count Special Triplets.rs](./3583%20Count%20Special%20Triplets.rs)

```rust
// @desc see:https://leetcode.com/problems/count-special-triplets/description/

use std::collections::HashMap;

impl Solution {
    pub fn special_triplets(nums: Vec<i32>) -> i32 {
        let mut left: HashMap<i32, i64> = HashMap::new();
        let mut right: HashMap<i32, i64> = HashMap::new();

        for &x in &nums {
            *right.entry(x).or_insert(0) += 1;
        }

        let modulo: i64 = 1_000_000_007;
        let mut ans: i64 = 0;

        for &x in &nums {
            if let Some(v) = right.get_mut(&x) {
                *v -= 1;
            }

            let t = x * 2;

            let l = *left.get(&t).unwrap_or(&0);
            let r = *right.get(&t).unwrap_or(&0);

            ans = (ans + (l * r) % modulo) % modulo;

            *left.entry(x).or_insert(0) += 1;
        }

        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3583](https://leetcode.cn/problems/count-special-triplets/description/) · [LeetCode #3583](https://leetcode.com/problems/count-special-triplets/description/)。
