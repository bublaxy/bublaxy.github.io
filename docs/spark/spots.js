// Author in half-resolution image coordinates. Each entry is an independent
// difference: center, hit radius, personality category and drawing instruction.
// A crop copies painted detail from the original, never from a previous layer.
const crop = (x, y, w, h, scale = 1, flip = false) => ({
  x,
  y,
  w,
  h,
  scale,
  flip,
});
// Source-space contours exclude surrounding leaves, table edges and sky.
const cut = (x, y, scale, outline, shadow = false) => ({
  x,
  y,
  scale,
  outline,
  shadow,
});
const petals =
  "M-11 0Q-14 -8 -5 -6Q0 -15 4 -7Q14 -8 9 0Q13 8 4 7Q-2 14 -6 6Q-13 8 -11 0";
const daisy =
  "M-12 -3Q-17 -12 -6 -10Q-2 -17 3 -10Q12 -14 11 -4Q19 2 10 4Q11 14 2 10Q-6 17 -8 8Q-17 9 -12 2Z";
const cafe = [
  [114, 117, 15, 3, 155, "吊灯颜色", "Lamp color"],
  [370, 111, 11, 3, "tassel", "灯下流苏", "Tassel"],
  [505, 67, 8, 2, "sun", "画中夕阳", "Sunset"],
  [742, 65, 6, 0, "bell", "猫咪铃铛", "Bell"],
  [114, 228, 11, 2, "heart", "爱心靠垫", "Heart"],
  [333, 209, 15, 2, 130, "花束颜色", "Bouquet"],
  [510, 180, 20, 0, "glasses", "猫咪眼镜", "Glasses"],
  [691, 241, 8, 4, "candle", "蛋糕蜡烛", "Candle"],
  [53, 300, 13, 4, cut(314, 368, 1.04, daisy), "白色雏菊", "Daisy"],
  [219, 308, 11, 2, "steam", "杯口热气", "Steam"],
  [338, 415, 11, 2, "cream", "草莓夹心", "Strawberry"],
  [706, 344, 11, 2, "paw", "毯上爪印", "Paw print"],
  [165, 454, 10, 4, cut(314, 368, 0.7, daisy), "书上雏菊", "Daisy"],
  [490, 418, 12, 0, "yarn", "毛线球", "Yarn ball"],
];
const store = [
  [205, 92, 8, 2, "heart", "棚上爱心", "Heart"],
  [
    252,
    175,
    9,
    1,
    cut(
      42,
      47,
      0.82,
      "M0 -4Q-9 -5 -5 -10Q-1 -17 3 -10Q11 -16 15 -8L11 -5Q20 0 15 2L10 2Q11 13 3 13L-1 9Q-10 15 -13 5Q-15 -2 0 -4Z",
    ),
    "帽上樱花",
    "Blossom",
  ],
  [
    417,
    301,
    10,
    2,
    cut(408, 305, 0.97, "M-7 2Q-9 -3 -5 -5Q4 -10 7 -1L7 4Q-1 8 -7 3Z", false),
    "箱中橙子",
    "Orange",
  ],
  [641, 82, 15, 3, "birds", "飞鸟", "Birds"],
  [103, 252, 6, 0, "bow", "猫咪领结", "Bow"],
  [508, 247, 15, 2, 160, "花盆颜色", "Flowerpot"],
  [605, 213, 9, 4, "butterfly", "蓝蝴蝶", "Butterfly"],
  [134, 353, 9, 2, "paw", "靠垫爪印", "Paw print"],
  [367, 391, 7, 0, "bell", "小狗铃铛", "Bell"],
  [34, 459, 9, 4, "flower", "花桶图案", "Flower"],
  [486, 294, 10, 2, "plain", "冰淇淋筒", "Ice cream"],
  [
    722,
    331,
    10,
    2,
    cut(
      646,
      326,
      0.82,
      "M-15 5Q-14 -3 -9 -5L-4 -8L0 -5L8 -7L15 1Q16 8 0 8Z",
      true,
    ),
    "桌上草莓",
    "Berries",
  ],
  [195, 422, 13, 4, 210, "花箱颜色", "Flower box"],
  [472, 446, 13, 2, crop(591, 500, 38, 19, 1.2), "地上花瓣", "Petals"],
];
const train = [
  [161, 69, 13, 3, 150, "风铃颜色", "Wind chime"],
  [281, 133, 11, 2, crop(248, 112, 25, 25), "牵牛花", "Glory vine"],
  [479, 84, 13, 3, "birds", "海鸥", "Gulls"],
  [493, 155, 10, 3, "beacon", "灯塔光芒", "Beacon"],
  [71, 204, 9, 4, "butterfly", "蓝蝴蝶", "Butterfly"],
  [150, 206, 12, 1, crop(249, 113, 24, 24), "帽檐花朵", "Hat flower"],
  [341, 221, 10, 2, cut(64, 193, 0.86, petals), "车篮红花", "Red flower"],
  [431, 210, 13, 2, crop(388, 206, 24, 30, 1.05, true), "海上帆船", "Sailboat"],
  [703, 195, 10, 2, "passenger", "车窗乘客", "Passenger"],
  [120, 348, 11, 0, "stripes", "猫咪条纹", "Stripes"],
  [53, 444, 13, 4, 121, "绣球颜色", "Hydrangea"],
  [
    211,
    445,
    10,
    2,
    cut(
      256,
      442,
      0.91,
      "M-8 -3Q-10 -8 -3 -7Q1 -13 6 -7Q10 -6 7 -3Q12 -1 10 4Q9 7 6 6Q5 10 1 10Q-3 10 -4 8Q-10 9 -8 4Q-12 0 -8 -3Z",
      true,
    ),
    "篮中葡萄",
    "Grapes",
  ],
  [649, 414, 9, 2, "bee", "小蜜蜂", "Bee"],
  [390, 363, 13, 2, "tracks", "站台爪印", "Paw prints"],
];
const shop = [
  [32, 102, 9, 3, "star", "灯罩星星", "Star"],
  [188, 80, 10, 3, "eclipse", "月相", "Moon"],
  [313, 120, 6, 0, "bow", "猫头鹰领结", "Owl bow"],
  [456, 32, 15, 3, 185, "星灯颜色", "Star lamp"],
  [628, 57, 10, 4, "mirror", "标本方向", "Specimen"],
  [729, 118, 7, 2, "skull", "药瓶骷髅", "Skull"],
  [37, 272, 11, 4, crop(58, 272, 28, 26, 0.85, true), "罩中蝴蝶", "Butterfly"],
  [200, 217, 7, 0, "wink", "黑猫眨眼", "Cat wink"],
  [361, 182, 11, 2, crop(602, 153, 46, 40, 0.65), "白色小花", "Flower"],
  [584, 145, 11, 1, crop(41, 240, 40, 35, 0.65), "帽上蝴蝶", "Butterfly"],
  [474, 269, 15, 3, "comet", "水晶球星光", "Starlight"],
  [
    540,
    445,
    11,
    4,
    cut(251, 433, 0.85, "M-12 -3L0 -16L12 -6L7 12L0 16L-8 10Z", true),
    "蓝色水晶",
    "Crystal",
  ],
  [
    431,
    383,
    10,
    2,
    cut(
      418,
      384,
      0.96,
      "M-13 -2Q-7 -10 5 -8L13 -3L13 4Q9 13 -9 10L-14 6Z",
      true,
    ),
    "盘中饼干",
    "Cookie",
  ],
  [737, 362, 9, 3, "lanternStar", "灯笼星纹", "Star pane"],
];
const town = [
  [74, 70, 9, 3, "lantern", "灯笼花纹", "Lantern"],
  [171, 108, 14, 2, "chime", "玻璃风铃", "Wind chime"],
  [249, 164, 10, 1, 165, "发饰颜色", "Hairpin"],
  [333, 168, 7, 3, "fish", "灯笼小鱼", "Fish"],
  [
    540,
    21,
    10,
    3,
    cut(431, 57, 0.74, "M-2 10L-1 -19H1L2 10L5 13H-5Z"),
    "屋顶塔尖",
    "Spire",
  ],
  [
    611,
    187,
    12,
    2,
    cut(
      577,
      193,
      0.85,
      "M0 -16L5 -10L11 -7L7 -5L6 6L2 8L2 14H-2L-2 8L-6 6L-7 -5L-11 -7Z",
    ),
    "桥头灯",
    "Bridge lamp",
  ],
  [143, 229, 6, 0, "bow", "兔子领结", "Bow"],
  [271, 370, 10, 1, crop(285, 274, 29, 27, 0.9), "和服花纹", "Blossom"],
  [320, 357, 6, 0, "bow", "项圈蝴蝶结", "Cat bow"],
  [502, 275, 11, 2, crop(525, 316, 25, 24, 0.9), "红山茶", "Camellia"],
  [609, 275, 12, 2, crop(614, 298, 36, 17, 0.89, true), "河中锦鲤", "Koi"],
  [54, 329, 11, 4, 136, "绣球颜色", "Hydrangea"],
  [
    183,
    488,
    10,
    4,
    cut(92, 478, 1, "M-11 -2Q-5 -6 0 -2Q7 -6 12 -1Q8 6 -3 4Z"),
    "路上花瓣",
    "Petals",
  ],
  [678, 393, 10, 4, crop(632, 396, 29, 14, 1.16), "水面花瓣", "Petals"],
];
const garden = [
  [121, 110, 10, 4, "sparkle", "树下星光", "Sparkle"],
  [230, 81, 12, 3, "eclipse", "月相", "Moon"],
  [315, 106, 8, 2, "pendant", "亭中吊灯", "Pendant"],
  [406, 46, 12, 3, "comet", "流星", "Meteor"],
  [719, 52, 10, 3, 185, "吊灯颜色", "Lamp"],
  [221, 307, 11, 2, crop(258, 312, 30, 17, 0.94), "池中睡莲", "Lily"],
  [299, 177, 11, 2, 122, "花束颜色", "Bouquet"],
  [554, 199, 10, 2, "constellation", "球上星座", "Star map"],
  [562, 256, 7, 0, "bow", "兔耳蝴蝶结", "Ear bow"],
  [
    119,
    357,
    10,
    2,
    cut(146, 304, 0.96, "M-9 1Q-9 -7 0 -7Q10 -7 9 3Q8 8 -6 6Z", true),
    "马卡龙",
    "Macaron",
  ],
  [328, 357, 10, 2, cut(412, 332, 0.85, petals), "花丛蔷薇", "Rose"],
  [685, 328, 8, 4, crop(668, 336, 22, 25, 0.83, true), "罩中蝴蝶", "Butterfly"],
  [
    545,
    352,
    11,
    4,
    cut(390, 447, 1.15, "M-10 0Q-7 -3 0 -2Q7 -6 10 0Q10 5 0 4L-9 2Z"),
    "台阶花瓣",
    "Petals",
  ],
  [53, 366, 8, 4, "goldmoon", "靠枕月牙", "Crescent"],
];
export const points = [cafe, store, train, shop, town, garden].map((scene) =>
  scene.map(([x, y, ...rest]) => [x / 2, y / 2, ...rest]),
);
function transfer(ctx, img, { x, y, w, h, scale, flip, outline, shadow }) {
  if (outline) {
    ctx.scale(scale / 2, scale / 2);
    if (shadow) {
      ctx.save();
      ctx.shadowBlur = 3;
      ctx.shadowColor = "#4f210c99";
      ctx.fillStyle = "#55251188";
      ctx.beginPath();
      ctx.ellipse(1, 5, 10, 3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.clip(new Path2D(outline));
    ctx.drawImage(img, -x, -y, 768, 512);
    return;
  }
  const layer = document.createElement("canvas");
  layer.width = w * 2;
  layer.height = h * 2;
  const g = layer.getContext("2d");
  g.drawImage(img, x * 2 - w, y * 2 - h, w * 2, h * 2, 0, 0, w * 2, h * 2);
  g.translate(w, h);
  g.scale(w, h);
  const mask = g.createRadialGradient(0, 0, 0.68, 0, 0, 1);
  mask.addColorStop(0, "black");
  mask.addColorStop(1, "transparent");
  g.globalCompositeOperation = "destination-in";
  g.fillStyle = mask;
  g.fillRect(-1, -1, 2, 2);
  ctx.scale(flip ? -scale : scale, scale);
  ctx.drawImage(layer, -w / 4, -h / 4, w / 2, h / 2);
}
function detail(ctx, key, e, img) {
  const ink = "#543427",
    gold = "#fbc54a",
    cream = "#fff5cb";
  function path(d, fill, stroke, width = 0.8) {
    const shape = new Path2D(d);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill(shape);
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke(shape);
    }
  }
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  const star = (x, y, size) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size, size);
    path(
      "M0 -8 L2 -2 8 -2 3 2 5 7 0 4 -5 7 -3 2 -8 -2 -2 -2Z",
      gold,
      "#aa5f20",
    );
    ctx.restore();
  };
  function paw(color) {
    e(0, 3, 5.3, 4, color);
    for (const i of [-1, 1]) {
      e(i * 6, -1, 1.7, 2.4, color, i * 0.5);
      e(i * 2.3, -5, 1.9, 2.6, color, i * 0.2);
    }
  }
  switch (key) {
    case "glasses": {
      ctx.rotate(-0.49);
      const brass = ctx.createLinearGradient(0, -3.6, 0, 3.6);
      for (const [pos, col] of [
        [0, "#795036"],
        [0.2, "#f9cc81"],
        [0.42, "#925126"],
        [0.84, "#693321"],
        [1, "#ffdf91"],
      ])
        brass.addColorStop(pos, col);
      path(
        "M-9.7 -1L-7.8 -.3M7.8 -.3L9.7 -1M-1.4 .1Q0 -1.5 1.4 .1",
        null,
        "#79422b",
        0.4,
      );
      for (const i of [-1, 1]) {
        ctx.save();
        ctx.translate(i * 4.8, 0);
        const glass = ctx.createLinearGradient(-2, -3, 2, 3);
        glass.addColorStop(0, "#c8efff69");
        glass.addColorStop(0.55, "#fff6e200");
        glass.addColorStop(1, "#a1bba72b");
        e(0, 0, 3.53, 3.38, glass);
        ctx.shadowOffsetY = 3;
        ctx.shadowBlur = 3;
        ctx.shadowColor = "#662b154f";
        ctx.strokeStyle = "#64351e";
        ctx.lineWidth = 0.52;
        ctx.stroke();
        ctx.shadowColor = "transparent";
        ctx.strokeStyle = brass;
        ctx.lineWidth = 0.29;
        ctx.stroke();
        path(
          "M-2.9 -.55Q-2.4 -2.5 -.7 -2.76M1.9 2.3l.45 -.4",
          null,
          "#fffbe7cf",
          0.18,
        );
        ctx.restore();
      }

      break;
    }
    case "bell": {
      path("M-2 -5Q-1 -10 2 -5", null, "#9c5a26", 1);
      const metal = ctx.createRadialGradient(-2, -3, 0.35, 0, 0, 6.2);
      ["#fffcdf", "#f7ce77", "#bf701d", "#ffe597", "#884515"].forEach(
        (col, i) => metal.addColorStop(i / 4, col),
      );
      e(0, 0.3, 6.1, 6.2, metal);
      ctx.lineWidth = 0.48;
      ctx.strokeStyle = "#75401f";
      ctx.stroke();
      path("M-5.8 0Q0 -2.5 5.8 0M0 3v3", null, "#7b421e", 0.75);
      path("M-5 -.65Q-2 -2 3 -1.45", null, cream, 0.43);
      e(0, 2.7, 1.2, 1.2, "#6a3218");
      e(-2, -3, 1.6, 0.7, "#fffce4", -0.55);

      break;
    }
    case "yarn": {
      const shade = ctx.createRadialGradient(0, 0, 0, 0, 0, 10);
      shade.addColorStop(0, "#461516a8");
      shade.addColorStop(1, "#52180a00");
      ctx.save();
      ctx.translate(2, 6);
      ctx.scale(1, 0.35);
      e(0, 0, 10, 10, shade);
      ctx.restore();
      path("M1 5Q6 4 8 6T12 5", null, "#742923", 0.78);
      path("M1 4.8Q6 3.8 8 5.8T12 5", null, "#ff9576", 0.35);
      const wool = ctx.createRadialGradient(-3, -4, 0.3, 0.3, 0, 7.55);
      ["#ffdfab", "#f89c73", "#d35c49", "#b24239", "#742828"].forEach(
        (col, i) => wool.addColorStop(i / 4, col),
      );
      e(0, 0, 7.15, 7, wool);
      ctx.clip();
      for (const [angle, limit] of [
        [0.24, 8],
        [1.17, 3.1],
        [-0.72, 1.45],
      ]) {
        ctx.save();
        ctx.rotate(angle);
        // A new bundle covers the strands underneath it.
        if (limit < 8) {
          path("M-1 -8Q3 -2 -1 8", null, "#721d2299", limit * 2 + 0.55);
          path("M-1 -8Q3 -2 -1 8", null, wool, limit * 2);
        }
        for (let k = -limit; k < limit; k += 1.08) {
          const bend = Math.sin(k * 8) * 0.22;
          path(
            `M${k - 1} -8Q${k + 3 + bend} -2 ${k - 1} 8`,
            null,
            "#8022286b",
            0.31,
          );
          path(
            `M${k - 0.68} -8Q${k + 3.3 + bend} -2 ${k - 0.75} 8`,
            null,
            "#ffe9b978",
            0.23,
          );
        }
        ctx.restore();
      }

      break;
    }
    case "sun":
      e(0, 0, 3.55, 3.55, "#ffefad");
      e(-0.3, -0.4, 2.8, 2.8, "#fff9e5");
      break;
    case "cream": {
      ctx.clip(new Path2D("M-8 -3 Q-4 -8 3 -8L8 -5L8 1L-8 5Z"));
      const c = ctx.createLinearGradient(0, -7, 0, 5);
      c.addColorStop(0, "#ffd6aa");
      c.addColorStop(0.6, "#ffead4");
      c.addColorStop(1, "#ffd8b7");
      ctx.fillStyle = c;
      ctx.fillRect(-9, -9, 18, 18);
      break;
    }
    case "plain":
      ctx.clip(new Path2D("M-5 -6L-2 -8H5L5 7L-1 11L-5 9Z"));
      ctx.drawImage(img, 950, 570, 9, 54, -5, -8, 10, 20);
      break;
    case "mirror":
      // Reflect across the tilted specimen mount, without copying the wood frame.
      ctx.clip(new Path2D("M-8.2 -5.2L8.3 -8.6V5.35L-8.2 7.35Z"));
      ctx.transform(1, -0.38, 0, -1, 0, 0.35);
      ctx.drawImage(img, -314, -28.5, 384, 256);
      break;
    case "wink": {
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(0, 0, 9.2, 8.6, -0.24, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(img, 365, 435, 27, 26, -10, -10, 20, 20);
      ctx.restore();
      path("M-7 3Q-2 -4 7 -1Q0 -8 -7 3", "#180e1e");
      path("M-7 3Q-2 -5 7 -1", null, "#100818", 1.1);
      path("M-6 4Q-2 -3 5 0", null, "#ab8076", 0.64);
      break;
    }
    case "stripes":
      ctx.globalAlpha = 0.79;
      ctx.rotate(-0.37);
      for (let j = -1; j < 2; j++) {
        ctx.save();
        ctx.translate(j * 3.9, -0.6 + j * 0.55);
        path("M-1 -5Q-2 -2 -.2 3L0 1L1 4Q0 0 1 -2L.5 -1L1.4 -5Z", "#be732c");
        ctx.restore();
      }
      break;
    case "candle":
      path("M-.9 4V-5H.9V4Z", "#fff0c8", "#a35b37", 0.25);
      path("M-.8 -2L.8 -4M-.8 1L.8 -1M-.8 4L.8 2", null, "#d34a42", 0.75);
      path("M0 -5Q-3 -6 0 -10Q3 -6 0 -5", "#ffcc46", "#e79130", 0.25);
      break;
    case "chime":
      path("M0 -12V10", null, ink, 0.34);
      ctx.drawImage(img, 278, 236, 12, 48, -1.2, 5, 2.4, 8);
      ctx.translate(0, -2);
      ctx.beginPath();
      ctx.arc(0, 0, 3.9, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(img, 221, 151, 46, 45, -4, -4, 8, 8);
      break;
    case "tassel":
      path("M0 -6V2", null, "#8c5425", 0.43);
      e(0, -0.5, 1.4, 1.4, "#9f2d23");
      e(-0.4, -1, 0.55, 0.55, gold);
      for (let j = -3; j <= 3; j++)
        path(
          `M${j * 0.25} 1Q${j * 0.48} 4 ${j * 0.57 + 0.6} ${6.8 - Math.abs(j) * 0.25}`,
          null,
          j % 2 ? "#ab3628" : "#e36637",
          0.62,
        );
      path("M-1 1.5h2", null, gold, 0.62);
      break;
    case "lanternStar":
      ctx.globalAlpha = 0.72;
      ctx.scale(0.67, 0.8);
      star(0, 0, 0.82);
      break;
    case "pendant":
      path("M0 -10V1", null, ink, 0.54);
      path("M-4 0L0 -2L4 0L2 5H-2Z", "#ffe2a2", "#8a4829", 0.7);
      path("M-2 0H2M0 0V5", null, "#bf7530", 0.46);
      break;
    case "lantern":
      ctx.beginPath();
      ctx.arc(0, 0, 5.4, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(img, 85, 144, 60, 62, -5.7, -5.7, 11.4, 11.4);
      break;

    case "paw":
      ctx.rotate(-0.3);
      paw("#864132df");
      break;
    case "tracks":
      ctx.scale(0.41, 0.32);
      ctx.translate(-2, -1);
      ctx.rotate(0.5);
      ctx.translate(-5, -6);
      paw("#634233aa");
      ctx.translate(14, 15);
      paw("#594332ac");
      break;
    case "steam": {
      const vapor = ctx.createLinearGradient(0, -9, 0, 9);
      vapor.addColorStop(0, "#fff6df00");
      vapor.addColorStop(0.66, "#fff4dfbd");
      vapor.addColorStop(1, "#fff2e852");
      for (const i of [-1, 1]) {
        ctx.save();
        ctx.translate(i * 2.5, 0);
        ctx.scale(i, 1);
        path("M0 9C-3 5 4 3 0 -2Q-4 -6 1 -10Q-2 -6 2 -2C6 2 -1 6 0 9", vapor);
        ctx.restore();
      }

      break;
    }
    case "birds": {
      for (const [x, y, k] of [
        [-4, -1, 1],
        [5, 4, 0.72],
      ]) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(k, k);
        path(
          "M-6 -2Q-2 -2 -.4 .4Q1 -3 6 -4L4 -2.9Q1 -2 0 1.6L-1 1.5Q-3 -.7 -6 -2",
          "#364e65",
        );
        path("M-5 -2Q-2 -2 -.5 .2Q1 -3 5 -4", null, "#fff5df", 0.34);
        ctx.restore();
      }

      break;
    }
    case "passenger": {
      // Reflect the painted traveler inside the train. Keep the glass and sash in front.
      ctx.beginPath();
      ctx.rect(-6.65, -8, 13.5, 9.95);
      ctx.clip();
      ctx.scale(-0.065, 0.065);
      ctx.translate(-134, -158);
      ctx.clip(
        new Path2D(
          "M-8 137L29 100C7 57 59 -4 121 34Q196 -15 236 13L203 105L195 113L211 139L201 169L214 256H23L-3 224Z",
        ),
      );
      ctx.drawImage(img, 285, 304, 270, 290, 0, 0, 270, 290);
      ctx.fillStyle = "#29405741";
      ctx.fillRect(0, 0, 270, 290);

      break;
    }
    case "bee":
      ctx.rotate(-0.6);
      ctx.scale(0.86, 0.86);
      for (const i of [-1, 1]) {
        path(`M0 1L${i * 4} 5l-2 1 M-2 0L${i * 4} 3`, null, ink, 0.53);
        e(i * 2, -4, 2.1, 4.7, "#faefe3b8", i * 0.55);
        ctx.strokeStyle = "#73441a";
        ctx.lineWidth = 0.25;
        ctx.stroke();
      }
      e(-1, 1, 5.4, 3.6, ink);
      e(4, 0, 2.6, 2.7, "#392729");
      for (const i of [-4, -1, 1])
        path(`M${i} -2q-2 3 0 6`, null, "#eeb841", 1.25);
      e(4.7, -1, 0.5, 0.5, cream);
      break;
    case "butterfly":
      ctx.rotate(-0.47);
      for (const i of [-1, 1]) {
        ctx.save();
        ctx.scale(i === 1 ? 0.65 : -1, 1);
        const wing = ctx.createRadialGradient(1, 0, 0, 3, -1, 6);
        wing.addColorStop(0, "#58407c");
        wing.addColorStop(0.68, "#78c7ed");
        wing.addColorStop(1, "#35426c");
        path(
          "M0 0Q3 -7 9 -8Q10 -2 5 0Q8 3 4 6Q1 6 0 0Z",
          wing,
          "#44355a",
          0.48,
        );
        path(
          "M0 0L8 -7M0 0L7 -3M0 0L4 5M0 0L5 2M0 -2L2 -5",
          null,
          "#4f406c",
          0.35,
        );
        for (const [a, b] of [
          [7, -6],
          [7, -4],
          [4, 3],
        ])
          e(a, b, 0.6, 0.5, cream);
        ctx.restore();
      }
      e(0, 0, 0.64, 4.2, ink);
      break;

    case "star":
      star(0, 0, 0.77);
      break;
    case "skull":
      e(0, -1, 6, 5.4, cream);
      path("M-3 2H3V6H-3Z", cream);
      for (const i of [-1, 1]) e(i * 2.5, -1, 1.6, 1.8, "#532953");
      break;
    case "goldmoon":
      ctx.rotate(-0.32);
      path("M4 -7A8 8 0 1 0 7 4Q-5 6 4 -7", "#ffd797", "#714254", 0.3);
      path("M1 -6Q-9 0 3 7", null, "#fff0bd", 0.4);
      break;

    case "constellation":
      path("M-6 2L-2 -4 2 4 6 -2", null, gold, 0.38);
      for (const [x, y] of [
        [-6, 2],
        [-2, -4],
        [2, 4],
        [6, -2],
      ])
        e(x, y, 0.92, 0.92, cream);
      break;
    case "sparkle":
    case "beacon":
    case "comet": {
      if (key === "beacon") {
        ctx.translate(4, -4);
        ctx.scale(0.83, 0.83);
      }
      ctx.shadowColor = "#fff3bb";
      ctx.shadowBlur = 4;
      const trail = ctx.createLinearGradient(-6, 5, 10, -6);
      trail.addColorStop(0, "#fff6c6");
      trail.addColorStop(1, "#fffff500");
      if (key === "comet") path("M-6 4Q0 -2 11 -7L-5 6Z", trail);
      for (const [x, y, r] of [
        [-4, 3, 0.72],
        [4, -4, 0.34],
      ]) {
        if (key === "beacon" && x > 0) continue;
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(r, r);
        const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, 7);
        glow.addColorStop(0, "#fffbd967");
        glow.addColorStop(1, "#ffc64100");
        e(0, 0, 7, 7, glow);
        path("M0 -8Q.6 -.6 6 0Q.6 .6 0 8Q-.6 .6 -6 0Q-.6 -.6 0 -8", cream);
        ctx.restore();
      }
      break;
    }

    case "fish":
      ctx.rotate(-0.23);
      path(
        "M-8 0Q-6 -5 0 -3Q3 -3 4 -1Q6 -4 9 -3Q7 0 9 4Q6 3 4 1Q-5 7 -8 0",
        "#b54728",
      );
      path("M-3 -3Q-1 0 -3 3M0 -1Q2 -2 1 1", null, cream, 0.5);
      e(-5, -0.6, 1, 1, cream);
      e(-5, -0.6, 0.54, 0.54, ink);
      break;
  }
}
export function draw(target, img, spot) {
  const { x, y, r, change } = spot;
  if (typeof change === "number") return paint(target, img, spot);
  composite(target, img, spot);
}
function paint(ctx, img, { x, y, r, change }) {
  ctx.save();
  ctx.scale(4, 4);
  ctx.translate(x, y);
  if (change === "eclipse") {
    // Occlude only the moon disk with sky sampled from the same window.
    const radius = 9.35;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.clip();
    ctx.beginPath();
    ctx.arc(3.7, -2.3, radius, 0, Math.PI * 2);
    ctx.clip();
    const sky = ctx.createLinearGradient(0, -radius, 0, radius);
    sky.addColorStop(0, r === 10 ? "#403774" : "#222460");
    sky.addColorStop(1, r === 10 ? "#8172b4" : "#7560a6");
    ctx.fillStyle = sky;
    ctx.fillRect(-r, -r, r * 2, r * 2);
  } else if (typeof change === "object") transfer(ctx, img, change);
  else if (typeof change === "number") {
    const layer = document.createElement("canvas");
    layer.width = layer.height = r * 8;
    const g = layer.getContext("2d");
    g.drawImage(
      img,
      (x - r) * 4,
      (y - r) * 4,
      r * 8,
      r * 8,
      0,
      0,
      r * 8,
      r * 8,
    );
    const data = g.getImageData(0, 0, r * 8, r * 8),
      p = data.data;
    // Rotate chroma around the neutral axis while retaining the original brushwork.
    const a = (change * Math.PI) / 180,
      c = Math.cos(a) * 0.95,
      s = Math.sin(a) * 0.548;
    const blueFlower = [130, 121, 136].includes(change),
      petal = [210, 122, 165].includes(change);
    for (let i = 0; i < p.length; i += 4) {
      const R = p[i],
        G = p[i + 1],
        B = p[i + 2],
        m = (R + G + B) / 3;
      // Protect surrounding foliage and neutral outlines from color spill.
      const keep = blueFlower
        ? B - R
        : petal
          ? R - G
          : Math.min(R - G + 25, R - B);
      if (change !== 150) p[i + 3] *= Math.min(1, Math.max(0, (keep - 2) / 24));
      p[i] = m + (R - m) * c + (B - G) * s;
      p[i + 1] = m + (G - m) * c + (R - B) * s;
      p[i + 2] = m + (B - m) * c + (G - R) * s;
    }
    g.putImageData(data, 0, 0);
    const mask = g.createRadialGradient(
      r * 4,
      r * 4,
      r * 2.8,
      r * 4,
      r * 4,
      r * 4,
    );
    mask.addColorStop(0, "black");
    mask.addColorStop(1, "transparent");
    g.globalCompositeOperation = "destination-in";
    g.fillStyle = mask;
    g.fillRect(0, 0, r * 8, r * 8);
    ctx.drawImage(layer, -r, -r, r * 2, r * 2);
  } else {
    const ellipse = (x, y, w, h, color, angle = 0) => {
      ctx.beginPath();
      ctx.ellipse(x, y, w, h, angle, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    };
    ctx.scale(r / 10, r / 10);
    if (
      [
        "bow",
        "heart",
        "flower",
        "paw",
        "fish",
        "kanji",
        "catmoon",
        "goldmoon",
        "star",
        "stripes",
      ].includes(change)
    )
      ctx.globalAlpha = 0.84;
    if (["bell", "bee", "butterfly", "bow"].includes(change)) {
      ctx.shadowColor = "#41200f66";
      ctx.shadowBlur = 3;
      ctx.shadowOffsetY = 2;
    }
    detail(ctx, change, ellipse, img);
    if (change === "heart") {
      ctx.rotate(-0.18);
      ctx.scale(0.84, 0.84);
      ctx.fillStyle = "#c44939";
      ctx.fill(
        new Path2D("M0 7 Q-14 -3 -7 -7 Q-3 -9 0 -5 Q6 -11 8 -5 Q10 -1 0 7"),
      );
    }
    if (change === "bow") {
      ctx.rotate(-0.12);
      ctx.shadowColor = "transparent";
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.scale(side, 1);
        const silk = ctx.createLinearGradient(0, -6, 0, 5);
        ["#ffdbc1", "#dd6454", "#9a2d42", "#f7967a", "#ab3541"].forEach(
          (c, i) => silk.addColorStop(i / 4, c),
        );
        ctx.fillStyle = silk;
        ctx.strokeStyle = "#88303e";
        ctx.lineWidth = 0.38;
        const loop = new Path2D(
          "M0 0Q8 -8 8 -4Q10 2 7 3Q3 4 0 0 M1 1L6 5L4 5L4 7L0 2Z",
        );
        ctx.fill(loop);
        ctx.stroke(loop);
        ctx.strokeStyle = "#ffe0b9";
        ctx.stroke(new Path2D("M2 0L6 -2M5 1L7 1"));
        ctx.restore();
      }
      ellipse(0, 0, 1.9, 2.4, "#a02c31");
      ellipse(-0.4, -0.7, 1.4, 1.4, "#ff9470");
    }
    if (change === "flower") {
      for (let i = 0; i < 5; i++) {
        ctx.rotate(Math.PI * 0.4);
        ellipse(0, 5, 3, 4, "#ffb6b1");
      }
      ellipse(0, 0, 3, 3, "#ffdd75");
    }
  }
  ctx.restore();
}

// Shade only painted pixels. The original illustration supplies the light,
// fabric detail and reflections, never an already modified game canvas.
const printed = new Set([
  "paw",
  "kanji",
  "fish",
  "heart",
  "catmoon",
  "goldmoon",
  "flower",
  "tracks",
  "stripes",
  "skull",
  "star",
]);
function composite(target, img, spot) {
  const { x, y, r, change } = spot;
  const margin = Math.ceil(4 * r * 1.5);
  const n = margin * 2,
    left = x * 4 - margin,
    top = y * 4 - margin;
  const layer = document.createElement("canvas");
  layer.width = layer.height = n;
  const g = layer.getContext("2d", { willReadFrequently: true });
  g.drawImage(img, -left, -top);
  const base = g.getImageData(0, 0, n, n).data;
  g.clearRect(0, 0, n, n);
  g.save();
  g.translate(-left, -top);
  paint(g, img, spot);
  g.restore();
  const paintData = g.getImageData(0, 0, n, n),
    p = paintData.data;
  const repaint = ["cream", "plain", "mirror", "wink", "eclipse"].includes(
    change,
  );
  const fabric = printed.has(change),
    glass = change === "passenger",
    copy = typeof change === "object";
  const light = (i) => base[i] * 0.3 + base[i + 1] * 0.59 + base[i + 2] * 0.11;
  let sum = 0,
    weight = 0;
  for (let i = 0; i < p.length; i += 4) {
    sum += light(i) * p[i + 3];
    weight += p[i + 3];
  }
  const mean = sum / Math.max(1, weight);
  for (let i = 0; i < p.length; i += 4) {
    if (!p[i + 3]) continue;
    const l = light(i);
    const edge =
      i < 4 * n ||
      i >= p.length - 4 * n ||
      i % (4 * n) === 0 ||
      (i + 4) % (4 * n) === 0;
    const grain = edge
      ? 0
      : l -
        (light(i - 4) + light(i + 4) + light(i - 4 * n) + light(i + 4 * n)) / 4;
    const shade = repaint
      ? 0
      : (l - mean) *
          (fabric ? 0.48 : copy ? 0.07 : change === "eclipse" ? 0.025 : 0.11) +
        grain * (fabric ? 0.48 : 0.28);
    let hash = Math.imul(i + 37, 0x45d9f3b);
    hash = Math.imul(hash ^ (hash >>> 16), 0x45d9f3b);
    const tooth = ((hash >>> 24) - 128) * 0.049;
    for (let k = 0; k < 3; k++) {
      const color = p[i + k];
      p[i + k] = color + shade + tooth;
    }
    p[i + 3] *= repaint ? 1 : glass ? 0.88 : copy ? 0.98 : fabric ? 0.91 : 0.96;
  }
  g.putImageData(paintData, 0, 0);
  target.drawImage(layer, left, top);
}
