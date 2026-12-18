import os, zlib, struct

os.makedirs("guns", exist_ok=True)

def save_png(path, w, h, pixels):
    raw = b"".join(b"\x00" + bytes(pixels[y*w*4:(y+1)*w*4]) for y in range(h))
    def chunk(tag, data):
        return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data) & 0xffffffff)
    ihdr = struct.pack(">IIBBBBB", w, h, 8, 6, 0, 0, 0)
    with open(path, "wb") as f:
        f.write(b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", ihdr) + chunk(b"IDAT", zlib.compress(raw)) + chunk(b"IEND", b""))

GUN_SHAPES = {
    "mp5": [(20,55,140,22,(45,55,72)), (160,60,45,12,(30,41,59)), (50,77,18,34,(15,23,42)), (105,77,18,52,(30,41,59))],
    "awm": [(10,62,150,20,(26,60,40)), (110,54,135,10,(51,65,85)), (65,34,85,14,(15,23,42)), (95,82,24,26,(30,41,59))],
    "uzi": [(55,52,105,26,(51,65,85)), (160,60,36,10,(30,41,59)), (95,78,22,58,(15,23,42))],
    "ak47": [(10,62,55,20,(124,45,18)), (65,55,95,20,(51,65,85)), (160,58,55,16,(124,45,18)), (215,61,50,9,(30,41,59)), (120,75,20,55,(30,41,59))],
    "m4a1": [(15,60,55,20,(30,41,59)), (70,54,130,20,(51,65,85)), (200,59,52,10,(30,41,59)), (125,74,20,48,(15,23,42))],
    "deagle": [(70,48,125,24,(203,213,225)), (76,72,28,48,(30,41,59))],
    "spas12": [(15,60,185,22,(51,65,85)), (200,62,48,14,(30,41,59)), (65,82,22,42,(15,23,42))],
    "minigun": [(25,48,165,36,(51,65,85)), (190,52,70,28,(100,116,139)), (75,32,65,16,(15,23,42))]
}

for name, rects in GUN_SHAPES.items():
    W, H = 280, 150
    buf = [0] * (W * H * 4)
    for rx, ry, rw, rh, (r, g, b) in rects:
        for y in range(ry, min(H, ry + rh)):
            for x in range(rx, min(W, rx + rw)):
                idx = (y * W + x) * 4
                buf[idx:idx+4] = [r, g, b, 255]
    save_png("guns/" + name + ".png", W, H, buf)
print("Created 8 transparent PNGs in guns/")
