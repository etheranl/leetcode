# [2618. 检查是否是类的对象实例 (Check if Object Instance of Class)](https://leetcode.cn/problems/check-if-object-instance-of-class/description/)

> **难度**：中等 (`Medium`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-object-instance-of-class/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-object-instance-of-class/description/) | 源码：[JavaScript](./2618%20Check%20if%20Object%20Instance%20of%20Class.js)

## 题目描述

<p>请你编写一个函数，检查给定的值是否是给定类或超类的实例。</p>

<p>可以传递给函数的数据类型没有限制。例如，值或类可能是&nbsp; <code>undefined</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>func = () =&gt; checkIfInstance(new Date(), Date)
<b>输出：</b>true
<strong>解释：</strong>根据定义，Date 构造函数返回的对象是 Date 的一个实例。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>func = () =&gt; { class Animal {}; class Dog extends Animal {}; return checkIfInstance(new Dog(), Animal); }
<b>输出：</b>true
<strong>解释：</strong>
class Animal {};
class Dog extends Animal {};
checkIfInstanceOf(new Dog(), Animal); // true

Dog 是 Animal 的子类。因此，Dog 对象同时是 Dog 和 Animal 的实例。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>func = () =&gt; checkIfInstance(Date, Date)
<b>输出：</b>false
<strong>解释：</strong>日期的构造函数在逻辑上不能是其自身的实例。
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<b>输入：</b>func = () =&gt; checkIfInstance(5, Number)
<b>输出：</b>true
<strong>解释：</strong>5 是一个 Number。注意，"instanceof" 关键字将返回 false。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 题目要求判断对象是否位于构造函数的原型链上，且须覆盖基本类型装箱、`null`/`undefined` 等边界。直接写 `obj instanceof classFunction` 在基本类型上会失败，也不处理非法构造函数。
>
> 沿 `Object.getPrototypeOf` 上溯即可复现 `instanceof` 的判定：一旦原型等于 `classFunction.prototype` 则成立。构造函数缺失时直接返回假。
>
> 因此先拒绝空的 `classFunction`，再循环提升原型直至尽头。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We must decide whether an object lies on a constructor's prototype chain, including boxed primitives and `null`/`undefined`. Native `instanceof` fails on primitives and does not guard an invalid constructor.
>
> Walking `Object.getPrototypeOf` reproduces the check: equality with `classFunction.prototype` is success. A missing constructor is immediately false.
>
> Reject a nullish `classFunction`, then climb prototypes until the chain ends.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 obj 与 classFunction"]) --> A{"classFunction 为 null 或 undefined?"}
    A -->|"是"| B(["返回 false"])
    A -->|"否"| C{"当前 obj ≠ null 且 ≠ undefined?"}
    C -->|"否"| B
    C -->|"是"| D["获取原型 proto = Object.getPrototypeOf(obj)"]
    D --> E{"proto === classFunction.prototype?"}
    E -->|"是"| F(["返回 true"])
    E -->|"否"| G["沿原型链上移 obj = proto"]
    G --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2618 Check if Object Instance of Class.js](./2618%20Check%20if%20Object%20Instance%20of%20Class.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-object-instance-of-class/description/
 */

/**
 * @param {*} obj
 * @param {*} classFunction
 * @return {boolean}
 */
function checkIfInstanceOf(obj, classFunction) {
    if (classFunction === null || classFunction === undefined) {
        return false;
    }
    while(obj !== null && obj !== undefined){
        const proto = Object.getPrototypeOf(obj);
        if (proto === classFunction.prototype) {
            return true;
        }
        obj = proto;
    }
    return false;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2618](https://leetcode.cn/problems/check-if-object-instance-of-class/description/) · [LeetCode #2618](https://leetcode.com/problems/check-if-object-instance-of-class/description/)。
