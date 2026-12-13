# [2436. 使子数组最大公约数大于一的最小分割数 (Minimum Split Into Subarrays With GCD Greater Than One) 🔒](https://leetcode.cn/problems/minimum-split-into-subarrays-with-gcd-greater-than-one/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`数学`、`动态规划`、`数论`、`欧几里得算法`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-split-into-subarrays-with-gcd-greater-than-one/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-split-into-subarrays-with-gcd-greater-than-one/description/) | 源码：[JavaScript](./2436%20Minimum%20Split%20Into%20Subarrays%20With%20GCD%20Greater%20Than%20One.js) · [Go](./2436%20Minimum%20Split%20Into%20Subarrays%20With%20GCD%20Greater%20Than%20One.go) · [Rust](./2436%20Minimum%20Split%20Into%20Subarrays%20With%20GCD%20Greater%20Than%20One.rs)

## 题目描述

<p>给定一个由正整数组成的数组 <code>nums</code>。</p>

<p>将数组拆分为&nbsp;<strong>一个或多个&nbsp;</strong>互相不覆盖的子数组，如下所示:</p>

<ul>
	<li>数组中的每个元素都&nbsp;<strong>只属于一个&nbsp;</strong>子数组，并且</li>
	<li>每个子数组元素的 <strong>最大公约数</strong> 严格大于 <code>1</code>。</li>
</ul>

<p>返回<em>拆分后可获得的子数组的最小数目。</em></p>

<p><b>注意</b>:</p>

<ul>
	<li>子数组的 <strong>最大公约数&nbsp;</strong>是能将子数组中所有元素整除的最大正整数。</li>
	<li>
	<p data-group="1-1"><strong>子数组&nbsp;</strong>是数组的连续部分。</p>
	</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> nums = [12,6,3,14,8]
<strong>输出:</strong> 2
<strong>解释:</strong> 我们可以把数组分成子数组:[12,6,3] 和 [14,8]。
- 12、6、3 的最大公约数是 3，严格大于 1。
- 14 和 8 的最大公约数是 2，严格来说大于 1。
可以看出，如果不拆分数组将使最大公约数 = 1。
</pre>

<p><strong>示例&nbsp;2:</strong></p>

<pre>
<strong>输入:</strong> nums = [4,12,6,14]
<strong>输出:</strong> 1
<strong>解释:</strong> 我们可以将数组拆分为一个子数组，即整个数组。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 2000</code></li>
	<li><code>2 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 数学

> **思考**
>
> 子数组 GCD 必须大于 $1$，分割份数尽量少，即每段尽量长。从左延伸当前段的 GCD，一旦与下一元素互质就不得不切开。
>
> 维护当前段 GCD $g$，遇 $\gcd(g,x)=1$ 则份数加一并把 $g$ 重置为 $x$。贪心切开是必要的：继续并入只会使 GCD 更小。

对于数组中的每个元素，如果它与前面的元素的最大公约数为 $1$，那么它需要作为一个新的子数组的第一个元素。否则，它可以与前面的元素放在同一个子数组中。

因此，我们先初始化一个变量 $g$，表示当前子数组的最大公约数。初始时 $g=0$，答案变量 $\textit{ans}=1$。

接下来，我们从前往后遍历数组，维护当前子数组的最大公约数 $g$。如果当前元素 $x$ 与 $g$ 的最大公约数为 $1$，那么我们需要将当前元素作为一个新的子数组的第一个元素，因此，答案加 $1$，并将 $g$ 更新为 $x$。否则，当前元素可以与前面的元素放在同一个子数组中。继续遍历数组，直到遍历结束。

时间复杂度 $O(n \log m)$，空间复杂度 $O(1)$。其中 $n$ 和 $m$ 分别是数组的长度和数组中元素的最大值。

## Solution Explanation (English)

### Solution 1: Greedy + Mathematics

> **Thinking**
>
> Each piece needs GCD greater than $1$, and we want as few pieces as possible, so extend a piece until the GCD would become $1$.
>
> Keep the running GCD $g$. When $\gcd(g,x)=1$, start a new piece at $x$. Cutting later cannot help: adding more elements only shrinks the GCD.

For each element in the array, if its greatest common divisor (gcd) with the previous element is $1$, then it needs to be the first element of a new subarray. Otherwise, it can be placed in the same subarray with the previous elements.

Therefore, we first initialize a variable $g$, representing the gcd of the current subarray. Initially, $g=0$ and the answer variable $\textit{ans}=1$.

Next, we traverse the array from front to back, maintaining the gcd $g$ of the current subarray. If the gcd of the current element $x$ and $g$ is $1$, then we need to make the current element the first element of a new subarray. Therefore, the answer increases by $1$, and $g$ is updated to $x$. Otherwise, the current element can be placed in the same subarray with the previous elements. Continue to traverse the array until the traversal ends.

The time complexity is $O(n \log m)$, and the space complexity is $O(1)$, where $n$ and $m$ are the length of the array and the maximum value in the array, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数数组 nums"]) --> A["初始化分割数 ans = 1，当前段公约数 g = 0"]
    A --> B["顺序遍历每个元素 x"]
    B --> C["更新当前段公约数 g = gcd(g, x)"]
    C --> D{"g 等于 1（与前段元素互质）?"}
    D -->|"是"| E["强制切分新段，ans 加 1 并重置 g = x"]
    D -->|"否"| F["并入当前段，继续扫描下一元素"]
    E --> Z(["遍历结束，返回最少分割数 ans"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2436 Minimum Split Into Subarrays With GCD Greater Than One.js](./2436%20Minimum%20Split%20Into%20Subarrays%20With%20GCD%20Greater%20Than%20One.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-split-into-subarrays-with-gcd-greater-than-one/description/
 */

function minimumSplits(nums) {
    let ans = 1;
    let g = 0;
    for (const x of nums){
        g = gcd(g, x);
        if (g == 1) {
            ++ans;
            g = x;
        }
    }
    return ans;
}
function gcd(a, b) {
    return b ? gcd(b, a % b) : a;
}
```

### Go

> 源码：[2436 Minimum Split Into Subarrays With GCD Greater Than One.go](./2436%20Minimum%20Split%20Into%20Subarrays%20With%20GCD%20Greater%20Than%20One.go)

```go
// @desc see:https://leetcode.com/problems/minimum-split-into-subarrays-with-gcd-greater-than-one/description/

func minimumSplits(nums []int) int {
	ans, g := 1, 0
	for _, x := range nums {
		g = gcd(g, x)
		if g == 1 {
			ans++
			g = x
		}
	}
	return ans
}

func gcd(a, b int) int {
	if b == 0 {
		return a
	}
	return gcd(b, a%b)
}
```

### Rust

> 源码：[2436 Minimum Split Into Subarrays With GCD Greater Than One.rs](./2436%20Minimum%20Split%20Into%20Subarrays%20With%20GCD%20Greater%20Than%20One.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-split-into-subarrays-with-gcd-greater-than-one/description/

impl Solution {
    pub fn minimum_splits(nums: Vec<i32>) -> i32 {
        let mut ans = 1;
        let mut g = 0;
        for &x in &nums {
            g = Self::gcd(g, x);
            if g == 1 {
                ans += 1;
                g = x;
            }
        }
        ans
    }

    fn gcd(a: i32, b: i32) -> i32 {
        if b == 0 {
            a
        } else {
            Self::gcd(b, a % b)
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2436](https://leetcode.cn/problems/minimum-split-into-subarrays-with-gcd-greater-than-one/description/) · [LeetCode #2436](https://leetcode.com/problems/minimum-split-into-subarrays-with-gcd-greater-than-one/description/)。
