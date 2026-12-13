# [2818. 操作使得分最大 (Apply Operations to Maximize Score)](https://leetcode.cn/problems/apply-operations-to-maximize-score/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`贪心`、`数组`、`数学`、`数论`、`排序`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/apply-operations-to-maximize-score/description/) · [LeetCode 英文题面](https://leetcode.com/problems/apply-operations-to-maximize-score/description/) | 源码：[JavaScript](./2818%20Apply%20Operations%20to%20Maximize%20Score.js) · [Go](./2818%20Apply%20Operations%20to%20Maximize%20Score.go) · [Rust](./2818%20Apply%20Operations%20to%20Maximize%20Score.rs)

## 题目描述

<p>给你一个长度为 <code>n</code>&nbsp;的正整数数组&nbsp;<code>nums</code>&nbsp;和一个整数 <code>k</code>&nbsp;。</p>

<p>一开始，你的分数为 <code>1</code>&nbsp;。你可以进行以下操作至多 <code>k</code>&nbsp;次，目标是使你的分数最大：</p>

<ul>
	<li>选择一个之前没有选过的 <strong>非空</strong>&nbsp;子数组&nbsp;<code>nums[l, ..., r]</code>&nbsp;。</li>
	<li>从&nbsp;<code>nums[l, ..., r]</code>&nbsp;里面选择一个 <strong>质数分数</strong>&nbsp;最高的元素 <code>x</code>&nbsp;。如果多个元素质数分数相同且最高，选择下标最小的一个。</li>
	<li>将你的分数乘以&nbsp;<code>x</code>&nbsp;。</li>
</ul>

<p><code>nums[l, ..., r]</code>&nbsp;表示&nbsp;<code>nums</code>&nbsp;中起始下标为&nbsp;<code>l</code>&nbsp;，结束下标为 <code>r</code>&nbsp;的子数组，两个端点都包含。</p>

<p>一个整数的 <strong>质数分数</strong>&nbsp;等于&nbsp;<code>x</code>&nbsp;不同质因子的数目。比方说，&nbsp;<code>300</code>&nbsp;的质数分数为&nbsp;<code>3</code>&nbsp;，因为&nbsp;<code>300 = 2 * 2 * 3 * 5 * 5</code>&nbsp;。</p>

<p>请你返回进行至多 <code>k</code>&nbsp;次操作后，可以得到的 <strong>最大分数</strong>&nbsp;。</p>

<p>由于答案可能很大，请你将结果对&nbsp;<code>10<sup>9 </sup>+ 7</code>&nbsp;取余后返回。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [8,3,9,3,8], k = 2
<b>输出：</b>81
<b>解释：</b>进行以下操作可以得到分数 81 ：
- 选择子数组 nums[2, ..., 2] 。nums[2] 是子数组中唯一的元素。所以我们将分数乘以 nums[2] ，分数变为 1 * 9 = 9 。
- 选择子数组 nums[2, ..., 3] 。nums[2] 和 nums[3] 质数分数都为 1 ，但是 nums[2] 下标更小。所以我们将分数乘以 nums[2] ，分数变为 9 * 9 = 81 。
81 是可以得到的最高得分。</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [19,12,14,6,10,18], k = 3
<b>输出：</b>4788
<b>解释：</b>进行以下操作可以得到分数 4788 ：
- 选择子数组 nums[0, ..., 0] 。nums[0] 是子数组中唯一的元素。所以我们将分数乘以 nums[0] ，分数变为 1 * 19 = 19 。
- 选择子数组 nums[5, ..., 5] 。nums[5] 是子数组中唯一的元素。所以我们将分数乘以 nums[5] ，分数变为 19 * 18 = 342 。
- 选择子数组 nums[2, ..., 3] 。nums[2] 和 nums[3] 质数分数都为 2，但是 nums[2] 下标更小。所以我们将分数乘以 nums[2] ，分数变为  342 * 14 = 4788 。
4788 是可以得到的最高的分。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length == n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= min(n * (n + 1) / 2, 10<sup>9</sup>)</code></li>
</ul>

## 解题思路（中文）

### 方法一：单调栈 + 排序贪心

> **思考**
>
> 子数组的质数分数由其质因数个数最多的元素决定（并列时取最左）。对每个位置用单调栈求出它作为最高分的左右范围，可贡献 $(i-l)\times(r-i)$ 次操作。次数受 $k$ 限制，故再按数值从大到小贪心取幂，直至用尽 $k$ 次。

我们不妨考虑枚举每个元素 $\textit{nums}[i]$ 作为质数分数最高的元素，那么我们需要找出左边第一个质数分数大于等于当前元素的位置 $l$，以及右边第一个质数分数大于当前元素的位置 $r$，那么以当前元素为最高质数分数的子数组有 $\textit{cnt} = (i - l) \times (r - i)$ 个，它对答案的贡献为 $\textit{nums}[i]^{\textit{cnt}}$。

而题目限制了最多进行 $k$ 次操作，我们可以贪心地从大到小枚举 $\textit{nums}[i]$，每一次算出其子数组的个数 $\textit{cnt}$，如果 $\textit{cnt} \le k$，那么 $\textit{nums}[i]$ 对答案的贡献就是 $\textit{nums}[i]^{\textit{cnt}}$，然后我们更新 $k = k - \textit{cnt}$，继续枚举下一个元素。如果 $\textit{cnt} \gt k$，那么 $\textit{nums}[i]$ 对答案的贡献就是 $\textit{nums}[i]^{k}$，然后退出循环。

枚举结束，返回答案即可。注意，由于幂次较大，我们需要用到快速幂。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Monotonic Stack + Greedy

> **Thinking**
>
> A subarray's prime score is that of its leftmost maximum-score element. Monotonic stacks give the span where $\textit{nums}[i]$ is that maximum, contributing $(i-l)\times(r-i)$ operations. With at most $k$ operations, we raise the largest values to those powers first until $k$ is exhausted.

It is not difficult to see that the number of subarrays with the highest prime score of an element $\textit{nums}[i]$ is $\textit{cnt} = (i - l) \times (r - i)$, where $l$ is the leftmost index such that $\textit{primeScore}(\textit{nums}[l]) \ge \textit{primeScore}(\textit{nums}[i])$, and $r$ is the rightmost index such that $\textit{primeScore}(\textit{nums}[r]) \ge \textit{primeScore}(\textit{nums}[i])$.

Since we are allowed to operate at most $k$ times, we can greedily enumerate $\textit{nums}[i]$ from large to small, and compute the $\textit{cnt}$ of each element. If $\textit{cnt} \le k$, then the contribution of $\textit{nums}[i]$ to the answer is $\textit{nums}[i]^{\textit{cnt}}$, and we update $k = k - \textit{cnt}$. If $\textit{cnt} \gt k$, then the contribution of $\textit{nums}[i]$ to the answer is $\textit{nums}[i]^{k}$, and we break out the loop.

Return the answer after the loop. Note that the power is large, so we need to use fast power.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 k"]) --> A["预处理每个数的质因数个数作为质数分数"]
    A --> B["单调栈求左右边界 left 与 right"]
    B --> C["按数值降序排列，遍历元素 (i, val)"]
    C --> D["取次数 c = min(k, (i - left[i]) × (right[i] - i))"]
    D --> E["ans 乘 pow(val, c) mod P，k 减等于 c"]
    E --> F{"k 大于 0 且仍有元素?"}
    F -->|"是"| C
    F -->|"否"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2818 Apply Operations to Maximize Score.js](./2818%20Apply%20Operations%20to%20Maximize%20Score.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/apply-operations-to-maximize-score/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function maximumScore(nums, k) {
    const mod = 10 ** 9 + 7;
    const n = nums.length;
    const arr = Array(n).fill(0).map(()=>Array(3).fill(0));
    const left = Array(n).fill(-1);
    const right = Array(n).fill(n);
    for(let i = 0; i < n; ++i){
        arr[i] = [
            i,
            primeFactors(nums[i]),
            nums[i]
        ];
    }
    const stk = [];
    for (const [i, f, _] of arr){
        while(stk.length && arr[stk.at(-1)][1] < f){
            stk.pop();
        }
        if (stk.length) {
            left[i] = stk.at(-1);
        }
        stk.push(i);
    }
    stk.length = 0;
    for(let i = n - 1; i >= 0; --i){
        const f = arr[i][1];
        while(stk.length && arr[stk.at(-1)][1] <= f){
            stk.pop();
        }
        if (stk.length) {
            right[i] = stk.at(-1);
        }
        stk.push(i);
    }
    arr.sort((a, b)=>b[2] - a[2]);
    let ans = 1n;
    for (const [i, _, x] of arr){
        const l = left[i];
        const r = right[i];
        const cnt = (i - l) * (r - i);
        if (cnt <= k) {
            ans = ans * qpow(BigInt(x), cnt, mod) % BigInt(mod);
            k -= cnt;
        } else {
            ans = ans * qpow(BigInt(x), k, mod) % BigInt(mod);
            break;
        }
    }
    return Number(ans);
}
function primeFactors(n) {
    let i = 2;
    const s = new Set();
    while(i * i <= n){
        while(n % i === 0){
            s.add(i);
            n = Math.floor(n / i);
        }
        ++i;
    }
    if (n > 1) {
        s.add(n);
    }
    return s.size;
}
function qpow(a, n, mod) {
    let ans = 1n;
    for(; n; n >>>= 1){
        if (n & 1) {
            ans = ans * a % BigInt(mod);
        }
        a = a * a % BigInt(mod);
    }
    return ans;
}
```

### Go

> 源码：[2818 Apply Operations to Maximize Score.go](./2818%20Apply%20Operations%20to%20Maximize%20Score.go)

```go
// @desc see:https://leetcode.com/problems/apply-operations-to-maximize-score/description/

func maximumScore(nums []int, k int) int {
	n := len(nums)
	const mod = 1e9 + 7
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
	arr := make([][3]int, n)
	left := make([]int, n)
	right := make([]int, n)
	for i, x := range nums {
		left[i] = -1
		right[i] = n
		arr[i] = [3]int{i, primeFactors(x), x}
	}
	stk := []int{}
	for _, e := range arr {
		i, f := e[0], e[1]
		for len(stk) > 0 && arr[stk[len(stk)-1]][1] < f {
			stk = stk[:len(stk)-1]
		}
		if len(stk) > 0 {
			left[i] = stk[len(stk)-1]
		}
		stk = append(stk, i)
	}
	stk = []int{}
	for i := n - 1; i >= 0; i-- {
		f := arr[i][1]
		for len(stk) > 0 && arr[stk[len(stk)-1]][1] <= f {
			stk = stk[:len(stk)-1]
		}
		if len(stk) > 0 {
			right[i] = stk[len(stk)-1]
		}
		stk = append(stk, i)
	}
	sort.Slice(arr, func(i, j int) bool { return arr[i][2] > arr[j][2] })
	ans := 1
	for _, e := range arr {
		i, x := e[0], e[2]
		l, r := left[i], right[i]
		cnt := (i - l) * (r - i)
		if cnt <= k {
			ans = ans * qpow(x, cnt) % mod
			k -= cnt
		} else {
			ans = ans * qpow(x, k) % mod
			break
		}
	}
	return ans
}

func primeFactors(n int) int {
	i := 2
	ans := map[int]bool{}
	for i <= n/i {
		for n%i == 0 {
			ans[i] = true
			n /= i
		}
		i++
	}
	if n > 1 {
		ans[n] = true
	}
	return len(ans)
}
```

### Rust

> 源码：[2818 Apply Operations to Maximize Score.rs](./2818%20Apply%20Operations%20to%20Maximize%20Score.rs)

```rust
// @desc see:https://leetcode.com/problems/apply-operations-to-maximize-score/description/

impl Solution {
    pub fn maximum_score(nums: Vec<i32>, k: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;

        fn qpow(mut a: i64, mut n: i64) -> i64 {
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

        fn prime_factors(mut n: i32) -> i32 {
            let mut cnt = 0;
            let mut i = 2;
            while i * i <= n {
                if n % i == 0 {
                    cnt += 1;
                    while n % i == 0 {
                        n /= i;
                    }
                }
                i += 1;
            }
            if n > 1 {
                cnt += 1;
            }
            cnt
        }

        let n = nums.len();
        let scores: Vec<i32> = nums.iter().map(|&x| prime_factors(x)).collect();
        let mut left = vec![-1isize; n];
        let mut right = vec![n as isize; n];
        let mut stk: Vec<usize> = Vec::new();
        for (i, &f) in scores.iter().enumerate() {
            while let Some(&top) = stk.last() {
                if scores[top] < f {
                    stk.pop();
                } else {
                    break;
                }
            }
            if let Some(&top) = stk.last() {
                left[i] = top as isize;
            }
            stk.push(i);
        }
        stk.clear();
        for i in (0..n).rev() {
            let f = scores[i];
            while let Some(&top) = stk.last() {
                if scores[top] <= f {
                    stk.pop();
                } else {
                    break;
                }
            }
            if let Some(&top) = stk.last() {
                right[i] = top as isize;
            }
            stk.push(i);
        }

        let mut order: Vec<usize> = (0..n).collect();
        order.sort_unstable_by(|&a, &b| nums[b].cmp(&nums[a]));

        let mut k = k as i64;
        let mut ans = 1i64;
        for i in order {
            let cnt = (i as i64 - left[i] as i64) * (right[i] as i64 - i as i64);
            let take = cnt.min(k);
            ans = ans * qpow(nums[i] as i64, take) % MOD;
            k -= take;
            if k == 0 {
                break;
            }
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2818](https://leetcode.cn/problems/apply-operations-to-maximize-score/description/) · [LeetCode #2818](https://leetcode.com/problems/apply-operations-to-maximize-score/description/)。
