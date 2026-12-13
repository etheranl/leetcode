# [1237. 找出给定方程的正整数解 (Find Positive Integer Solution for a Given Equation)](https://leetcode.cn/problems/find-positive-integer-solution-for-a-given-equation/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`双指针`、`二分查找`、`交互`
>
> [力扣中文题面](https://leetcode.cn/problems/find-positive-integer-solution-for-a-given-equation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-positive-integer-solution-for-a-given-equation/description/) | 源码：[JavaScript](./1237%20Find%20Positive%20Integer%20Solution%20for%20a%20Given%20Equation.js) · [Go](./1237%20Find%20Positive%20Integer%20Solution%20for%20a%20Given%20Equation.go) · [Rust](./1237%20Find%20Positive%20Integer%20Solution%20for%20a%20Given%20Equation.rs)

## 题目描述

<p>给你一个函数  <code>f(x, y)</code> 和一个目标结果 <code>z</code>，函数公式未知，请你计算方程 <code>f(x,y) == z</code> 所有可能的正整数 <strong>数对</strong> <code>x</code> 和 <code>y</code>。满足条件的结果数对可以按任意顺序返回。</p>

<p>尽管函数的具体式子未知，但它是单调递增函数，也就是说：</p>

<ul>
	<li><code>f(x, y) < f(x + 1, y)</code></li>
	<li><code>f(x, y) < f(x, y + 1)</code></li>
</ul>

<p>函数接口定义如下：</p>

<pre>
interface CustomFunction {
public:
  // Returns some positive integer f(x, y) for two positive integers x and y based on a formula.
  int f(int x, int y);
};</pre>

<p>你的解决方案将按如下规则进行评判：</p>

<ul>
	<li>判题程序有一个由 <code>CustomFunction</code> 的 <code>9</code> 种实现组成的列表，以及一种为特定的 <code>z</code> 生成所有有效数对的答案的方法。</li>
	<li>判题程序接受两个输入：<code>function_id</code>（决定使用哪种实现测试你的代码）以及目标结果 <code>z</code> 。</li>
	<li>判题程序将会调用你实现的 <code>findSolution</code> 并将你的结果与答案进行比较。</li>
	<li>如果你的结果与答案相符，那么解决方案将被视作正确答案，即 <code>Accepted</code> 。</li>
</ul>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>function_id = 1, z = 5
<strong>输出：</strong>[[1,4],[2,3],[3,2],[4,1]]
<strong>解释：</strong>function_id = 1 暗含的函数式子为 f(x, y) = x + y
以下 x 和 y 满足 f(x, y) 等于 5：
x=1, y=4 -> f(1, 4) = 1 + 4 = 5
x=2, y=3 -> f(2, 3) = 2 + 3 = 5
x=3, y=2 -> f(3, 2) = 3 + 2 = 5
x=4, y=1 -> f(4, 1) = 4 + 1 = 5
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>function_id = 2, z = 5
<strong>输出：</strong>[[1,5],[5,1]]
<strong>解释：</strong>function_id = 2 暗含的函数式子为 f(x, y) = x * y
以下 x 和 y 满足 f(x, y) 等于 5：
x=1, y=5 -> f(1, 5) = 1 * 5 = 5
x=5, y=1 -> f(5, 1) = 5 * 1 = 5</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= function_id <= 9</code></li>
	<li><code>1 <= z <= 100</code></li>
	<li>题目保证 <code>f(x, y) == z</code> 的解处于 <code>1 <= x, y <= 1000</code> 的范围内。</li>
	<li>在 <code>1 <= x, y <= 1000</code> 的前提下，题目保证 <code>f(x, y)</code> 是一个 32 位有符号整数。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举 + 二分查找

> **思考**
>
> $f$ 对两个自变量均严格递增， $z \le 100$ 且解在 $1\ldots 1000$。双重线性枚举最坏 $10^6$ 次调用，可以接受但可再降。固定 $x$ 后 $f(x,\cdot)$ 单调，可在 $y$ 上二分定位等于 $z$ 的位置。
>
> 对每个 $x$ 二分 $y$，命中则记录。单调性把内层从线性变成对数。

根据题目我们可以知道，函数 $f(x, y)$ 是单调递增函数，因此，我们可以枚举 $x$，然后在 $[1,...z]$ 中二分查找 $y$，使得 $f(x, y) = z$。如果找到了，就将 $(x, y)$ 加入答案中。

时间复杂度 $O(n \log n)$，空间复杂度 $O(1)$。其中 $n$ 是 $z$ 的值。

## Solution Explanation (English)

### Solution 1: Enumeration + Binary Search

> **Thinking**
>
> $f$ is strictly increasing in both arguments, $z \le 100$, and solutions lie in $1\ldots 1000$. A double linear scan is at most $10^6$ calls, which works but can be reduced. For fixed $x$, $f(x,\cdot)$ is monotone, so $y$ can be binary-searched.
>
> We search $y$ for each $x$ and record hits. Monotonicity turns the inner loop logarithmic.

According to the problem, we know that the function $f(x, y)$ is a monotonically increasing function. Therefore, we can enumerate $x$, and then binary search $y$ in $[1,...z]$ to make $f(x, y) = z$. If found, add $(x, y)$ to the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(1)$, where $n$ is the value of $z$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入单调函数 f 与目标值 z"]) --> A["外层枚举正整数 x"]
    A --> B["在范围 [1, 1000] 内对 y 二分查找"]
    B --> C{"f(x, mid) 与 z 比较"}
    C -->|"等于 z"| D["记录解 [x, mid] 并结束当前 x 查找"]
    C -->|"小于 z"| E["抬高左界 l = mid + 1"]
    C -->|"大于 z"| F["压低右界 r = mid - 1"]
    E --> B
    F --> B
    D --> Z(["枚举全部 x 后返回解集"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1237 Find Positive Integer Solution for a Given Equation.js](./1237%20Find%20Positive%20Integer%20Solution%20for%20a%20Given%20Equation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-positive-integer-solution-for-a-given-equation/description/
 */

/**
 * // This is the CustomFunction's API interface.
 * // You should not implement it, or speculate about its implementation
 * function CustomFunction() {
 *     @param {integer, integer} x, y
 *     @return {integer}
 *     this.f = function(x, y) {
 *         ...
 *     };
 * };
 */
function findSolution(customfunction, z) {
    const ans = [];
    for(let x = 1; x <= 1000; ++x){
        let l = 1;
        let r = 1000;
        while(l < r){
            const mid = l + r >> 1;
            if (customfunction.f(x, mid) >= z) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        if (customfunction.f(x, l) == z) {
            ans.push([
                x,
                l
            ]);
        }
    }
    return ans;
}
```

### Go

> 源码：[1237 Find Positive Integer Solution for a Given Equation.go](./1237%20Find%20Positive%20Integer%20Solution%20for%20a%20Given%20Equation.go)

```go
// @desc see:https://leetcode.com/problems/find-positive-integer-solution-for-a-given-equation/description/

/**
 * This is the declaration of customFunction API.
 * @param  x    int
 * @param  x    int
 * @return 	    Returns f(x, y) for any given positive integers x and y.
 *			    Note that f(x, y) is increasing with respect to both x and y.
 *              i.e. f(x, y) < f(x + 1, y), f(x, y) < f(x, y + 1)
 */

func findSolution(customFunction func(int, int) int, z int) (ans [][]int) {
	for x := 1; x <= 1000; x++ {
		y := 1 + sort.Search(999, func(y int) bool { return customFunction(x, y+1) >= z })
		if customFunction(x, y) == z {
			ans = append(ans, []int{x, y})
		}
	}
	return
}
```

### Rust

> 源码：[1237 Find Positive Integer Solution for a Given Equation.rs](./1237%20Find%20Positive%20Integer%20Solution%20for%20a%20Given%20Equation.rs)

```rust
// @desc see:https://leetcode.com/problems/find-positive-integer-solution-for-a-given-equation/description/

use std::cmp::Ordering;

impl Solution {
    pub fn find_solution(customfunction: &CustomFunction, z: i32) -> Vec<Vec<i32>> {
        let mut x = 1;
        let mut y = 1000;
        let mut result = Vec::new();

        loop {
            match customfunction.f(x, y).cmp(&z) {
                Ordering::Less => x += 1,
                Ordering::Equal => {
                    result.push(vec![x, y]);

                    x += 1;
                    y -= 1;
                }
                Ordering::Greater => y -= 1,
            }

            if x == 1001 || y == 0 {
                break;
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1237](https://leetcode.cn/problems/find-positive-integer-solution-for-a-given-equation/description/) · [LeetCode #1237](https://leetcode.com/problems/find-positive-integer-solution-for-a-given-equation/description/)。
