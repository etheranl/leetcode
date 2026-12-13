# [1550. 存在连续三个奇数的数组 (Three Consecutive Odds)](https://leetcode.cn/problems/three-consecutive-odds/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/three-consecutive-odds/description/) · [LeetCode 英文题面](https://leetcode.com/problems/three-consecutive-odds/description/) | 源码：[JavaScript](./1550%20Three%20Consecutive%20Odds.js) · [Go](./1550%20Three%20Consecutive%20Odds.go) · [Rust](./1550%20Three%20Consecutive%20Odds.rs)

## 题目描述

<p>给你一个整数数组 <code>arr</code>，请你判断数组中是否存在连续三个元素都是奇数的情况：如果存在，请返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>arr = [2,6,4,1]
<strong>输出：</strong>false
<strong>解释：</strong>不存在连续三个元素都是奇数的情况。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>arr = [1,2,34,3,4,5,7,23,12]
<strong>输出：</strong>true
<strong>解释：</strong>存在连续三个元素都是奇数的情况，即 [5,7,23] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr.length &lt;= 1000</code></li>
	<li><code>1 &lt;= arr[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：遍历 + 计数

> **思考**
>
> 判断是否存在连续三个奇数。 $n$ 不大，一次扫描即可，无需额外下标结构。
>
> 用计数器累加当前奇数游程：遇到奇数加一，到 $3$ 便成功；遇到偶数清零。这样只依赖相邻关系，额外空间为常数。

我们用一个变量 $\textit{cnt}$ 记录当前连续奇数的个数。

接下来，我们遍历数组，如果当前元素是奇数，则 $\textit{cnt}$ 加一，如果 $\textit{cnt}$ 等于 3，则返回 $\textit{True}$。如果当前元素是偶数，则 $\textit{cnt}$ 置零。

遍历结束后，如果没有找到连续三个奇数，则返回 $\textit{False}$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1: Iteration + Counting

> **Thinking**
>
> Decide whether three consecutive odds exist. $n$ is small enough for one scan; no index structure is required.
>
> A counter tracks the current odd run: increment on an odd value and succeed at $3$; reset on an even value. Only adjacency matters, so extra memory is constant.

We use a variable $\textit{cnt}$ to record the current count of consecutive odd numbers.

Next, we iterate through the array. If the current element is odd, then $\textit{cnt}$ is incremented by one. If $\textit{cnt}$ equals 3, then return $\textit{True}$. If the current element is even, then $\textit{cnt}$ is reset to zero.

After the iteration, if three consecutive odd numbers are not found, then return $\textit{False}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{arr}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 arr"]) --> A["初始化连续奇数计数 cnt = 0"]
    A --> B["遍历元素 x"]
    B --> C{"x 为奇数?"}
    C -->|"是"| D{"cnt 加 1 后等于 3?"}
    C -->|"否"| E["重置 cnt = 0"]
    D -->|"是"| F(["返回 true"])
    D -->|"否"| B
    E --> B
    B -->|"遍历结束"| Z(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1550 Three Consecutive Odds.js](./1550%20Three%20Consecutive%20Odds.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/three-consecutive-odds/description/
 */

/**
 * @param {number[]} arr
 * @return {boolean}
 */
function threeConsecutiveOdds(arr) {
    let cnt = 0;
    for (const x of arr){
        if (x & 1) {
            if (++cnt == 3) {
                return true;
            }
        } else {
            cnt = 0;
        }
    }
    return false;
}
```

### Go

> 源码：[1550 Three Consecutive Odds.go](./1550%20Three%20Consecutive%20Odds.go)

```go
// @desc see:https://leetcode.com/problems/three-consecutive-odds/description/

func threeConsecutiveOdds(arr []int) bool {
	cnt := 0
	for _, x := range arr {
		if x&1 == 1 {
			cnt++
			if cnt == 3 {
				return true
			}
		} else {
			cnt = 0
		}
	}
	return false
}
```

### Rust

> 源码：[1550 Three Consecutive Odds.rs](./1550%20Three%20Consecutive%20Odds.rs)

```rust
// @desc see:https://leetcode.com/problems/three-consecutive-odds/description/

impl Solution {
    pub fn three_consecutive_odds(arr: Vec<i32>) -> bool {
        let mut iter = arr.iter().map(|&x| x & 1 != 0);

        while let Some(is_odd) = iter.next() {
            if is_odd {
                if let Some(is_odd) = iter.next() {
                    if is_odd {
                        if let Some(is_odd) = iter.next() {
                            if is_odd {
                                return true;
                            }
                        } else {
                            break;
                        }
                    }
                } else {
                    break;
                }
            }
        }

        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1550](https://leetcode.cn/problems/three-consecutive-odds/description/) · [LeetCode #1550](https://leetcode.com/problems/three-consecutive-odds/description/)。
