import time

# ---------------- NAIVE STRING MATCHING ----------------
def naive_search(text, pattern):
    comparisons = 0
    positions = []

    for i in range(len(text) - len(pattern) + 1):
        match = True
        for j in range(len(pattern)):
            comparisons += 1
            if text[i + j] != pattern[j]:
                match = False
                break
        if match:
            positions.append(i)

    return positions, comparisons


# ---------------- RABIN KARP ----------------
def rabin_karp(text, pattern, prime=101):
    d = 256
    m = len(pattern)
    n = len(text)
    h = pow(d, m - 1) % prime

    p = 0
    t = 0
    comparisons = 0
    positions = []

    for i in range(m):
        p = (d * p + ord(pattern[i])) % prime
        t = (d * t + ord(text[i])) % prime

    for i in range(n - m + 1):
        if p == t:  # hash match
            for j in range(m):
                comparisons += 1
                if text[i + j] != pattern[j]:
                    break
            else:
                positions.append(i)

        if i < n - m:
            t = (d * (t - ord(text[i]) * h) + ord(text[i + m])) % prime
            if t < 0:
                t += prime

    return positions, comparisons


# ---------------- KMP ----------------
def compute_lps(pattern):
    lps = [0] * len(pattern)
    length = 0
    i = 1

    while i < len(pattern):
        if pattern[i] == pattern[length]:
            length += 1
            lps[i] = length
            i += 1
        else:
            if length != 0:
                length = lps[length - 1]
            else:
                lps[i] = 0
                i += 1
    return lps


def kmp_search(text, pattern):
    lps = compute_lps(pattern)
    i = j = 0
    comparisons = 0
    positions = []

    while i < len(text):
        comparisons += 1
        if text[i] == pattern[j]:
            i += 1
            j += 1

        if j == len(pattern):
            positions.append(i - j)
            j = lps[j - 1]

        elif i < len(text) and text[i] != pattern[j]:
            if j != 0:
                j = lps[j - 1]
            else:
                i += 1

    return positions, comparisons


# ---------------- DRIVER CODE ----------------
text = "BBBDCBDABABCABABCDABABCABAB"
pattern = "BCA"

print("TEXT:", text)
print("PATTERN:", pattern)
print("\n----------------------------------")

# Naive
start = time.time()
pos, comp = naive_search(text, pattern)
end = time.time()
print("Naive Search:")
print("Positions:", pos)
print("Comparisons:", comp)
print("Time:", end - start)

# Rabin Karp
start = time.time()
pos, comp = rabin_karp(text, pattern)
end = time.time()
print("\nRabin-Karp:")
print("Positions:", pos)
print("Comparisons:", comp)
print("Time:", end - start)

# KMP
start = time.time()
pos, comp = kmp_search(text, pattern)
end = time.time()
print("\nKMP:")
print("Positions:", pos)
print("Comparisons:", comp)
print("Time:", end - start)
