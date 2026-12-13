'use strict';

const MOD = 1000000007n;

/** Safe modular exponentiation using BigInt — never overflows Number.MAX_SAFE_INTEGER. */
function modPow(base, exp, mod = MOD) {
  let b = BigInt(base) % mod;
  if (b < 0n) b += mod;
  let e = BigInt(exp), res = 1n;
  while (e > 0n) {
    if (e & 1n) res = (res * b) % mod;
    b = (b * b) % mod;
    e >>= 1n;
  }
  return res;
}

function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) [a, b] = [b, a % b];
  return a;
}

function lcm(a, b) {
  return a === 0 || b === 0 ? 0 : (a / gcd(a, b)) * b;
}

/** Sieve of Eratosthenes using Uint8Array — finds all primes <= n in O(n log log n). */
function sievePrimes(n) {
  const isPrime = new Uint8Array(n + 1).fill(1);
  if (n >= 0) isPrime[0] = 0;
  if (n >= 1) isPrime[1] = 0;
  for (let i = 2; i * i <= n; i++) {
    if (isPrime[i]) {
      for (let j = i * i; j <= n; j += i) isPrime[j] = 0;
    }
  }
  const primes = [];
  for (let i = 2; i <= n; i++) if (isPrime[i]) primes.push(i);
  return primes;
}

/** O(n) precomputation, O(1) nCr mod 1e9+7 using BigInt factorials & modular inverses. */
class Combinatorics {
  constructor(maxN, mod = MOD) {
    this.mod = mod;
    this.fact = new BigUint64Array(maxN + 1);
    this.invFact = new BigUint64Array(maxN + 1);
    this.fact[0] = 1n;
    for (let i = 1; i <= maxN; i++) this.fact[i] = (this.fact[i - 1] * BigInt(i)) % mod;
    this.invFact[maxN] = modPow(this.fact[maxN], mod - 2n, mod);
    for (let i = maxN; i > 0; i--) this.invFact[i - 1] = (this.invFact[i] * BigInt(i)) % mod;
  }

  nCr(n, r) {
    if (r < 0 || r > n) return 0;
    return Number((((this.fact[n] * this.invFact[r]) % this.mod) * this.invFact[n - r]) % this.mod);
  }
}

module.exports = { MOD, modPow, gcd, lcm, sievePrimes, Combinatorics };
