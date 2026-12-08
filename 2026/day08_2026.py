from math import isqrt


def resolve(p, L0):
    # p is 1-indexed
    while p > L0:
        m = p - L0
        n = (isqrt(8 * m + 1) - 1) // 2   # largest n with T(n) <= m
        if n * (n + 1) // 2 < m:           # bump to smallest n with T(n) >= m
            n += 1
        k = m - (n - 1) * n // 2
        p = 2 * n - k
    return p


def password(seed, start, length):
    return "".join(seed[resolve(p, len(seed)) - 1] for p in range(start, start + length))


print(password("bdmwrvhq", 1514, 16))
print(password("bdmwrvhq", 100000000000000 + 1514, 16))