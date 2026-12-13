# [906. 超级回文数 (Super Palindromes)](https://leetcode.cn/problems/super-palindromes/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/super-palindromes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/super-palindromes/description/) · [源码文件](./906%20Super%20Palindromes.js)

## 题目描述

<p>如果一个正整数自身是回文数，而且它也是一个回文数的平方，那么我们称这个数为 <strong>超级回文数</strong> 。</p>

<p>现在，给你两个以字符串形式表示的正整数 <font color="#c7254e" face="Menlo, Monaco, Consolas, Courier New, monospace"><span style="caret-color: rgb(199, 37, 78); font-size: 12.6px; background-color: rgb(249, 242, 244);">left</span></font>&nbsp;和 <font color="#c7254e" face="Menlo, Monaco, Consolas, Courier New, monospace"><span style="caret-color: rgb(199, 37, 78); font-size: 12.6px; background-color: rgb(249, 242, 244);">right</span></font>&nbsp; ，统计并返回区间&nbsp;<code>[left, right]</code> 中的 <strong>超级回文数</strong> 的数目。</p>

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<pre>
<b>输入：</b>left = "4", right = "1000"
<b>输出：</b>4
<b>解释：</b>4、9、121 和 484 都是超级回文数。
注意 676 不是超级回文数：26 * 26 = 676 ，但是 26 不是回文数。
</pre>

<p><b>示例 2：</b></p>

<pre>
<b>输入：</b>left = "1", right = "2"
<b>输出：</b>1
</pre>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>1 &lt;= left.length, right.length &lt;= 18</code></li>
	<li><code>left</code>&nbsp;和&nbsp;<code>right</code>&nbsp;仅由数字（0 - 9）组成。</li>
	<li><code>left</code>&nbsp;和&nbsp;<code>right</code>&nbsp;不含前导零。</li>
	<li><code>left</code>&nbsp;和&nbsp;<code>right</code>&nbsp;表示的整数在区间&nbsp;<code>[1, 10<sup>18</sup> - 1]</code> 内。</li>
	<li><code>left</code>&nbsp;小于等于&nbsp;<code>right</code>&nbsp;。</li>
</ul>

## 解题思路（中文）

### 方法一：预处理 + 枚举

> **思考**
>
> 超级回文数 $x=p^2$ 落在 $[L,R]\subseteq[1,10^{18})$。若枚举区间内每个平方再判回文，范围过大。 $p$ 本身必须是回文且 $p<10^9$，其前半部分至多 $10^5$ 量级。
>
> 预处理所有由前半拼接（含或不含中间位）得到的回文 $p$，再检验 $p^2$ 是否落在 $[L,R]$ 且为回文。

根据题目描述，我们假设超级回文数 $x = p^2 \in [1, 10^{18})$，其中 $p$ 是回文数，那么 $p \in [1, 10^9)$。我们可以枚举回文数 $p$ 的前半部分，然后将其翻转后拼接，得到所有的回文数，记录在数组 $ps$ 中。

接下来，我们遍历数组 $ps$，对于每个 $p$，我们计算 $p^2$，判断是否在区间 $[L, R]$ 中，同时判断 $p^2$ 是否是回文数，若是，答案加一。

遍历结束后，返回答案即可。

时间复杂度 $O(M^{\frac{1}{4}} \log M)$，空间复杂度 $O(M^{\frac{1}{4}})$。其中 $M$ 是 $L$ 和 $R$ 的上界，本题中 $M \leq 10^{18}$。

相似题目：

- [2967. 使数组成为等数数组的最小代价](https://github.com/doocs/leetcode/blob/main/solution/2900-2999/2967.Minimum%20Cost%20to%20Make%20Array%20Equalindromic/README.md)

## Solution Explanation (English)

### Solution 1: Preprocessing + Enumeration

> **Thinking**
>
> A super-palindrome is $x=p^2$ inside $[L,R]\subseteq[1,10^{18})$. Testing every square in that range is impossible. $p$ itself must be a palindrome below $10^9$, so its first half has size at most about $10^5$.
>
> Precompute every palindrome obtained by mirroring a prefix (with or without a middle digit), then keep those $p^2$ that lie in $[L,R]$ and are palindromes.

According to the problem description, we assume that the super palindrome number $x = p^2 \in [1, 10^{18})$, where $p$ is a palindrome number, so $p \in [1, 10^9)$. We can enumerate the first half of the palindrome number $p$, then reverse it, and concatenate it to get all palindrome numbers, which are recorded in the array $ps$.

Next, we traverse the array $ps$. For each $p$, we calculate $p^2$, check whether it is in the interval $[L, R]$, and also check whether $p^2$ is a palindrome number. If it is, the answer is incremented by one.

After the traversal, return the answer.

The time complexity is $O(M^{\frac{1}{4}} \log M)$, and the space complexity is $O(M^{\frac{1}{4}})$, where $M$ is the upper bound of $L$ and $R$, and in this problem, $M \leq 10^{18}$.

Similar problems:

- [2967. Minimum Cost to Make Array Equalindromic](https://github.com/doocs/leetcode/blob/main/solution/2900-2999/2967.Minimum%20Cost%20to%20Make%20Array%20Equalindromic/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入区间字符串 left 与 right"]) --> A["枚举前半部 i ∈ [1, 10^5]"]
    A --> B["翻转拼接生成偶长与奇长回文根 p"]
    B --> C["计算平方 x = p × p"]
    C --> D{"x 落在 [L, R] 且 x 为回文数?"}
    D -->|"是"| E["超级回文数计数 ans++"]
    D -->|"否"| A
    E --> Z(["枚举完毕，返回总个数 ans"])
```

## 代码实现 / Implementation

> 源码：[906 Super Palindromes.js](./906%20Super%20Palindromes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/super-palindromes/description/
 */

const ps = Array(2e5).fill(0);
const init = (()=>{
    for(let i = 1; i <= 1e5; ++i){
        const s = i.toString();
        const t1 = s.split('').reverse().join('');
        const t2 = s.slice(0, -1).split('').reverse().join('');
        ps[2 * i - 2] = parseInt(s + t1, 10);
        ps[2 * i - 1] = parseInt(s + t2, 10);
    }
})();
/**
 * @param {string} left
 * @param {string} right
 * @return {number}
 */
function superpalindromesInRange(left, right) {
    const l = BigInt(left);
    const r = BigInt(right);
    const isPalindrome = (x)=>{
        const s = x.toString();
        return s === s.split('').reverse().join('');
    };
    let ans = 0;
    for (const p of ps){
        const x = BigInt(p) * BigInt(p);
        if (x >= l && x <= r && isPalindrome(x)) {
            ++ans;
        }
    }
    return ans;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #906](https://leetcode.cn/problems/super-palindromes/description/) · [LeetCode #906](https://leetcode.com/problems/super-palindromes/description/)。
