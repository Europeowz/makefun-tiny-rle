# Build
Smallest-code: main.ts 181B. Regex `/(.)\1*/g` -> `len+char` over whole file (`.` skips LF, runs never cross lines), then strip encoded T line via `/.*\n/`. Read sole /input file, write /output/<id>.out.
Practice: ex1-brief PASS, p1-runs PASS, p2-big PASS (600ms local, cap 5s); 7 edge groups PASS (1 char, 10000Z, ABx5000, 100 lines, 100x10000 random, sample, 9999+1).
Note: score = compressed size of EVERY repo file incl. names; README/BUILD kept minimal.
