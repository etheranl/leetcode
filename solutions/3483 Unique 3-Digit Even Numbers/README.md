# [3483. 不同三位偶数的数目 (Unique 3-Digit Even Numbers)](https://leetcode.cn/problems/unique-3-digit-even-numbers/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`递归`、`数组`、`哈希表`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/unique-3-digit-even-numbers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/unique-3-digit-even-numbers/description/) | 源码：[JavaScript](./3483%20Unique%203-Digit%20Even%20Numbers.js) · [Go](./3483%20Unique%203-Digit%20Even%20Numbers.go) · [Rust](./3483%20Unique%203-Digit%20Even%20Numbers.rs)

## 题目描述

<p>给你一个数字数组 <code>digits</code>，你需要从中选择三个数字组成一个三位偶数，你的任务是求出&nbsp;<strong>不同&nbsp;</strong>三位偶数的数量。</p>

<p><strong>注意</strong>：每个数字在三位偶数中都只能使用&nbsp;<strong>一次&nbsp;</strong>，并且&nbsp;<strong>不能&nbsp;</strong>有前导零。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">digits = [1,2,3,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">12</span></p>

<p><strong>解释：</strong> 可以形成的 12 个不同的三位偶数是 124，132，134，142，214，234，312，314，324，342，412 和 432。注意，不能形成 222，因为数字 2 只有一个。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">digits = [0,2,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong> 可以形成的三位偶数是 202 和 220。注意，数字 2 可以使用两次，因为数组中有两个 2 。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">digits = [6,6,6]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong> 只能形成 666。</p>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">digits = [1,3,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong> 无法形成三位偶数。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= digits.length &lt;= 10</code></li>
	<li><code>0 &lt;= digits[i] &lt;= 9</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 枚举

> **思考**
>
> 从至多 $10$ 个数字里组成互不相同下标的三位偶数，统计不同数值。 $n^3\le 10^3$，三重枚举足够。
>
> 个位必须偶数，百位不能为 $0$，三个下标两两不同。集合去重避免同一数字多种下标组合被算多次。
>
> 最外层枚举个位偶数 $a$，再枚举十位 $b$、百位 $c$，加入 $100c+10b+a$。

我们用一个哈希表 $s$ 记录所有不同的三位偶数，然后枚举所有可能的三位偶数，将其加入哈希表中。

最后返回哈希表的大小即可。

时间复杂度 $O(n^3)$，空间复杂度 $O(n^3)$。其中 $n$ 为数组 $\textit{digits}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Set + Enumeration

> **Thinking**
>
> We form three-digit even numbers from at most $10$ digits with distinct indices, and count distinct values. $n^3\le 10^3$, so a triple loop is enough.
>
> The ones digit must be even, the hundreds digit cannot be $0$, and the three indices are distinct. A set collapses different index triples that yield the same number.
>
> Enumerate an even ones digit $a$, then tens $b$ and hundreds $c$, and insert $100c+10b+a$.

We use a hash set $s$ to record all distinct three-digit even numbers, and then enumerate all possible three-digit even numbers to add them to the hash set.

Finally, we return the size of the hash set.

The time complexity is $O(n^3)$, and the space complexity is $O(n^3)$, where $n$ is the length of the array $\textit{digits}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字数组 digits"]) --> A["三重循环枚举互不相同的三个下标 i、j、k"]
    A --> B{"个位 digits[i] 为偶且百位 digits[k] ≠ 0?"}
    B -->|"是"| C["组合 100×k + 10×j + i 加入集合 Set 去重"]
    B -->|"否"| A
    C --> A
    A -->|"枚举完成"| Z(["返回 Set 大小"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3483 Unique 3-Digit Even Numbers.js](./3483%20Unique%203-Digit%20Even%20Numbers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/unique-3-digit-even-numbers/description/
 */

/**
 * @param {number[]} digits
 * @return {number}
 */
function totalNumbers(digits) {
    const s = new Set();
    const n = digits.length;
    for(let i = 0; i < n; ++i){
        if (digits[i] % 2 === 1) {
            continue;
        }
        for(let j = 0; j < n; ++j){
            if (i === j) {
                continue;
            }
            for(let k = 0; k < n; ++k){
                if (digits[k] === 0 || k === i || k === j) {
                    continue;
                }
                s.add(digits[k] * 100 + digits[j] * 10 + digits[i]);
            }
        }
    }
    return s.size;
}
```

### Go

> 源码：[3483 Unique 3-Digit Even Numbers.go](./3483%20Unique%203-Digit%20Even%20Numbers.go)

```go
// @desc see:https://leetcode.com/problems/unique-3-digit-even-numbers/description/

func totalNumbers(digits []int) int {
	s := make(map[int]struct{})
	for i, a := range digits {
		if a%2 == 1 {
			continue
		}
		for j, b := range digits {
			if i == j {
				continue
			}
			for k, c := range digits {
				if c == 0 || k == i || k == j {
					continue
				}
				s[c*100+b*10+a] = struct{}{}
			}
		}
	}
	return len(s)
}
```

### Rust

> 源码：[3483 Unique 3-Digit Even Numbers.rs](./3483%20Unique%203-Digit%20Even%20Numbers.rs)

```rust
// @desc see:https://leetcode.com/problems/unique-3-digit-even-numbers/description/

impl Solution {
    pub fn total_numbers(digits: Vec<i32>) -> i32 {
        let mut counts = [0_u8; 10];

        for digit in digits {
            counts[digit.cast_unsigned() as usize] += 1;
        }

        let mut result = 0;

        for i in 1..10 {
            if counts[i] > 0 {
                counts[i] -= 1;

                for j in 0..10 {
                    if counts[j] > 0 {
                        counts[j] -= 1;

                        for k in (0..10).step_by(2) {
                            result += i32::from(counts[k] > 0);
                        }

                        counts[j] += 1;
                    }
                }

                counts[i] += 1;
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
- 题目来源：[力扣中文 #3483](https://leetcode.cn/problems/unique-3-digit-even-numbers/description/) · [LeetCode #3483](https://leetcode.com/problems/unique-3-digit-even-numbers/description/)。
