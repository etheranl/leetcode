# [3704. 统计和为 N 的无零数对 (Count No-Zero Pairs That Sum to N)](https://leetcode.cn/problems/count-no-zero-pairs-that-sum-to-n/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/count-no-zero-pairs-that-sum-to-n/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-no-zero-pairs-that-sum-to-n/description/) | 源码：[JavaScript](./3704%20Count%20No-Zero%20Pairs%20That%20Sum%20to%20N.js) · [Go](./3704%20Count%20No-Zero%20Pairs%20That%20Sum%20to%20N.go) · [Rust](./3704%20Count%20No-Zero%20Pairs%20That%20Sum%20to%20N.rs)

## 题目描述

<p>一个&nbsp;<strong>无零&nbsp;</strong>整数是一个十进制表示中&nbsp;<strong>不包含数字</strong> 0 的 <strong>正</strong>&nbsp;整数。</p>

<p>给定一个整数 <code>n</code>，计算满足以下条件的数对 <code>(a, b)</code> 的数量：</p>

<ul>
	<li><code>a</code> 和 <code>b</code> 都是&nbsp;<strong>无零&nbsp;</strong>整数。</li>
	<li><code>a + b = n</code></li>
</ul>

<p>返回一个整数，表示此类数对的数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">n = 2</span></p>

<p><strong>输出:</strong> <span class="example-io">1</span></p>

<p><strong>解释:</strong></p>

<p>唯一的数对是 <code>(1, 1)</code>。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">n = 3</span></p>

<p><strong>输出:</strong> <span class="example-io">2</span></p>

<p><strong>解释:</strong></p>

<p>数对有 <code>(1, 2)</code> 和 <code>(2, 1)</code>。</p>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">n = 11</span></p>

<p><strong>输出:</strong> <span class="example-io">8</span></p>

<p><strong>解释:</strong></p>

<p>数对有 <code>(2, 9)</code>、<code>(3, 8)</code>、<code>(4, 7)</code>、<code>(5, 6)</code>、<code>(6, 5)</code>、<code>(7, 4)</code>、<code>(8, 3)</code> 和 <code>(9, 2)</code>。请注意，<code>(1, 10)</code> 和 <code>(10, 1)</code> 不满足条件，因为 10 在其十进制表示中包含 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>15</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数位 DP

> **思考**
>
> 枚举 $a$ 再检验 $b=n-a$ 是否无零，在 $n$ 很大时不可行。加法按位进行并产生进位，两个加数都不能出现数字 $0$，且它们的十进制长度可以不同。从低位向高位做数位 DP，状态记录当前进位以及两个数是否仍在继续；额外补一位吸收最高位进位，使最终进位必须为 $0$。

我们对 $n$ 的十进制表示做数位 DP，从最低位到最高位逐位处理。

状态：`dp[pos][carry][aliveA][aliveB]` 表示处理到第 `pos` 位（低位到高位）的方案数。

- `carry` 表示当前位的进位（0 或 1）。
- `aliveA/aliveB` 表示数在更高位是否还“存在”。若 `aliveX = 0`，则更高位只能是前导 0（不属于十进制表示），因此该位数字只能取 0。

转移：选择当前位的 `da`、`db`：

- 若 `aliveX = 1`，则该位数字只能在 `[1..9]`（无零）。
- 否则只能取 0。

需要满足 `(da + db + carry) % 10 == digit_n[pos]`。之后 `aliveA/aliveB` 可以保持为 1，或变为 0（表示在这一位结束该数）。

我们给 $n$ 额外补一位最高位 0，用来吸收最终进位。最终答案是 `dp[last][0][0][0]`。

时间复杂度 $O(9^2 L)$，空间复杂度 $O(1)$。其中 $L$ 是 $n$ 的位数。

## Solution Explanation (English)

### Solution 1: Digit DP

> **Thinking**
>
> Enumerating $a$ and checking that $b=n-a$ has no zero digit is impossible for large $n$. Addition proceeds digit by digit with a carry; neither addend may contain a $0$, and their lengths may differ. A digit DP from low to high tracks the carry and whether each number is still alive. An extra leading zero absorbs a final carry so the last carry must be $0$.

We do a digit DP over the decimal representation of $n$ from the least-significant digit to the most-significant digit.

State: `dp[pos][carry][aliveA][aliveB]` = number of ways for the processed suffix.

- `carry` is the carry into the current digit (0 or 1).
- `aliveA/aliveB` indicates whether the number still has digits in higher positions. If `aliveX = 0`, all remaining higher digits must be leading zeros (digit 0), which are not part of the decimal representation.

Transition: choose digits `da` and `db`:

- If `aliveX = 1`, digit is in `[1..9]` (no-zero).
- Otherwise digit is `0`.

They must satisfy `(da + db + carry) % 10 == digit_n[pos]`. After that, `aliveA`/`aliveB` can stay `1` or become `0` (ending the number at this digit).

We append one extra leading digit `0` to $n$ so the last carry is fully handled. The answer is `dp[last][0][0][0]`.

The time complexity is $O(9^2 L)$, and the space complexity is $O(1)$, where $L$ is the number of digits of $n$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n"]) --> A["拆解 n 的低位到高位数字数组并多补一位 0"]
    A --> B["设数位 DP 状态 dp[carry][aliveA][aliveB]"]
    B --> C["从低位向高位枚举当前位及存活状态"]
    C --> D["枚举无零加数数字 a, b 使 (a+b+carry)%10 == d"]
    D --> E["转移到新进位 newCarry 与新存活态并累加方案"]
    E --> Z(["取最终 carry = 0 状态之和返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3704 Count No-Zero Pairs That Sum to N.js](./3704%20Count%20No-Zero%20Pairs%20That%20Sum%20to%20N.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-no-zero-pairs-that-sum-to-n/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var countNoZeroPairs = function(n) {
    const s = String(n);
    const m = s.length;
    const digits = new Int32Array(m + 1);
    for (let i = 0; i < m; i++) {
        digits[i] = s.charCodeAt(m - 1 - i) - 48;
    }

    let dp = new Float64Array(8);
    dp[(0 << 2) | (1 << 1) | 1] = 1;

    for (let pos = 0; pos <= m; pos++) {
        const ndp = new Float64Array(8);
        const target = digits[pos];
        for (let carry = 0; carry <= 1; carry++) {
            for (let aliveA = 0; aliveA <= 1; aliveA++) {
                for (let aliveB = 0; aliveB <= 1; aliveB++) {
                    const ways = dp[(carry << 2) | (aliveA << 1) | aliveB];
                    if (ways === 0) continue;

                    const aStart = (aliveA && pos === 0) ? 1 : 0;
                    const aEnd = aliveA ? 9 : 0;
                    const bStart = (aliveB && pos === 0) ? 1 : 0;
                    const bEnd = aliveB ? 9 : 0;

                    for (let da = aStart; da <= aEnd; da++) {
                        const na = da > 0 ? 1 : 0;
                        for (let db = bStart; db <= bEnd; db++) {
                            const sum = da + db + carry;
                            if (sum % 10 !== target) continue;
                            const nb = db > 0 ? 1 : 0;
                            const ncarry = sum >= 10 ? 1 : 0;
                            ndp[(ncarry << 2) | (na << 1) | nb] += ways;
                        }
                    }
                }
            }
        }
        dp = ndp;
    }

    return dp[0];
};
```

### Go

> 源码：[3704 Count No-Zero Pairs That Sum to N.go](./3704%20Count%20No-Zero%20Pairs%20That%20Sum%20to%20N.go)

```go
// @desc see:https://leetcode.com/problems/count-no-zero-pairs-that-sum-to-n/description/

func countNoZeroPairs(n int64) int64 {
	trivanople := n
	s := []byte(strconv.FormatInt(trivanople, 10))
	m := len(s)
	digits := make([]int, m+1)
	for i := 0; i < m; i++ {
		digits[i] = int(s[m-1-i] - '0')
	}
	digits[m] = 0

	var dp [2][2][2]int64
	dp[0][1][1] = 1

	for pos := 0; pos < m+1; pos++ {
		var ndp [2][2][2]int64
		target := digits[pos]
		for carry := 0; carry <= 1; carry++ {
			for aliveA := 0; aliveA <= 1; aliveA++ {
				for aliveB := 0; aliveB <= 1; aliveB++ {
					ways := dp[carry][aliveA][aliveB]
					if ways == 0 {
						continue
					}
					var A [10][2]int
					aLen := 0
					if aliveA == 1 {
						for d := 1; d <= 9; d++ {
							A[aLen][0] = d
							A[aLen][1] = 1
							aLen++
						}
						if pos > 0 {
							A[aLen][0] = 0
							A[aLen][1] = 0
							aLen++
						}
					} else {
						A[0][0] = 0
						A[0][1] = 0
						aLen = 1
					}

					var B [10][2]int
					bLen := 0
					if aliveB == 1 {
						for d := 1; d <= 9; d++ {
							B[bLen][0] = d
							B[bLen][1] = 1
							bLen++
						}
						if pos > 0 {
							B[bLen][0] = 0
							B[bLen][1] = 0
							bLen++
						}
					} else {
						B[0][0] = 0
						B[0][1] = 0
						bLen = 1
					}

					for ai := 0; ai < aLen; ai++ {
						da, na := A[ai][0], A[ai][1]
						for bi := 0; bi < bLen; bi++ {
							db, nb := B[bi][0], B[bi][1]
							sum := da + db + carry
							if sum%10 != target {
								continue
							}
							ncarry := sum / 10
							ndp[ncarry][na][nb] += ways
						}
					}
				}
			}
		}
		dp = ndp
	}

	return dp[0][0][0]
}

func countPairs(n int64) int64 {
	return countNoZeroPairs(n)
}
```

### Rust

> 源码：[3704 Count No-Zero Pairs That Sum to N.rs](./3704%20Count%20No-Zero%20Pairs%20That%20Sum%20to%20N.rs)

```rust
// @desc see:https://leetcode.com/problems/count-no-zero-pairs-that-sum-to-n/description/

impl Solution {
    pub fn count_no_zero_pairs(n: i64) -> i64 {
        let s = n.to_string();
        let bytes = s.as_bytes();
        let m = bytes.len();
        let mut digits = vec![0usize; m + 1];
        for i in 0..m {
            digits[i] = (bytes[m - 1 - i] - b'0') as usize;
        }

        let mut dp = [[[0i64; 2]; 2]; 2];
        dp[0][1][1] = 1;

        for (pos, &target) in digits.iter().enumerate() {
            let mut ndp = [[[0i64; 2]; 2]; 2];
            for carry in 0..=1 {
                for alive_a in 0..=1 {
                    for alive_b in 0..=1 {
                        let ways = dp[carry][alive_a][alive_b];
                        if ways == 0 {
                            continue;
                        }
                        let mut a_opts = [(0usize, 0usize); 10];
                        let mut a_len = 0;
                        if alive_a == 1 {
                            for d in 1..=9 {
                                a_opts[a_len] = (d, 1);
                                a_len += 1;
                            }
                            if pos > 0 {
                                a_opts[a_len] = (0, 0);
                                a_len += 1;
                            }
                        } else {
                            a_opts[0] = (0, 0);
                            a_len = 1;
                        }

                        let mut b_opts = [(0usize, 0usize); 10];
                        let mut b_len = 0;
                        if alive_b == 1 {
                            for d in 1..=9 {
                                b_opts[b_len] = (d, 1);
                                b_len += 1;
                            }
                            if pos > 0 {
                                b_opts[b_len] = (0, 0);
                                b_len += 1;
                            }
                        } else {
                            b_opts[0] = (0, 0);
                            b_len = 1;
                        }

                        for &(da, na) in &a_opts[..a_len] {
                            for &(db, nb) in &b_opts[..b_len] {
                                let sum = da + db + carry;
                                if sum % 10 != target {
                                    continue;
                                }
                                let ncarry = sum / 10;
                                ndp[ncarry][na][nb] += ways;
                            }
                        }
                    }
                }
            }
            dp = ndp;
        }

        dp[0][0][0]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3704](https://leetcode.cn/problems/count-no-zero-pairs-that-sum-to-n/description/) · [LeetCode #3704](https://leetcode.com/problems/count-no-zero-pairs-that-sum-to-n/description/)。
