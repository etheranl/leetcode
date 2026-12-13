# [2165. 重排数字的最小值 (Smallest Value of the Rearranged Number)](https://leetcode.cn/problems/smallest-value-of-the-rearranged-number/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-value-of-the-rearranged-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-value-of-the-rearranged-number/description/) | 源码：[JavaScript](./2165%20Smallest%20Value%20of%20the%20Rearranged%20Number.js) · [Go](./2165%20Smallest%20Value%20of%20the%20Rearranged%20Number.go) · [Rust](./2165%20Smallest%20Value%20of%20the%20Rearranged%20Number.rs)

## 题目描述

<p>给你一个整数 <code>num</code> 。<strong>重排</strong> <code>num</code> 中的各位数字，使其值 <strong>最小化</strong> 且不含 <strong>任何</strong> 前导零。</p>

<p>返回不含前导零且值最小的重排数字。</p>

<p>注意，重排各位数字后，<code>num</code> 的符号不会改变。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>num = 310
<strong>输出：</strong>103
<strong>解释：</strong>310 中各位数字的可行排列有：013、031、103、130、301、310 。
不含任何前导零且值最小的重排数字是 103 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>num = -7605
<strong>输出：</strong>-7650
<strong>解释：</strong>-7605 中各位数字的部分可行排列为：-7650、-6705、-5076、-0567。
不含任何前导零且值最小的重排数字是 -7650 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>-10<sup>15</sup> &lt;= num &lt;= 10<sup>15</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 重排数位：负数十位应尽量大，正数应尽量小且不能有前导零。对数位全排列在位数较多时不必要。
>
> 计数 $0$– $9$ 的出现次数。负数从 $9$ 到 $0$ 拼接；正数先拿出一个最小非零数字当首位，再从小到大接上剩余（含零）。
>
> 从绝对值统计，最后按符号输出。

我们首先用一个数组 $\textit{cnt}$ 记录 $\textit{num}$ 中每个数字的出现次数。

如果 $\textit{num}$ 是负数，那么数字应该按照从大到小的顺序排列，因此我们从 $9$ 到 $0$ 遍历 $\textit{cnt}$，将数字按照出现次数从大到小的顺序排列。

如果是正数，我们首先找到第一个非 $0$ 的数字，将其放在第一位，然后按照从小到大的顺序排列剩余的数字。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。其中 $n$ 为数字 $\textit{num}$ 的大小。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> We rearrange digits: a negative number should be as small as possible (digits descending), a positive number as small as possible without a leading zero. Full permutations are unnecessary.
>
> Count digits $0$– $9$. For a negative value emit $9$ down to $0$; for a positive value place the smallest nonzero digit first, then the rest ascending (including zeros).
>
> Count on the absolute value and restore the sign.

We first use an array $\textit{cnt}$ to record the number of occurrences of each digit in $\textit{num}$.

If $\textit{num}$ is negative, the digits should be arranged in descending order. Therefore, we traverse $\textit{cnt}$ from $9$ to $0$ and arrange the digits in descending order according to their occurrences.

If $\textit{num}$ is positive, we first find the first non-zero digit and place it in the first position, then arrange the remaining digits in ascending order.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$, where $n$ is the size of the number $\textit{num}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 num, 统计 0..9 各数位频次到 cnt"]) --> A{"num 是否为负数?"}
    A -->|"是"| B["从 9 到 0 降序拼接所有数字并添负号"]
    A -->|"否"| C["取最小非零数字作首位, 其余按 0 到 9 升序拼接"]
    B --> Z(["返回重排后的最小整数"])
    C --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2165 Smallest Value of the Rearranged Number.js](./2165%20Smallest%20Value%20of%20the%20Rearranged%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-value-of-the-rearranged-number/description/
 */

/**
 * @param {number} num
 * @return {number}
 */
var smallestNumber = function (num) {
    const neg = num < 0;
    num = Math.abs(num);
    const cnt = Array(10).fill(0);

    while (num > 0) {
        cnt[num % 10]++;
        num = Math.floor(num / 10);
    }

    let ans = 0;
    if (neg) {
        for (let i = 9; i >= 0; i--) {
            while (cnt[i] > 0) {
                ans = ans * 10 + i;
                cnt[i]--;
            }
        }
        return -ans;
    }

    if (cnt[0] > 0) {
        for (let i = 1; i < 10; i++) {
            if (cnt[i] > 0) {
                cnt[i]--;
                ans = i;
                break;
            }
        }
    }

    for (let i = 0; i < 10; i++) {
        while (cnt[i] > 0) {
            ans = ans * 10 + i;
            cnt[i]--;
        }
    }

    return ans;
};
```

### Go

> 源码：[2165 Smallest Value of the Rearranged Number.go](./2165%20Smallest%20Value%20of%20the%20Rearranged%20Number.go)

```go
// @desc see:https://leetcode.com/problems/smallest-value-of-the-rearranged-number/description/

func smallestNumber(num int64) (ans int64) {
	neg := num < 0
	num = max(num, -num)
	cnt := make([]int, 10)

	for num > 0 {
		cnt[num%10]++
		num /= 10
	}

	if neg {
		for i := 9; i >= 0; i-- {
			for cnt[i] > 0 {
				ans = ans*10 + int64(i)
				cnt[i]--
			}
		}
		return -ans
	}

	if cnt[0] > 0 {
		for i := 1; i < 10; i++ {
			if cnt[i] > 0 {
				cnt[i]--
				ans = int64(i)
				break
			}
		}
	}

	for i := 0; i < 10; i++ {
		for cnt[i] > 0 {
			ans = ans*10 + int64(i)
			cnt[i]--
		}
	}

	return ans
}
```

### Rust

> 源码：[2165 Smallest Value of the Rearranged Number.rs](./2165%20Smallest%20Value%20of%20the%20Rearranged%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/smallest-value-of-the-rearranged-number/description/

impl Solution {
    pub fn smallest_number(num: i64) -> i64 {
        let mut neg = num < 0;
        let mut num = num.abs();
        let mut cnt = vec![0; 10];

        while num > 0 {
            cnt[(num % 10) as usize] += 1;
            num /= 10;
        }

        let mut ans = 0;
        if neg {
            for i in (0..10).rev() {
                while cnt[i] > 0 {
                    ans = ans * 10 + i as i64;
                    cnt[i] -= 1;
                }
            }
            return -ans;
        }

        if cnt[0] > 0 {
            for i in 1..10 {
                if cnt[i] > 0 {
                    cnt[i] -= 1;
                    ans = i as i64;
                    break;
                }
            }
        }

        for i in 0..10 {
            while cnt[i] > 0 {
                ans = ans * 10 + i as i64;
                cnt[i] -= 1;
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2165](https://leetcode.cn/problems/smallest-value-of-the-rearranged-number/description/) · [LeetCode #2165](https://leetcode.com/problems/smallest-value-of-the-rearranged-number/description/)。
