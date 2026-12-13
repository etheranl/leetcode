# [3896. 将数组转换为交替质数数组的最少操作次数 (Minimum Operations to Transform Array into Alternating Prime)](https://leetcode.cn/problems/minimum-operations-to-transform-array-into-alternating-prime/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`双指针`、`二分查找`、`数论`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-transform-array-into-alternating-prime/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-transform-array-into-alternating-prime/description/) | 源码：[JavaScript](./3896%20Minimum%20Operations%20to%20Transform%20Array%20into%20Alternating%20Prime.js) · [Go](./3896%20Minimum%20Operations%20to%20Transform%20Array%20into%20Alternating%20Prime.go) · [Rust](./3896%20Minimum%20Operations%20to%20Transform%20Array%20into%20Alternating%20Prime.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>如果满足以下条件，则认为数组是 <strong>交替质数</strong>&nbsp;数组：</p>

<ul>
	<li><strong>偶数</strong> 下标（从 0 开始）处的元素是 <strong>质数</strong>。</li>
	<li><strong>奇数</strong> 下标处的元素是 <strong>非质数</strong>。</li>
</ul>

<p>在一次操作中，你可以将任何元素 <strong>增加</strong> 1。</p>

<p>返回将 <code>nums</code> 转换为 <strong>交替质数</strong>&nbsp;数组所需的 <strong>最少</strong> 操作次数。</p>

<p><strong>质数</strong> 是指大于 1 且仅有两个因数（1 和其本身）的自然数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>下标 0 处的元素必须是质数。将 <code>nums[0] = 1</code> 增加到 2，使用 1 次操作。</li>
	<li>下标 1 处的元素必须是非质数。将 <code>nums[1] = 2</code> 增加到 4，使用 2 次操作。</li>
	<li>下标 2 处的元素已经是质数。</li>
	<li>下标 3 处的元素已经是非质数。</li>
</ul>

<p>总操作次数 = <code>1 + 2 = 3</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,6,7,8]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>下标 0 和 2 处的元素已经是质数。</li>
	<li>下标 1 和 3 处的元素已经是非质数。</li>
</ul>

<p>不需要任何操作。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>下标 0 处的元素必须是质数。将 <code>nums[0] = 4</code> 增加到 5，使用 1 次操作。</li>
	<li>下标 1 处的元素已经是非质数。</li>
</ul>

<p>总操作次数 = 1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：预处理 + 二分查找

> **思考**
>
> 偶数下标须为质数、奇数下标须为合数，只能 $+1$。 $n \le 10^5$，值 $\le 10^5$，需预处理质数。
>
> 偶下标抬到 $\ge x$ 的最小质数，二分质数表即可。
>
> 奇下标若已是合数则不动；质数 $2$ 需加 $2$ 到 $4$，其余质数加 $1$ 即合数。
>
> 埃氏筛出 $2 \times 10^5$ 以内质数，保证抬升后仍在表内。

我们可以先预处理出一个足够大的素数列表，记为 $\textit{primes}$，以及一个布尔数组 $\textit{isPrime}$，其中 $\textit{isPrime}[i]$ 表示 $i$ 是否为素数。

然后我们遍历数组中的每个元素：

- 如果当前元素的下标为偶数，则需要将其增加到下一个素数。我们可以使用二分查找在 $\textit{primes}$ 中找到第一个大于或等于当前元素的素数，并将答案加上它与当前元素的差值。
- 如果当前元素的下标为奇数，并且当前元素是素数，则需要将其增加到下一个非素数。对于素数 2，我们需要增加 2 次才能得到下一个非素数 4；对于其他素数，我们只需要增加 1 次即可得到下一个非素数。

最后返回答案即可。

时间复杂度 $O(n \log P)$，空间复杂度 $O(P)$。其中 $n$ 和 $P$ 分别是数组的长度和预处理的素数列表的长度。

## Solution Explanation (English)

### Solution 1: Preprocessing + Binary Search

> **Thinking**
>
> Even indices must be prime and odd indices composite; we may only add $1$. $n \le 10^5$ and values $\le 10^5$, so primes should be sieved.
>
> An even index rises to the next prime $\ge x$, found by binary search on the prime list.
>
> An odd index already composite stays; prime $2$ needs $+2$ to reach $4$, any other prime needs $+1$.
>
> An Eratosthenes sieve up to $2 \times 10^5$ keeps the raised values inside the table.

We can first preprocess a sufficiently large list of prime numbers, denoted as $\textit{primes}$, and a boolean array $\textit{isPrime}$, where $\textit{isPrime}[i]$ indicates whether $i$ is a prime number.

Then we traverse each element in the array:

- If the index of the current element is even, we need to increase it to the next prime number. We can use binary search on $\textit{primes}$ to find the first prime number greater than or equal to the current element, and add the difference between them to the answer.
- If the index of the current element is odd and the current element is prime, we need to increase it to the next non-prime number. For the prime number 2, we need 2 increments to reach the next non-prime number 4; for other prime numbers, we only need 1 increment to reach the next non-prime number.

Finally, return the answer.

The time complexity is $O(n \log P)$, and the space complexity is $O(P)$, where $n$ and $P$ are the length of the array and the length of the preprocessed prime list, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["埃氏筛预处理 2×10^5 以内质数标记 isPrime 与列表 primes"]
    A --> B["遍历下标 i 与值 x = nums[i]"]
    B --> C{"下标 i 为偶数?"}
    C -->|"是"| D["在 primes 二分首个 ≥ x 的质数 p，累加 p - x"]
    C -->|"否"| E{"x 为质数?"}
    E -->|"是"| F["x = 2 需加 2 到 4，其余质数加 1 变合数"]
    E -->|"否"| G["已是合数，代价为 0"]
    D --> B
    F --> B
    G --> B
    B -->|"遍历完成"| Z(["返回最少总操作次数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3896 Minimum Operations to Transform Array into Alternating Prime.js](./3896%20Minimum%20Operations%20to%20Transform%20Array%20into%20Alternating%20Prime.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-transform-array-into-alternating-prime/description/
 */

const MX = 200000;
const isPrime = (()=>{
    const p = Array(MX + 1).fill(true);
    p[0] = p[1] = false;
    for(let i = 2; i <= Math.floor(MX / i); ++i){
        if (p[i]) {
            for(let j = i * i; j <= MX; j += i){
                p[j] = false;
            }
        }
    }
    return p;
})();
const primes = Array.from({
    length: MX - 1
}, (_1, i)=>i + 2).filter((i)=>isPrime[i]);
/**
 * @param {number[]} nums
 * @return {number}
 */
function minOperations(nums) {
    let ans = 0;
    for(let i = 0; i < nums.length; ++i){
        const x = nums[i];
        if ((i & 1) === 0) {
            const j = _sortedIndex(primes, x);
            ans += primes[j] - x;
        } else if (isPrime[x]) {
            ans += x === 2 ? 2 : 1;
        }
    }
    return ans;
}

function _sortedIndex(a, x) { let l = 0, r = a.length; while (l < r) { const m = (l + r) >>> 1; if (a[m] < x) l = m + 1; else r = m; } return l; }
```

### Go

> 源码：[3896 Minimum Operations to Transform Array into Alternating Prime.go](./3896%20Minimum%20Operations%20to%20Transform%20Array%20into%20Alternating%20Prime.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-transform-array-into-alternating-prime/description/

const MX = 200000

var isPrime = func() []bool {
	p := make([]bool, MX+1)
	for i := range p {
		p[i] = true
	}
	p[0], p[1] = false, false
	for i := 2; i <= MX/i; i++ {
		if p[i] {
			for j := i * i; j <= MX; j += i {
				p[j] = false
			}
		}
	}
	return p
}()

var primes = func() []int {
	var res []int
	for i := 2; i <= MX; i++ {
		if isPrime[i] {
			res = append(res, i)
		}
	}
	return res
}()

func minOperations(nums []int) (ans int) {
	for i, x := range nums {
		if i%2 == 0 {
			j := sort.SearchInts(primes, x)
			ans += primes[j] - x
		} else if isPrime[x] {
			if x == 2 {
				ans += 2
			} else {
				ans++
			}
		}
	}
	return
}
```

### Rust

> 源码：[3896 Minimum Operations to Transform Array into Alternating Prime.rs](./3896%20Minimum%20Operations%20to%20Transform%20Array%20into%20Alternating%20Prime.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-transform-array-into-alternating-prime/description/

use std::sync::OnceLock;

impl Solution {
    pub fn min_operations(nums: Vec<i32>) -> i32 {
        static SIEVE: OnceLock<(Vec<bool>, Vec<i32>)> = OnceLock::new();
        let (is_prime, primes) = SIEVE.get_or_init(|| {
            const MX: usize = 200_000;
            let mut p = vec![true; MX + 1];
            p[0] = false;
            p[1] = false;
            let mut i = 2;
            while i * i <= MX {
                if p[i] {
                    for j in (i * i..=MX).step_by(i) {
                        p[j] = false;
                    }
                }
                i += 1;
            }
            let pr: Vec<i32> = (2..=MX).filter(|&x| p[x]).map(|x| x as i32).collect();
            (p, pr)
        });

        let mut ans = 0;
        for (i, &x) in nums.iter().enumerate() {
            if i % 2 == 0 {
                let j = primes.partition_point(|&p| p < x);
                ans += primes[j] - x;
            } else if x >= 0 && (x as usize) < is_prime.len() && is_prime[x as usize] {
                if x == 2 {
                    ans += 2;
                } else {
                    ans += 1;
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3896](https://leetcode.cn/problems/minimum-operations-to-transform-array-into-alternating-prime/description/) · [LeetCode #3896](https://leetcode.com/problems/minimum-operations-to-transform-array-into-alternating-prime/description/)。
