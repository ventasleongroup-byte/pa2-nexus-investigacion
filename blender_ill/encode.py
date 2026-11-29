"""Encode rendered RGBA PNG loops to small MP4s over the flat panel background, plus a poster and a contact sheet.
Usage: python encode.py <n> <png_dir> <fps>   (writes sitio/_src/ill/ill<n>.mp4, ill<n>.jpg)"""
import subprocess, sys, os, glob
n, d, fps = sys.argv[1], sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else '24'
NAME = sys.argv[4] if len(sys.argv) > 4 else 'ill' + n
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'sitio', '_src', 'ill')
os.makedirs(root, exist_ok=True)
from PIL import Image
fr = sorted(glob.glob(os.path.join(d, 'f*.png')))
w, h = Image.open(fr[0]).size
w -= w % 2; h -= h % 2
BG = os.environ.get('BG', '0x0e1c28')
out = os.path.join(root, f'{NAME}.mp4')
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'lavfi', '-i', f'color=c={BG}:s={w}x{h}:r={fps}', '-framerate', fps, '-i', os.path.join(d, 'f%03d.png'),
 '-filter_complex', '[0][1]overlay=0:0:shortest=1,format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-crf', '24', '-movflags', '+faststart', '-an', out], check=True)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', out, '-vf', 'select=eq(n\,%d)' % int(len(fr) * 0.7), '-frames:v', '1', '-q:v', '4', os.path.join(root, f'{NAME}.jpg')], check=True)
print(n, w, h, len(fr), 'frames', os.path.getsize(out) // 1024, 'KB')
