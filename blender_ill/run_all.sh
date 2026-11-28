#!/bin/bash
# renders the 5 loops sequentially (Cycles uses every core). Usage: run_all.sh
cd "$(dirname "$0")/.."
for i in 1 2 3 4 5; do
  n=72; [ $i -ge 4 ] && n=96
  /e/BLENDER/blender.exe -b -P blender_ill/scene$i.py -- 1 $n "E:/tmp_ill/r$i" 8 75 > "E:/tmp_ill/log$i.txt" 2>&1
  echo "scene $i done" >> E:/tmp_ill/progress.txt
done
echo ALLDONE >> E:/tmp_ill/progress.txt
