# [3751. 范围内总波动值 I (Total Waviness of Numbers in Range I)](https://leetcode.cn/problems/total-waviness-of-numbers-in-range-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`动态规划`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/total-waviness-of-numbers-in-range-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/total-waviness-of-numbers-in-range-i/description/) | 源码：[JavaScript](./3751%20Total%20Waviness%20of%20Numbers%20in%20Range%20I.js) · [Go](./3751%20Total%20Waviness%20of%20Numbers%20in%20Range%20I.go) · [Rust](./3751%20Total%20Waviness%20of%20Numbers%20in%20Range%20I.rs)

## 题目描述

<p>给你两个整数 <code>num1</code> 和 <code>num2</code>，表示一个 <strong>闭</strong> 区间 <code>[num1, num2]</code>。</p>

<p>一个数字的 <strong>波动值</strong> 定义为该数字中 <strong>峰</strong> 和 <strong>谷</strong> 的总数：</p>

<ul>
	<li>如果一个数位 <strong>严格大于</strong> 其两个相邻数位，则该数位为 <strong>峰</strong>。</li>
	<li>如果一个数位 <strong>严格小于</strong> 其两个相邻数位，则该数位为 <strong>谷</strong>。</li>
	<li>数字的第一个和最后一个数位 <strong>不能</strong> 是峰或谷。</li>
	<li>任何少于 3 位的数字，其波动值均为 0。</li>
</ul>
返回范围 <code>[num1, num2]</code> 内所有数字的波动值之和。

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">num1 = 120, num2 = 130</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>
在范围 <code>[120, 130]</code> 内：

<ul>
	<li><code>120</code>：中间数位 2 是峰，波动值 = 1。</li>
	<li><code>121</code>：中间数位 2 是峰，波动值 = 1。</li>
	<li><code>130</code>：中间数位 3 是峰，波动值 = 1。</li>
	<li>范围内所有其他数字的波动值均为 0。</li>
</ul>

<p>因此，总波动值为 <code>1 + 1 + 1 = 3</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">num1 = 198, num2 = 202</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>
在范围 <code>[198, 202]</code> 内：

<ul>
	<li><code>198</code>：中间数位 9 是峰，波动值 = 1。</li>
	<li><code>201</code>：中间数位 0 是谷，波动值 = 1。</li>
	<li><code>202</code>：中间数位 0 是谷，波动值 = 1。</li>
	<li>范围内所有其他数字的波动值均为 0。</li>
</ul>

<p>因此，总波动值为 <code>1 + 1 + 1 = 3</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">num1 = 4848, num2 = 4848</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>数字 <code>4848</code>：第二个数位 8 是峰，第三个数位 4 是谷，波动值为 2。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= num1 &lt;= num2 &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 区间上界只有 $10^5$，逐个数拆位统计峰谷即可。位数不足 $3$ 的波动值为 $0$；中间位与左右严格比较后累加，再对 $[\textit{num1},\textit{num2}]$ 求和。

我们定义一个辅助函数 $f(x)$ 来计算整数 $x$ 的波动值。函数中，我们将整数 $x$ 的每一位数字存储在数组 $\textit{nums}$ 中。如果数字的位数小于 3，则波动值为 0。否则，我们遍历数组 $\textit{nums}$ 的每一个非首尾数字，判断其是否为峰或谷，并统计波动值。

然后，我们遍历范围 $[\textit{num1}, \textit{num2}]$ 内的每一个整数 $x$，累加其波动值 $f(x)$ 即可得到最终结果。

时间复杂度 $O((\textit{num2} - \textit{num1} + 1) \log \textit{num2})$，空间复杂度 $O(\log \textit{num2})$。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The upper bound is only $10^5$, so we may strip digits of every integer. Numbers shorter than $3$ digits contribute $0$; each interior digit is a peak or valley when it differs strictly from both neighbors, and we sum over $[\textit{num1},\textit{num2}]$.

We define a helper function $f(x)$ to calculate the waviness value of integer $x$. In this function, we store each digit of integer $x$ in an array $\textit{nums}$. If the number has fewer than 3 digits, the waviness value is 0. Otherwise, we iterate through each non-leading and non-trailing digit in the array $\textit{nums}$, determine whether it is a peak or valley, and count the waviness value.

Then, we iterate through each integer $x$ in the range $[\textit{num1}, \textit{num2}]$ and accumulate its waviness value $f(x)$ to obtain the final result.

The time complexity is $O((\textit{num2} - \textit{num1} + 1) \log \textit{num2})$, and the space complexity is $O(\log \textit{num2})$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入区间端点 num1 与 num2"]) --> A{"遍历整数 x = num1..num2?"}
    A -->|"是"| B["拆出 x 的各位数字存入数组 nums"]
    B --> C{"位数小于 3?"}
    C -->|"是"| A
    C -->|"否"| D["遍历中间位判断严格峰或谷并累加到 ans"]
    D --> A
    A -->|"否"| Z(["返回区间总波动值 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3751 Total Waviness of Numbers in Range I.js](./3751%20Total%20Waviness%20of%20Numbers%20in%20Range%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/total-waviness-of-numbers-in-range-i/description/
 */

/**
 * @param {number} num1
 * @param {number} num2
 * @return {number}
 */
function totalWaviness(num1, num2) {
    let ans = 0;
    for(let x = num1; x <= num2; x++){
        ans += f(x);
    }
    return ans;
}
function f(x) {
    const nums = [];
    while(x > 0){
        nums.push(x % 10);
        x = Math.floor(x / 10);
    }
    const m = nums.length;
    if (m < 3) return 0;
    let s = 0;
    for(let i = 1; i < m - 1; i++){
        if (nums[i] > nums[i - 1] && nums[i] > nums[i + 1] || nums[i] < nums[i - 1] && nums[i] < nums[i + 1]) {
            s++;
        }
    }
    return s;
}
```

### Go

> 源码：[3751 Total Waviness of Numbers in Range I.go](./3751%20Total%20Waviness%20of%20Numbers%20in%20Range%20I.go)

```go
// @desc see:https://leetcode.com/problems/total-waviness-of-numbers-in-range-i/description/

func totalWaviness(num1 int, num2 int) (ans int) {
	for x := num1; x <= num2; x++ {
		ans += f(x)
	}
	return
}

func f(x int) int {
	nums := make([]int, 0, 20)
	for x > 0 {
		nums = append(nums, x%10)
		x /= 10
	}
	m := len(nums)
	if m < 3 {
		return 0
	}
	s := 0
	for i := 1; i < m-1; i++ {
		if (nums[i] > nums[i-1] && nums[i] > nums[i+1]) ||
			(nums[i] < nums[i-1] && nums[i] < nums[i+1]) {
			s++
		}
	}
	return s
}
```

### Rust

> 源码：[3751 Total Waviness of Numbers in Range I.rs](./3751%20Total%20Waviness%20of%20Numbers%20in%20Range%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/total-waviness-of-numbers-in-range-i/description/

impl Solution {
    pub fn total_waviness(num1: i32, num2: i32) -> i32 {
        fn waviness(mut x: i32) -> i32 {
            let mut digits = [0i32; 12];
            let mut m = 0;
            while x > 0 {
                digits[m] = x % 10;
                x /= 10;
                m += 1;
            }
            if m < 3 {
                return 0;
            }
            let mut s = 0;
            for i in 1..m - 1 {
                if (digits[i] > digits[i - 1] && digits[i] > digits[i + 1])
                    || (digits[i] < digits[i - 1] && digits[i] < digits[i + 1])
                {
                    s += 1;
                }
            }
            s
        }

        (num1..=num2).map(waviness).sum()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3751](https://leetcode.cn/problems/total-waviness-of-numbers-in-range-i/description/) · [LeetCode #3751](https://leetcode.com/problems/total-waviness-of-numbers-in-range-i/description/)。
