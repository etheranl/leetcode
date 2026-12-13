# [3971. 最大总价值 (Maximum Total Value)](https://leetcode.cn/problems/maximum-total-value/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`数学`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-total-value/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-total-value/description/) | 源码：[JavaScript](./3971%20Maximum%20Total%20Value.js) · [Go](./3971%20Maximum%20Total%20Value.go) · [Rust](./3971%20Maximum%20Total%20Value.rs)

## 题目描述

<p>给你两个整数数组 <code>value</code> 和 <code>decay</code>，以及一个整数 <code>m</code>。</p>

<ul>
	<li><code>value[i]</code> 表示下标 <code>i</code> 的初始价值。</li>
	<li><code>decay[i]</code> 表示每次选择下标 <code>i</code> 后，该下标的价值会减少的数值。</li>
</ul>

<p>你可以多次&nbsp;<strong>选择&nbsp;</strong>任意下标。所有下标的总选择次数不得超过 <code>m</code>。</p>

<p>如果重复选择下标 <code>i</code>，第 <code>t</code> 次（从 1 开始计数）获得的价值为 <code>value[i] - decay[i] * (t - 1)</code>。</p>

<p>返回你能够获得的&nbsp;<strong>最大</strong>&nbsp;总价值。由于答案可能很大，请返回其对 <code>10<sup>9</sup> + 7</code> 取模后的结果。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">value = [6,5,4], decay = [2,1,1], m = 4</span></p>

<p><strong>输出：</strong> <span class="example-io">19</span></p>

<p><strong>解释：</strong></p>

<p>一种最优选择序列如下：</p>

<ul>
	<li>选择下标 0，获得的价值为 6。</li>
	<li>选择下标 1，获得的价值为 5。</li>
	<li>选择下标 2，获得的价值为 4。</li>
	<li>再次选择下标 0，获得的价值为 <code>6 - 2 = 4</code>。</li>
</ul>

<p>总价值为 <code>6 + 5 + 4 + 4 = 19</code>。在至多 4 次选择中，没有其他选择序列能获得更高的总价值。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">value = [7,2,2], decay = [3,2,1], m = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">11</span></p>

<p><strong>解释：</strong></p>

<p>一种最优选择序列如下：</p>

<ul>
	<li>选择下标 0，获得的价值为 7。</li>
	<li>再次选择下标 0，获得的价值为 <code>7 - 3 = 4</code>。</li>
</ul>

<p>总价值为 <code>7 + 4 = 11</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">value = [4,3], decay = [5,4], m = 5</span></p>

<p><strong>输出：</strong> <span class="example-io">7</span></p>

<p><strong>解释：</strong></p>

<p>一种最优选择序列如下：</p>

<ul>
	<li>选择下标 0，获得的价值为 4。</li>
	<li>选择下标 1，获得的价值为 3。</li>
</ul>

<p>总价值为 <code>4 + 3 = 7</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= value.length == decay.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= value[i], decay[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= m &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 第 $t$ 次选下标 $i$ 得到 $\textit{value}[i]-\textit{decay}[i]\cdot(t-1)$，这是一个递减的算术序列。 $m$ 次选择应始终取当前还能给出的全局最大下一项。
>
> 每个下标贡献一条递减序列，可用优先队列每次弹出当前最大的下一项并推入下一项，共 $m$ 次。若衰减很快，序列会变为非正则应停止该下标。
>
> 仓库中该题尚无实现代码，思考止于「多路递减序列的堆选择」。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The $t$-th pick of index $i$ yields $\textit{value}[i]-\textit{decay}[i]\cdot(t-1)$, an arithmetic sequence. The $m$ picks should always take the current global next-best term.
>
> Each index is one decreasing stream; a heap pops the best next term $m$ times and pushes the following term. A stream that would go non-positive is dropped.
>
> This directory has no implemented solution yet; the walkthrough stops at multi-way heap selection.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 value、decay 与次数 m"]) --> A["二分第 m 大可用项阈值 x"]
    A --> B["统计每条递减序列中值 ≥ x 的正项总数"]
    B --> C{"总项数是否 ≥ m?"}
    C -->|"是"| D["记录合法阈值并抬高下界"]
    C -->|"否"| E["降低上界"]
    D --> A
    E --> A
    A -->|"二分收敛"| F["等差数列求和累加严格大于阈值项并补齐第 m 项"]
    F --> Z(["返回最大总价值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3971 Maximum Total Value.js](./3971%20Maximum%20Total%20Value.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-total-value/description/
 */

/**
 * @param {number[]} value
 * @param {number[]} decay
 * @param {number} m
 * @return {number}
 */
var maxTotalValue = function(value, decay, m) {
  const n = value.length;
  let mx = 0;
  for (let i = 0; i < n; i++) {
    if (value[i] > mx) mx = value[i];
  }

  const countAtLeast = (x) => {
    let cnt = 0;
    for (let i = 0; i < n; i++) {
      if (value[i] >= x) {
        cnt += Math.floor((value[i] - x) / decay[i]) + 1;
        if (cnt > m) return cnt;
      }
    }
    return cnt;
  };

  const MOD = 1000000007n;
  const sumAtLeast = (x) => {
    let sum = 0n;
    let cnt = 0;
    for (let i = 0; i < n; i++) {
      if (value[i] >= x) {
        const tNum = Math.floor((value[i] - x) / decay[i]) + 1;
        cnt += tNum;
        const t = BigInt(tNum);
        const first = BigInt(value[i]);
        const last = first - BigInt(decay[i]) * (t - 1n);
        sum = (sum + ((first + last) * t) / 2n) % MOD;
      }
    }
    return [sum, cnt];
  };

  if (countAtLeast(1) <= m) {
    return Number(sumAtLeast(1)[0]);
  }

  let left = 2, right = mx;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (countAtLeast(mid) <= m) right = mid - 1;
    else left = mid + 1;
  }
  const [sum, cnt] = sumAtLeast(left);
  return Number((sum + BigInt(m - cnt) * BigInt(left - 1)) % MOD);
};
```

### Go

> 源码：[3971 Maximum Total Value.go](./3971%20Maximum%20Total%20Value.go)

```go
// @desc see:https://leetcode.com/problems/maximum-total-value/description/

func maxTotalValue(value []int, decay []int, m int) int {
	n := len(value)
	mx := 0
	for _, v := range value {
		if v > mx {
			mx = v
		}
	}

	m64 := int64(m)
	countAtLeast := func(x int) int64 {
		var cnt int64
		for i := 0; i < n; i++ {
			if value[i] >= x {
				cnt += int64((value[i]-x)/decay[i] + 1)
				if cnt > m64 {
					return cnt
				}
			}
		}
		return cnt
	}

	const mod = int64(1000000007)
	sumAtLeast := func(x int) (int64, int64) {
		var sum, cnt int64
		for i := 0; i < n; i++ {
			if value[i] >= x {
				t := int64((value[i]-x)/decay[i] + 1)
				cnt += t
				first := int64(value[i])
				last := first - int64(decay[i])*(t-1)
				a, b := first+last, t
				if a&1 == 0 {
					a /= 2
				} else {
					b /= 2
				}
				term := ((a % mod) * (b % mod)) % mod
				sum = (sum + term) % mod
			}
		}
		return sum, cnt
	}

	if countAtLeast(1) <= m64 {
		s, _ := sumAtLeast(1)
		return int(s)
	}

	left, right := 2, mx
	for left <= right {
		mid := left + (right-left)/2
		if countAtLeast(mid) <= m64 {
			right = mid - 1
		} else {
			left = mid + 1
		}
	}
	sum, cnt := sumAtLeast(left)
	rem := (m64 - cnt) % mod
	ans := (sum + (rem*int64(left-1))%mod) % mod
	return int(ans)
}
```

### Rust

> 源码：[3971 Maximum Total Value.rs](./3971%20Maximum%20Total%20Value.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-total-value/description/

impl Solution {
    pub fn max_total_value(value: Vec<i32>, decay: Vec<i32>, m: i32) -> i32 {
        const MOD: i128 = 1_000_000_007;
        let n = value.len();
        let m64 = m as i64;
        let mx = *value.iter().max().unwrap_or(&0) as i64;

        let count_at_least = |x: i64| -> i64 {
            let mut cnt = 0i64;
            for i in 0..n {
                let v = value[i] as i64;
                if v >= x {
                    cnt += (v - x) / decay[i] as i64 + 1;
                    if cnt > m64 {
                        return cnt;
                    }
                }
            }
            cnt
        };

        let sum_at_least = |x: i64| -> (i128, i64) {
            let mut sum = 0i128;
            let mut cnt = 0i64;
            for i in 0..n {
                let v = value[i] as i64;
                if v >= x {
                    let d = decay[i] as i64;
                    let t = (v - x) / d + 1;
                    cnt += t;
                    let first = v as i128;
                    let last = first - (d as i128) * (t as i128 - 1);
                    sum = (sum + ((first + last) * (t as i128)) / 2) % MOD;
                }
            }
            (sum, cnt)
        };

        if count_at_least(1) <= m64 {
            return sum_at_least(1).0 as i32;
        }

        let mut left = 2i64;
        let mut right = mx;
        while left <= right {
            let mid = left + (right - left) / 2;
            if count_at_least(mid) <= m64 {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        }
        let (sum, cnt) = sum_at_least(left);
        ((sum + (m64 - cnt) as i128 * (left - 1) as i128) % MOD) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3971](https://leetcode.cn/problems/maximum-total-value/description/) · [LeetCode #3971](https://leetcode.com/problems/maximum-total-value/description/)。
