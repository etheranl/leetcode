# [3953. 互质元素的最大得分 (Maximum Score with Co-Prime Element)](https://leetcode.cn/problems/maximum-score-with-co-prime-element/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`数学`、`组合数学`、`枚举`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-score-with-co-prime-element/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-score-with-co-prime-element/description/) | 源码：[JavaScript](./3953%20Maximum%20Score%20with%20Co-Prime%20Element.js) · [Go](./3953%20Maximum%20Score%20with%20Co-Prime%20Element.go) · [Rust](./3953%20Maximum%20Score%20with%20Co-Prime%20Element.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code> 和一个整数 <code>maxVal</code>。</p>

<p>你 <strong>可以</strong> 将 <code>nums</code> 中的任意元素更改为 <strong>小于或等于</strong> <code>maxVal</code> 的任意正整数。每次这样的更改代价为 1。</p>

<p>如果两个整数的 <strong>最大公约数（GCD）</strong> 为 1，则这两个整数 <strong>互质</strong>。</p>

<p>在所有修改之后，你 <strong>必须</strong> 选择一个下标 <code>i</code>，使得 <code>nums[i]</code> 与所有其他元素 <code>nums[j]</code> <strong>互质</strong>。</p>

<p>令：</p>

<ul>
	<li><code>selectedValue</code> 为修改后 <code>nums[i]</code> 的最终值。</li>
	<li><code>modificationCost</code> 为更改的元素总数。</li>
</ul>

<p>得分定义为 <code>score = selectedValue - modificationCost</code></p>

<p>返回 <strong>最大</strong> 可能得分。</p>
<code>gcd(a, b)</code> 表示 <code>a</code> 和 <code>b</code> 的 <strong>最大公约数</strong>。

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,4,6], maxVal = 5</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>将 <code>nums[2]</code> 从 6 更改为 5，代价为 1。选择 <code>nums[2] = 5</code>，因为它与 3 和 4 互质。</p>

<ul>
	<li><code>selectedValue = 5</code></li>
	<li><code>modificationCost = 1</code></li>
	<li>得分为 <code>5 - 1 = 4</code></li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3], maxVal = 4</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>不需要进行任何修改。选择 <code>nums[2] = 3</code>，因为它与 1 和 2 互质。</p>

<ul>
	<li><code>selectedValue = 3</code></li>
	<li><code>modificationCost = 0</code></li>
	<li>得分为 <code>3 - 0 = 3</code></li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,2], maxVal = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>将 <code>nums[0]</code> 从 2 更改为 1，代价为 1。选择 <code>nums[1] = 2</code>，因为它与 1 互质。</p>

<ul>
	<li><code>selectedValue = 2</code></li>
	<li><code>modificationCost = 1</code></li>
	<li>得分为 <code>2 - 1 = 1</code></li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= maxVal &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 选定值 $v$ 后，所有与 $v$ 不互质的位置必须改掉，代价为这些位置的个数，得分 $v$ 减去该代价。 $v\le\textit{maxVal}$，需要快速知道数组中有多少个数与 $v$ 不互质。
>
> 按质因子把数组计数到最小质因子或整除计数上，枚举 $v$ 时用容斥得到不互质的个数。 $v$ 的上界与数组值决定枚举是否对全体 $\textit{maxVal}$ 进行。
>
> 仓库中该题尚无实现代码，思考止于「枚举选定值 + 互质计数」。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> After choosing $v$, every entry not coprime to $v$ must be changed; the score is $v$ minus that count. $v\le\textit{maxVal}$, so we need how many array values share a prime with $v$.
>
> Factor the array into smallest-prime or multiple counts, then inclusion-exclusion on $v$ yields the non-coprime tally. Whether we enumerate all values up to $\textit{maxVal}$ depends on that bound.
>
> This directory has no implemented solution yet; the walkthrough stops at enumerating $v$ plus a coprimality count.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与上界 maxVal"]) --> A["线性筛预处理最小质因子 spf 并统计频次"]
    A --> B["按倍数统计每个整数的倍数出现次数"]
    B --> C["枚举候选目标值 v 并分解其质因子"]
    C --> D["容斥原理计算数组中与 v 不互质元素数作为代价"]
    D --> E["用 v 减去代价更新最大得分"]
    E --> C
    C -->|"枚举结束"| Z(["返回全局最大得分"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3953 Maximum Score with Co-Prime Element.js](./3953%20Maximum%20Score%20with%20Co-Prime%20Element.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-score-with-co-prime-element/description/
 */

/**
 * @param {number[]} nums
 * @param {number} maxVal
 * @return {number}
 */
var maxScore = function(nums, maxVal) {
  let mx = maxVal;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] > mx) mx = nums[i];
  }

  const spf = new Int32Array(mx + 1);
  const primes = [];
  for (let i = 2; i <= mx; i++) {
    if (spf[i] === 0) {
      spf[i] = i;
      primes.push(i);
    }
    for (let j = 0; j < primes.length; j++) {
      const p = primes[j];
      if (i * p > mx || p > spf[i]) break;
      spf[i * p] = p;
    }
  }

  const mu = new Int8Array(mx + 1);
  mu[1] = 1;
  for (let i = 2; i <= mx; i++) {
    const p = spf[i];
    const prev = i / p;
    mu[i] = spf[prev] === p ? 0 : -mu[prev];
  }

  const cnt = new Int32Array(mx + 1);
  for (let i = 0; i < nums.length; i++) cnt[nums[i]]++;

  const multipleCnt = new Int32Array(mx + 1);
  for (let i = 1; i <= mx; i++) {
    let sum = 0;
    for (let j = i; j <= mx; j += i) sum += cnt[j];
    multipleCnt[i] = sum;
  }

  const coprimeCnt = new Int32Array(mx + 1);
  for (let i = 1; i <= mx; i++) {
    const w = mu[i] * multipleCnt[i];
    if (w === 0) continue;
    for (let j = i; j <= mx; j += i) coprimeCnt[j] += w;
  }

  const n = nums.length;
  let result = 0;
  for (let i = 1; i <= mx; i++) {
    const c = n - coprimeCnt[i];
    if (cnt[i] > 0) {
      const score = i - (i !== 1 ? c - 1 : 0);
      if (score > result) result = score;
    } else if (i <= maxVal) {
      const score = i - (c > 1 ? c : 1);
      if (score > result) result = score;
    }
  }
  return result;
};
```

### Go

> 源码：[3953 Maximum Score with Co-Prime Element.go](./3953%20Maximum%20Score%20with%20Co-Prime%20Element.go)

```go
// @desc see:https://leetcode.com/problems/maximum-score-with-co-prime-element/description/

func maxScore(nums []int, maxVal int) int {
	mx := maxVal
	for _, x := range nums {
		if x > mx {
			mx = x
		}
	}

	spf := make([]int, mx+1)
	primes := make([]int, 0)
	for i := 2; i <= mx; i++ {
		if spf[i] == 0 {
			spf[i] = i
			primes = append(primes, i)
		}
		for _, p := range primes {
			if i*p > mx || p > spf[i] {
				break
			}
			spf[i*p] = p
		}
	}

	mu := make([]int, mx+1)
	mu[1] = 1
	for i := 2; i <= mx; i++ {
		p := spf[i]
		prev := i / p
		if spf[prev] == p {
			mu[i] = 0
		} else {
			mu[i] = -mu[prev]
		}
	}

	cnt := make([]int, mx+1)
	for _, x := range nums {
		cnt[x]++
	}

	multipleCnt := make([]int, mx+1)
	for i := 1; i <= mx; i++ {
		sum := 0
		for j := i; j <= mx; j += i {
			sum += cnt[j]
		}
		multipleCnt[i] = sum
	}

	coprimeCnt := make([]int, mx+1)
	for i := 1; i <= mx; i++ {
		w := mu[i] * multipleCnt[i]
		if w == 0 {
			continue
		}
		for j := i; j <= mx; j += i {
			coprimeCnt[j] += w
		}
	}

	n := len(nums)
	result := 0
	for i := 1; i <= mx; i++ {
		c := n - coprimeCnt[i]
		if cnt[i] > 0 {
			sub := 0
			if i != 1 {
				sub = c - 1
			}
			score := i - sub
			if score > result {
				result = score
			}
		} else if i <= maxVal {
			sub := c
			if sub < 1 {
				sub = 1
			}
			score := i - sub
			if score > result {
				result = score
			}
		}
	}
	return result
}
```

### Rust

> 源码：[3953 Maximum Score with Co-Prime Element.rs](./3953%20Maximum%20Score%20with%20Co-Prime%20Element.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-score-with-co-prime-element/description/

impl Solution {
    pub fn max_score(nums: Vec<i32>, max_val: i32) -> i32 {
        let mut mx = max_val as usize;
        for &x in &nums {
            mx = mx.max(x as usize);
        }

        let mut spf = vec![0usize; mx + 1];
        let mut primes = Vec::new();
        for i in 2..=mx {
            if spf[i] == 0 {
                spf[i] = i;
                primes.push(i);
            }
            for &p in &primes {
                if i * p > mx || p > spf[i] {
                    break;
                }
                spf[i * p] = p;
            }
        }

        let mut mu = vec![0i32; mx + 1];
        mu[1] = 1;
        for i in 2..=mx {
            let p = spf[i];
            let prev = i / p;
            mu[i] = if spf[prev] == p { 0 } else { -mu[prev] };
        }

        let mut cnt = vec![0i32; mx + 1];
        for &x in &nums {
            cnt[x as usize] += 1;
        }

        let mut multiple_cnt = vec![0i32; mx + 1];
        for i in 1..=mx {
            let mut sum = 0;
            for j in (i..=mx).step_by(i) {
                sum += cnt[j];
            }
            multiple_cnt[i] = sum;
        }

        let mut coprime_cnt = vec![0i32; mx + 1];
        for i in 1..=mx {
            let w = mu[i] * multiple_cnt[i];
            if w == 0 {
                continue;
            }
            for j in (i..=mx).step_by(i) {
                coprime_cnt[j] += w;
            }
        }

        let n = nums.len() as i32;
        let mut result = 0;
        for i in 1..=mx {
            let c = n - coprime_cnt[i];
            if cnt[i] > 0 {
                let score = i as i32 - if i != 1 { c - 1 } else { 0 };
                result = result.max(score);
            } else if i <= max_val as usize {
                let score = i as i32 - c.max(1);
                result = result.max(score);
            }
        }
        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3953](https://leetcode.cn/problems/maximum-score-with-co-prime-element/description/) · [LeetCode #3953](https://leetcode.com/problems/maximum-score-with-co-prime-element/description/)。
