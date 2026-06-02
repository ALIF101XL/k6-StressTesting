## k6 - Simple Stress Testing :

```
# Author  : @ALIF101XL
# License : MIT Indonesia
# Focus   : eLearning IT
```

```
sudobapt update -y && apt upgrade -y \
sudo apt install -y k6 \
sudo k6 run --vus 1000 --duration 1000s script.js
```