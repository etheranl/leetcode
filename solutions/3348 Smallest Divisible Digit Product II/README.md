# [3348. 最小可整除数位乘积 II (Smallest Divisible Digit Product II)](https://leetcode.cn/problems/smallest-divisible-digit-product-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数学`、`字符串`、`回溯`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-divisible-digit-product-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-divisible-digit-product-ii/description/) · [源码文件](./3348%20Smallest%20Divisible%20Digit%20Product%20II.js)

## 题目描述

<p>给你一个字符串&nbsp;<code>num</code>&nbsp;，表示一个 <strong>正</strong>&nbsp;整数，同时给你一个整数 <code>t</code>&nbsp;。</p>

<p>如果一个整数 <strong>没有</strong>&nbsp;任何数位是 0 ，那么我们称这个整数是 <strong>无零</strong>&nbsp;数字。</p>

<p>请你返回一个字符串，这个字符串对应的整数是大于等于 <code>num</code>&nbsp;的<strong>&nbsp;最小无零</strong>&nbsp;整数，且&nbsp;<strong>各数位之积</strong>&nbsp;能被 <code>t</code>&nbsp;整除。如果不存在这样的数字，请你返回 <code>"-1"</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>num = "1234", t = 256</span></p>

<p><span class="example-io"><b>输出：</b>"1488"</span></p>

<p><strong>解释：</strong></p>

<p>大于等于 1234 且能被 256 整除的最小无零整数是 1488 ，它的数位乘积为 256 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>num = "12355", t = 50</span></p>

<p><span class="example-io"><b>输出：</b>"12355"</span></p>

<p><strong>解释：</strong></p>

<p>12355 已经是无零且数位乘积能被 50 整除的整数，它的数位乘积为 150 。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>num = "11111", t = 26</span></p>

<p><span class="example-io"><b>输出：</b>"-1"</span></p>

<p><strong>解释：</strong></p>

<p>不存在大于等于 11111 且数位乘积能被 26 整除的整数。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= num.length &lt;= 2 * 10<sup>5</sup></code></li>
	<li><code>num</code>&nbsp;只包含&nbsp;<code>['0', '9']</code>&nbsp;之间的数字。</li>
	<li><code>num</code> 不包含前导 0 。</li>
	<li><code>1 &lt;= t &lt;= 10<sup>14</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 求不小于 $\textit{num}$ 的最小无零整数，使其数位积被 $t$ 整除。 $|\textit{num}| \le 2 \times 10^5$，不能从 $n$ 起逐个尝试。
>
> $t$ 若含 $2,3,5,7$ 以外的质因子则无解。否则把剩余质因子尽量打成 $8,9,6,4$ 等较大数位，使位数最少。
>
> 自右向左尝试把某一位抬高，并用剩余空位填充 $1$ 与必要因子；若长度不够则在更高位补 $1$ 后构造。这样得到字典序最小的合法数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We need the smallest zero-free integer that is at least $\textit{num}$ and whose digit product is divisible by $t$. With $|\textit{num}| \le 2 \times 10^5$ we cannot increment from $n$.
>
> If $t$ has a prime factor other than $2,3,5,7$, there is no answer. Otherwise we pack the remaining primes into digits $8,9,6,4$ so the length is minimized.
>
> From the right we try to raise one digit and fill the suffix with ones plus those packed digits; if the current length is too short we prepend ones. That yields the lexicographically smallest valid number.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字串 num 与整数 t"]) --> A["分解 t 的 2, 3, 5, 7 质因子"]
    A --> B{"t 含大于 7 的质因子?"}
    B -->|"是"| Z1(["无解，返回 -1"])
    B -->|"否"| C{"扫出首个 0，原串无 0 且直接整除 t?"}
    C -->|"是"| Z2(["返回原串 num"])
    C -->|"否"| D["从右到左枚举抬高某位，检查余下位能否凑足剩余因子"]
    D --> E["成功则高位填 1、低位贪心填大数位；否则补长后从 1 填起"]
    E --> Z3(["返回字典序最小的无零合法串"])
```

## 代码实现 / Implementation

> 源码：[3348 Smallest Divisible Digit Product II.js](./3348%20Smallest%20Divisible%20Digit%20Product%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-divisible-digit-product-ii/description/
 */

/**
 * @param {string} num
 * @param {number} t
 * @return {string}
 */
var smallestNumber = function (num, t) {
    const digitPrimes = [
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [1, 0, 0, 0],
        [0, 1, 0, 0],
        [2, 0, 0, 0],
        [0, 0, 1, 0],
        [1, 1, 0, 0],
        [0, 0, 0, 1],
        [3, 0, 0, 0],
        [0, 2, 0, 0],
    ];

    const factorize = target => {
        const counts = [0, 0, 0, 0];
        const primes = [2, 3, 5, 7];
        for (let i = 0; i < 4; ++i) {
            while (target % primes[i] === 0) {
                target = Math.floor(target / primes[i]);
                ++counts[i];
            }
        }
        return [counts, target === 1];
    };

    const subtract = (a, b) => a.map((x, i) => Math.max(0, x - b[i]));

    const subtractInPlace = (a, b) => {
        for (let i = 0; i < a.length; ++i) {
            a[i] = Math.max(0, a[i] - b[i]);
        }
    };

    const add = (a, b) => {
        for (let i = 0; i < a.length; ++i) {
            a[i] += b[i];
        }
    };

    const toDigits = primes => {
        const count8 = Math.floor(primes[0] / 3);
        const remaining2 = primes[0] % 3;
        const count9 = Math.floor(primes[1] / 2);
        let count3 = primes[1] % 2;
        let count4 = Math.floor(remaining2 / 2);
        let count2 = remaining2 % 2;
        let count6 = 0;
        if (count2 === 1 && count3 === 1) {
            count2 = 0;
            count3 = 0;
            count6 = 1;
        }
        if (count3 === 1 && count4 === 1) {
            count2 = 1;
            count6 = 1;
            count3 = 0;
            count4 = 0;
        }
        return [0, 0, count2, count3, count4, primes[2], count6, primes[3], count8, count9];
    };

    const construct = digits => {
        let res = '';
        for (let d = 2; d < 10; ++d) {
            res += String(d).repeat(digits[d]);
        }
        return res;
    };

    const isSubset = (a, b) => {
        for (let i = 0; i < a.length; ++i) {
            if (b[i] < a[i]) {
                return false;
            }
        }
        return true;
    };

    const sum = a => {
        let s = 0;
        for (const v of a) {
            s += v;
        }
        return s;
    };

    const [required, ok] = factorize(t);
    if (!ok) {
        return '-1';
    }
    const need = toDigits(required);
    if (sum(need) > num.length) {
        return construct(need);
    }

    const prefix = [0, 0, 0, 0];
    for (let i = 0; i < num.length; ++i) {
        add(prefix, digitPrimes[num.charCodeAt(i) - '0'.charCodeAt(0)]);
    }
    let firstZero = num.indexOf('0');
    if (firstZero === -1) {
        firstZero = num.length;
        if (isSubset(required, prefix)) {
            return num;
        }
    }

    const n = num.length;
    for (let i = n - 1; i >= 0; --i) {
        subtractInPlace(prefix, digitPrimes[num.charCodeAt(i) - '0'.charCodeAt(0)]);
        const space = n - 1 - i;
        if (i > firstZero) {
            continue;
        }
        const digit = num.charCodeAt(i) - '0'.charCodeAt(0);
        for (let bigger = digit + 1; bigger < 10; ++bigger) {
            const suffix = toDigits(subtract(subtract(required, prefix), digitPrimes[bigger]));
            if (sum(suffix) <= space) {
                return (
                    num.slice(0, i) + bigger + '1'.repeat(space - sum(suffix)) + construct(suffix)
                );
            }
        }
    }
    const ext = toDigits(required);
    return '1'.repeat(n + 1 - sum(ext)) + construct(ext);
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3348](https://leetcode.cn/problems/smallest-divisible-digit-product-ii/description/) · [LeetCode #3348](https://leetcode.com/problems/smallest-divisible-digit-product-ii/description/)。
