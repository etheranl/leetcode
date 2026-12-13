# [2094. 找出 3 位偶数 (Finding 3-Digit Even Numbers)](https://leetcode.cn/problems/finding-3-digit-even-numbers/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`递归`、`数组`、`哈希表`、`枚举`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/finding-3-digit-even-numbers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/finding-3-digit-even-numbers/description/) | 源码：[JavaScript](./2094%20Finding%203-Digit%20Even%20Numbers.js) · [Go](./2094%20Finding%203-Digit%20Even%20Numbers.go) · [Rust](./2094%20Finding%203-Digit%20Even%20Numbers.rs)

## 题目描述

<p>给你一个整数数组 <code>digits</code> ，其中每个元素是一个数字（<code>0 - 9</code>）。数组中可能存在重复元素。</p>

<p>你需要找出 <strong>所有</strong> 满足下述条件且 <strong>互不相同</strong> 的整数：</p>

<ul>
	<li>该整数由 <code>digits</code> 中的三个元素按 <strong>任意</strong> 顺序 <strong>依次连接</strong> 组成。</li>
	<li>该整数不含 <strong>前导零</strong></li>
	<li>该整数是一个 <strong>偶数</strong></li>
</ul>

<p>例如，给定的 <code>digits</code> 是 <code>[1, 2, 3]</code> ，整数 <code>132</code> 和 <code>312</code> 满足上面列出的全部条件。</p>

<p>将找出的所有互不相同的整数按 <strong>递增顺序</strong> 排列，并以数组形式返回<em>。</em></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>digits = [2,1,3,0]
<strong>输出：</strong>[102,120,130,132,210,230,302,310,312,320]
<strong>解释：</strong>
所有满足题目条件的整数都在输出数组中列出。 
注意，答案数组中不含有 <strong>奇数</strong> 或带 <strong>前导零</strong> 的整数。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>digits = [2,2,8,8,2]
<strong>输出：</strong>[222,228,282,288,822,828,882]
<strong>解释：</strong>
同样的数字（0 - 9）在构造整数时可以重复多次，重复次数最多与其在 <code>digits</code> 中出现的次数一样。 
在这个例子中，数字 8 在构造 288、828 和 882 时都重复了两次。 
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>digits = [3,7,5]
<strong>输出：</strong>[]
<strong>解释：</strong>
使用给定的 digits 无法构造偶数。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;=&nbsp;digits.length &lt;= 100</code></li>
	<li><code>0 &lt;= digits[i] &lt;= 9</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数 + 枚举

> **思考**
>
> 用 $\textit{digits}$ 中的数字组成无前导零的三位偶数，并去重排序。三位偶数只有 $450$ 个，枚举它们再核对频次，比排列数字更直接。
>
> 先统计 $\textit{digits}$ 的 $0..9$ 次数，对 $[100,998]$ 的偶数拆位比较计数。

我们先统计 $\textit{digits}$ 中每个数字出现的次数，记录在数组或哈希表 $\textit{cnt}$ 中。

然后，我们在 $[100, 1000)$ 的范围内枚举所有的偶数，判断这个偶数的每一位数字是否都不超过 $\textit{cnt}$ 中对应的数字的次数。如果是，则将这个偶数加入答案数组中。

最后，返回答案数组。

时间复杂度 $O(k 10^k)$，空间复杂度 $O(1)$。其中 $k$ 是目标偶数的位数，本题中 $k = 3$。

## Solution Explanation (English)

### Solution 1: Counting + Enumeration

> **Thinking**
>
> Form distinct three-digit even numbers from $\textit{digits}$ without a leading zero. There are only $450$ such evens, so enumerate them and test frequencies rather than permuting the input.
>
> Count digits $0..9$, then split each even in $[100,998]$ and compare counts.

First, we count the occurrence of each digit in $\textit{digits}$, recording it in an array or hash table $\textit{cnt}$.

Then, we enumerate all even numbers in the range $[100, 1000)$, checking if each digit of the even number does not exceed the corresponding digit's count in $\textit{cnt}$. If so, we add this even number to the answer array.

Finally, we return the answer array.

The time complexity is $O(k 10^k)$, and the space complexity is $O(1)$, where $k$ is the number of digits of the target even number, which is $3$ in this problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字数组 digits"]) --> A["统计 digits 中 0 到 9 出现次数 cnt"]
    A --> B["从 100 到 998 步长 2 枚举三位偶数 x"]
    B --> C["拆分 x 的三位数字并统计频次 cnt1"]
    C --> D{"对所有数字 d 满足 cnt1[d] ≤ cnt[d]?"}
    D -->|"是"| E["将 x 加入有序结果 ans"]
    D -->|"否"| B
    E --> B
    B -->|"枚举完成"| Z(["返回所有合法三位偶数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2094 Finding 3-Digit Even Numbers.js](./2094%20Finding%203-Digit%20Even%20Numbers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/finding-3-digit-even-numbers/description/
 */

/**
 * @param {number[]} digits
 * @return {number[]}
 */
var findEvenNumbers = function (digits) {
    const cnt = Array(10).fill(0);
    for (const x of digits) {
        ++cnt[x];
    }
    const ans = [];
    for (let x = 100; x < 1000; x += 2) {
        const cnt1 = Array(10).fill(0);
        for (let y = x; y; y = Math.floor(y / 10)) {
            ++cnt1[y % 10];
        }
        let ok = true;
        for (let i = 0; i < 10 && ok; ++i) {
            ok = cnt[i] >= cnt1[i];
        }
        if (ok) {
            ans.push(x);
        }
    }
    return ans;
};
```

### Go

> 源码：[2094 Finding 3-Digit Even Numbers.go](./2094%20Finding%203-Digit%20Even%20Numbers.go)

```go
// @desc see:https://leetcode.com/problems/finding-3-digit-even-numbers/description/

func findEvenNumbers(digits []int) (ans []int) {
	cnt := [10]int{}
	for _, x := range digits {
		cnt[x]++
	}
	for x := 100; x < 1000; x += 2 {
		cnt1 := [10]int{}
		for y := x; y > 0; y /= 10 {
			cnt1[y%10]++
		}
		ok := true
		for i := 0; i < 10 && ok; i++ {
			ok = cnt[i] >= cnt1[i]
		}
		if ok {
			ans = append(ans, x)
		}
	}
	return
}
```

### Rust

> 源码：[2094 Finding 3-Digit Even Numbers.rs](./2094%20Finding%203-Digit%20Even%20Numbers.rs)

```rust
// @desc see:https://leetcode.com/problems/finding-3-digit-even-numbers/description/

use std::cell::Cell;

impl Solution {
    pub fn find_even_numbers(digits: Vec<i32>) -> Vec<i32> {
        let mut counts = [const { Cell::new(0) }; 10];

        for digit in digits {
            *counts[digit.cast_unsigned() as usize].get_mut() += 1;
        }

        let mut result = Vec::new();

        for candidate in (100_u32..1000).step_by(2) {
            let first_count = &counts[(candidate / 100) as usize];

            if first_count.get() != 0 {
                first_count.set(first_count.get() - 1);

                let second_count = &counts[((candidate / 10) % 10) as usize];

                if second_count.get() != 0 {
                    second_count.set(second_count.get() - 1);

                    let third_count = &counts[(candidate % 10) as usize];

                    if third_count.get() != 0 {
                        result.push(candidate as _);
                    }

                    second_count.set(second_count.get() + 1);
                }

                first_count.set(first_count.get() + 1);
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
- 题目来源：[力扣中文 #2094](https://leetcode.cn/problems/finding-3-digit-even-numbers/description/) · [LeetCode #2094](https://leetcode.com/problems/finding-3-digit-even-numbers/description/)。
