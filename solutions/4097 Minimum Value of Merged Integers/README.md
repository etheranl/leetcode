# [4097. 合并整数后的最小值 (Minimum Value of Merged Integers)](https://leetcode.cn/problems/minimum-value-of-merged-integers/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-value-of-merged-integers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-value-of-merged-integers/description/) | 源码：[JavaScript](./4097%20Minimum%20Value%20of%20Merged%20Integers.js) · [Go](./4097%20Minimum%20Value%20of%20Merged%20Integers.go) · [Rust](./4097%20Minimum%20Value%20of%20Merged%20Integers.rs)

## 题目描述

<p>给你一个长度为偶数 <code>n</code> 的整数数组 <code>nums</code>。</p>

<p>你需要将 <code>nums</code> 中的元素两两<strong>合并</strong>：将 <code>nums[0]</code> 与 <code>nums[1]</code> 合并，将 <code>nums[2]</code> 与 <code>nums[3]</code> 合并，依此类推，直到将 <code>nums[n - 2]</code> 与 <code>nums[n - 1]</code> 合并。</p>

<p>返回所有合并后得到的整数中的<strong>最小值</strong>。</p>

<p><strong>合并</strong>两个整数，是指将第二个整数的所有十进制数位拼接在第一个整数的所有十进制数位之后。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [23,55,42,21]</span></p>

<p><strong>输出：</strong> <span class="example-io">2355</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>将 <code>nums[0] = 23</code> 与 <code>nums[1] = 55</code> 合并，得到 2355。</li>
	<li>将 <code>nums[2] = 42</code> 与 <code>nums[3] = 21</code> 合并，得到 4221。</li>
	<li>合并后得到的整数中的最小值为 <code>min(2355, 4221) = 2355</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [34,7,11,11]</span></p>

<p><strong>输出：</strong> <span class="example-io">347</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>将 <code>nums[0] = 34</code> 与 <code>nums[1] = 7</code> 合并，得到 347。</li>
	<li>将 <code>nums[2] = 11</code> 与 <code>nums[3] = 11</code> 合并，得到 1111。</li>
	<li>合并后得到的整数中的最小值为 <code>min(347, 1111) = 347</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [9,20]</span></p>

<p><strong>输出：</strong> <span class="example-io">920</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>将 <code>nums[0] = 9</code> 与 <code>nums[1] = 20</code> 合并，得到 920。</li>
	<li>合并后只有一个整数，因此最小值为 920。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n == nums.length &lt;= 100</code></li>
	<li><code>n</code> 为偶数</li>
	<li><code>1 &lt;= nums[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 数组长度不超过 $100$，每个数至多有 $4$ 位十进制数字，合并后的数至多 $8$ 位，都在标准整数范围内。直接按题意把相邻的一对数转成字符串拼接后再转回整数，取所有合并结果的最小值即可。

我们以步长 $2$ 遍历数组 $\textit{nums}$，每次将 $\textit{nums}[i]$ 和 $\textit{nums}[i + 1]$ 转换为字符串拼接后再转回整数，维护所有合并结果的最小值并返回。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The array length is at most $100$ and each element has at most $4$ decimal digits, so every merged number has at most $8$ digits and fits in a standard integer. We can directly convert each adjacent pair to strings, concatenate them, parse the result back as an integer, and take the minimum over all pairs.

We iterate through the array $\textit{nums}$ with a step of $2$. At each step, we convert $\textit{nums}[i]$ and $\textit{nums}[i + 1]$ to strings, concatenate them, and parse the concatenated string back into an integer, maintaining and returning the minimum value among all merged results.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入偶数长度数组 nums"]) --> A["初始化最小值 ans = MAX_SAFE_INTEGER"]
    A --> B["以步长 2 遍历下标 i"]
    B --> C["将 nums[i] 与 nums[i+1] 转为字符串拼接后再转整数"]
    C --> D["更新 ans = min(ans, 合并整数)"]
    D --> E{"是否还有下一对?"}
    E -->|"是"| B
    E -->|"否"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4097 Minimum Value of Merged Integers.js](./4097%20Minimum%20Value%20of%20Merged%20Integers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-value-of-merged-integers/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minMergedInteger(nums) {
    let ans = Number.MAX_SAFE_INTEGER;
    for(let i = 0; i < nums.length; i += 2){
        ans = Math.min(ans, Number(String(nums[i]) + nums[i + 1]));
    }
    return ans;
}
```

### Go

> 源码：[4097 Minimum Value of Merged Integers.go](./4097%20Minimum%20Value%20of%20Merged%20Integers.go)

```go
// @desc see:https://leetcode.com/problems/minimum-value-of-merged-integers/description/

func minMergedInteger(nums []int) int {
	ans := math.MaxInt32
	for i := 0; i < len(nums); i += 2 {
		v, _ := strconv.Atoi(strconv.Itoa(nums[i]) + strconv.Itoa(nums[i+1]))
		ans = min(ans, v)
	}
	return ans
}
```

### Rust

> 源码：[4097 Minimum Value of Merged Integers.rs](./4097%20Minimum%20Value%20of%20Merged%20Integers.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-value-of-merged-integers/description/

impl Solution {
    pub fn min_merged_integer(nums: Vec<i32>) -> i32 {
        nums.as_chunks::<2>()
            .0
            .iter()
            .fold(u32::MAX, |min, &[x, y]| {
                let x = x.cast_unsigned();
                let y = y.cast_unsigned();

                min.min(x * u32::pow(10, y.ilog10() + 1) + y)
            })
            .cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4097](https://leetcode.cn/problems/minimum-value-of-merged-integers/description/) · [LeetCode #4097](https://leetcode.com/problems/minimum-value-of-merged-integers/description/)。
