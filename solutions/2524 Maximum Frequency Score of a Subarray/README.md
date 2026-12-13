# [2524. 子数组的最大频率分数 (Maximum Frequency Score of a Subarray) 🔒](https://leetcode.cn/problems/maximum-frequency-score-of-a-subarray/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`哈希表`、`数学`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-frequency-score-of-a-subarray/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-frequency-score-of-a-subarray/description/) | 源码：[JavaScript](./2524%20Maximum%20Frequency%20Score%20of%20a%20Subarray.js) · [Go](./2524%20Maximum%20Frequency%20Score%20of%20a%20Subarray.go) · [Rust](./2524%20Maximum%20Frequency%20Score%20of%20a%20Subarray.rs)

## 题目描述

<p>给定一个整数数组 <code>nums</code> 和一个 <strong>正</strong> 整数 <code>k</code> 。</p>

<p>数组的 <strong>频率得分</strong> 是数组中 <strong>不同</strong> 值的 <strong>幂次</strong> 之和，并将和对&nbsp;<code>10<sup>9</sup>&nbsp;+ 7</code> <strong>取模</strong>。</p>

<p>例如，数组 <code>[5,4,5,7,4,4]</code> 的频率得分为 <code>(4<sup>3</sup>&nbsp;+ 5<sup>2</sup>&nbsp;+ 7<sup>1</sup>) modulo (10<sup>9</sup>&nbsp;+ 7) = 96</code> 。</p>

<p>返回 <code>nums</code> 中长度为 <code>k</code> 的 <strong>子数组</strong> 的 <strong>最大&nbsp;</strong>频率得分。你需要返回取模后的最大值，而不是实际值。</p>

<p><strong>子数组</strong>&nbsp;是一个数组的连续部分。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1 ：</strong></p>

<pre>
<b>输入：</b>nums = [1,1,1,2,1,2], k = 3
<b>输出：</b>5
<b>解释：</b>子数组 [2,1,2] 的频率分数等于 5。可以证明这是我们可以获得的最大频率分数。
</pre>

<p><strong class="example">示例 2 ：</strong></p>

<pre>
<b>输入：</b>nums = [1,1,1,1,1,1], k = 4
<b>输出：</b>1
<b>解释：</b>所有长度为 4 的子数组的频率得分都等于 1。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 滑动窗口 + 快速幂

> **思考**
>
> 定长 $k$ 窗口的分数是 $\sum x^{\textit{freq}(x)}\bmod (10^9+7)$，要求所有窗口的最大分数。每个窗口从头计算需对频次做快速幂，窗口数为 $n-k+1$ 时偏慢。
>
> 相邻窗口只进一个元素、出一个元素。用哈希表维护频次，分数按 $x^{c+1}-x^c=(x-1)x^c$ 增量更新（新出现则加 $x$，频次降到 $0$ 则减 $x$）。进出相同则分数不变。

我们用哈希表 $\textit{cnt}$ 维护窗口大小为 $k$ 的元素及其出现的次数。

先算出初始窗口为 $k$ 的所有元素的分数。然后利用滑动窗口，每次加入一个元素，并移除最左边的元素，同时利用快速幂更新分数。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Sliding Window + Fast Power

> **Thinking**
>
> A window of length $k$ scores $\sum x^{\textit{freq}(x)}\bmod (10^9+7)$; we want the maximum over all such windows. Recomputing each window with modular exponentiation is heavy when there are $n-k+1$ of them.
>
> Adjacent windows differ by one insertion and one deletion. Keep frequencies in a hash map and update the score by $x^{c+1}-x^c=(x-1)x^c$ (add $x$ when a value appears, subtract $x$ when its count hits zero). Equal enter/leave leaves the score unchanged.

We use a hash table $\textit{cnt}$ to maintain the elements of the window of size $k$ and their frequencies.

First, calculate the score of all elements in the initial window of size $k$. Then, use a sliding window to add one element at a time and remove the leftmost element, while updating the score using fast power.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与窗口长度 k"]) --> A["初始化哈希表 freq 与分数 sum=0"]
    A --> B{"右端下标 i 未越界?"}
    B -->|"是"| C["nums[i] 入窗并增量累加幂贡献"]
    C --> D{"窗口长度大于 k?"}
    D -->|"是"| E["左端出窗并扣减其幂贡献"]
    D -->|"否"| F{"窗口长度等于 k?"}
    E --> F
    F -->|"是"| G["更新最大分数 ans = max(ans, sum)"]
    F -->|"否"| B
    G --> B
    B -->|"否"| Z(["返回最大频率分数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2524 Maximum Frequency Score of a Subarray.js](./2524%20Maximum%20Frequency%20Score%20of%20a%20Subarray.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-frequency-score-of-a-subarray/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxFrequencyScore = function(nums, k) {
  const MOD = 1e9 + 7;

  let sum = 0;
  let result = 0;
  const frequency = new Map();
  for (let i = 0; i < nums.length; i++) {
    if (!frequency.has(nums[i])) {
      frequency.set(nums[i], []);
    }
    sum = adjustSum(sum, nums[i], frequency.get(nums[i]));

    if (i >= k - 1) {
      if (i >= k) {
        sum = adjustSum(sum, nums[i - k], frequency.get(nums[i - k]), false);
      }
      result = Math.max(result, sum);
    }
  }

  return result;

  function adjustSum(sum, value, powers, add = true) {
    sum = (MOD + sum - (powers.length === 0 ? 0 : powers[powers.length - 1])) % MOD;
    if (add) {
      const newPower = (value * (powers.length === 0 ? 1 : powers[powers.length - 1])) % MOD;
      powers.push(newPower);
    } else {
      powers.pop();
    }
    return (sum + (powers.length === 0 ? 0 : powers[powers.length - 1])) % MOD;
  }
};
```

### Go

> 源码：[2524 Maximum Frequency Score of a Subarray.go](./2524%20Maximum%20Frequency%20Score%20of%20a%20Subarray.go)

```go
// @desc see:https://leetcode.com/problems/maximum-frequency-score-of-a-subarray/description/

func maxFrequencyScore(nums []int, k int) int {
	cnt := map[int]int{}
	for _, v := range nums[:k] {
		cnt[v]++
	}
	cur := 0
	const mod int = 1e9 + 7
	qpow := func(a, n int) int {
		ans := 1
		for ; n > 0; n >>= 1 {
			if n&1 == 1 {
				ans = ans * a % mod
			}
			a = a * a % mod
		}
		return ans
	}
	for k, v := range cnt {
		cur = (cur + qpow(k, v)) % mod
	}
	ans := cur
	for i := k; i < len(nums); i++ {
		a, b := nums[i-k], nums[i]
		if a != b {
			if cnt[b] > 0 {
				cur += (b - 1) * qpow(b, cnt[b]) % mod
			} else {
				cur += b
			}
			if cnt[a] > 1 {
				cur -= (a - 1) * qpow(a, cnt[a]-1) % mod
			} else {
				cur -= a
			}
			cur = (cur + mod) % mod
			ans = max(ans, cur)
			cnt[b]++
			cnt[a]--
		}
	}
	return ans
}
```

### Rust

> 源码：[2524 Maximum Frequency Score of a Subarray.rs](./2524%20Maximum%20Frequency%20Score%20of%20a%20Subarray.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-frequency-score-of-a-subarray/description/

use std::collections::HashMap;

impl Solution {
    pub fn max_frequency_score(nums: Vec<i32>, k: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;

        fn qpow(mut a: i64, mut n: i32) -> i64 {
            let mut ans = 1i64;
            a %= MOD;
            while n > 0 {
                if n & 1 == 1 {
                    ans = ans * a % MOD;
                }
                a = a * a % MOD;
                n >>= 1;
            }
            ans
        }

        let k = k as usize;
        let mut cnt: HashMap<i32, i32> = HashMap::new();
        for &v in &nums[..k] {
            *cnt.entry(v).or_insert(0) += 1;
        }
        let mut cur = 0i64;
        for (&key, &val) in &cnt {
            cur = (cur + qpow(key as i64, val)) % MOD;
        }
        let mut ans = cur;
        for i in k..nums.len() {
            let a = nums[i - k];
            let b = nums[i];
            if a != b {
                let cb = *cnt.get(&b).unwrap_or(&0);
                if cb > 0 {
                    cur += (b as i64 - 1) * qpow(b as i64, cb) % MOD;
                } else {
                    cur += b as i64;
                }
                let ca = *cnt.get(&a).unwrap_or(&0);
                if ca > 1 {
                    cur -= (a as i64 - 1) * qpow(a as i64, ca - 1) % MOD;
                } else {
                    cur -= a as i64;
                }
                cur = (cur % MOD + MOD) % MOD;
                ans = ans.max(cur);
                *cnt.entry(b).or_insert(0) += 1;
                *cnt.entry(a).or_insert(0) -= 1;
            }
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2524](https://leetcode.cn/problems/maximum-frequency-score-of-a-subarray/description/) · [LeetCode #2524](https://leetcode.com/problems/maximum-frequency-score-of-a-subarray/description/)。
