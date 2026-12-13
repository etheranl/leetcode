# [3918. 数与其逆序数之间的质数和 (Sum of Primes Between Number and Its Reverse)](https://leetcode.cn/problems/sum-of-primes-between-number-and-its-reverse/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-primes-between-number-and-its-reverse/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-primes-between-number-and-its-reverse/description/) · [源码文件](./3918%20Sum%20of%20Primes%20Between%20Number%20and%20Its%20Reverse.js)

## 题目描述

<p>给你一个整数 <code>n</code>。</p>

<p>令 <code>r</code> 为将 <code>n</code> 的数字反转后得到的整数。</p>

<p>返回从 <code>min(n, r)</code> 到 <code>max(n, r)</code>（包含两端）之间所有 <span data-keyword="prime-number">质数</span> 的&nbsp;<strong>总和</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 13</span></p>

<p><strong>输出：</strong> <span class="example-io">132</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>13 反转后为 31。因此，范围为 <code>[13, 31]</code>。</li>
	<li>该范围内的质数有 13、17、19、23、29 和 31。</li>
	<li>这些质数的总和为 <code>13 + 17 + 19 + 23 + 29 + 31 = 132</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 10</span></p>

<p><strong>输出：</strong> <span class="example-io">17</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>10 反转后为 1。因此，范围为 <code>[1, 10]</code>。</li>
	<li>该范围内的质数有 2、3、5 和 7。</li>
	<li>这些质数的总和为 <code>2 + 3 + 5 + 7 = 17</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 8</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>8 反转后仍为 8。因此，范围为 <code>[8, 8]</code>。</li>
	<li>该范围内没有质数，所以总和为 0。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：预处理质数

> **思考**
>
> $n\le 1000$，反转后仍不超过四位，区间长度至多约 $1000$。对区间内每个数做试除判断质数可以接受，但多次询问或重复判断会浪费。
>
> 预先用埃氏筛得到 $1000$ 以内的质数表，再对 $[\min(n,r),\max(n,r)]$ 做一次线性累加即可。
>
> 筛表只需一次 $O(M \log \log M)$，查询本身为区间长度的线性。

我们注意到，数字 $n$ 的反转数 $r$ 不会超过 1000，因此我们可以预处理出 1000 以内的所有质数。

接下来，我们计算 $\textit{low} = \min(n, r)$ 和 $\textit{high} = \max(n, r)$，然后遍历 $[\textit{low}, \textit{high}]$ 范围内的所有整数，如果该整数是质数，则将其加入答案中。

时间复杂度 $O(n)$，空间复杂度 $O(M)$。其中 $M$ 是预处理质数的上限，这里为 1000。

## Solution Explanation (English)

### Solution 1: Precompute Primes

> **Thinking**
>
> $n\le 1000$, so the reverse has at most four digits and the interval length is at most about $1000$. Trial division on each entry is acceptable, but repeating primality tests is wasteful.
>
> Sieve all primes up to $1000$ once, then sum those that fall in $[\min(n,r),\max(n,r)]$.
>
> The sieve is $O(M \log \log M)$ and the query itself is linear in the interval length.

We note that the reversed number $r$ of $n$ will not exceed 1000, so we can precompute all prime numbers up to 1000.

Next, we compute $\textit{low} = \min(n, r)$ and $\textit{high} = \max(n, r)$, then iterate through all integers in the range $[\textit{low}, \textit{high}]$. If an integer is prime, we add it to the answer.

The time complexity is $O(n)$, and the space complexity is $O(M)$, where $M$ is the upper bound used for prime precomputation, which is 1000 here.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n (n ≤ 1000)"]) --> A["埃氏筛预处理 1000 以内质数标记表 isPrime"]
    A --> B["将 n 按十进制数位反转得到逆序数 r"]
    B --> C["确定闭区间 [min(n, r), max(n, r)]"]
    C --> D["遍历区间内每个整数 x，若 isPrime[x] 为真则累加 x"]
    D --> Z(["返回区间内所有质数之和"])
```

## 代码实现 / Implementation

> 源码：[3918 Sum of Primes Between Number and Its Reverse.js](./3918%20Sum%20of%20Primes%20Between%20Number%20and%20Its%20Reverse.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-primes-between-number-and-its-reverse/description/
 */

const LIMIT = 1000;
const isPrime = new Array(LIMIT + 1).fill(true);
isPrime[0] = isPrime[1] = false;
for(let i = 2; i * i <= LIMIT; i++){
    if (isPrime[i]) {
        for(let j = i * i; j <= LIMIT; j += i){
            isPrime[j] = false;
        }
    }
}
/**
 * @param {number} n
 * @return {number}
 */
function sumOfPrimesInRange(n) {
    const r = parseInt(n.toString().split('').reverse().join(''));
    const low = Math.min(n, r);
    const high = Math.max(n, r);
    let sum = 0;
    for(let x = low; x <= high; x++){
        if (isPrime[x]) sum += x;
    }
    return sum;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3918](https://leetcode.cn/problems/sum-of-primes-between-number-and-its-reverse/description/) · [LeetCode #3918](https://leetcode.com/problems/sum-of-primes-between-number-and-its-reverse/description/)。
