(function () {
  function randomUnicodeChar() {
    const ranges = [
      [0x0021, 0x007E],
      [0x00A0, 0x024F],
      [0x0250, 0x02AF],
      [0x02B0, 0x02FF],
      [0x0300, 0x036F],
      [0x0370, 0x03FF],
      [0x0400, 0x04FF],
      [0x2C80, 0x2CFF],   
      [0x16A0, 0x16FF],   
      [0x1200, 0x137F],   
      [0x10300, 0x1032F], 
      [0x10330, 0x1034F], 
      [0x10400, 0x1044F], 
      [0x1D00, 0x1D7F],
      [0x1100, 0x11FF],
      [0xAC00, 0xD7AF],
      [0x3040, 0x309F],
      [0x30A0, 0x30FF],
      [0x4E00, 0x9FFF],
      [0x3400, 0x4DBF],
      [0x10100, 0x1013F],
      [0x10140, 0x1018F],
      [0x1F300, 0x1F6FF],
      [0x2150, 0x218F],
      [0x2460, 0x24FF],
      [0x2500, 0x257F],
      [0x2580, 0x259F],
    ];

    const [min, max] = ranges[Math.floor(Math.random() * ranges.length)];
    return String.fromCodePoint(
      Math.floor(Math.random() * (max - min + 1)) + min
    );
  }

  function mutateText(str) {
    return Array.from(str)
      .map(() => randomUnicodeChar())
      .join("");
  }

  function mutateDOM() {
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT
    );

    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue) {
        node.nodeValue = mutateText(node.nodeValue);
      }
    }

    // INPUTS
    document.querySelectorAll("input, textarea").forEach(el => {
      if (el.value !== undefined) {
        el.value = mutateText(el.value);
      }
    });

    // MOTION + ROTATION CHAOS
    document.querySelectorAll("*").forEach(el => {
      const dx = (Math.random() - 0.5) * 10; // -5px to +5px
      const dy = (Math.random() - 0.5) * 10;
      const rot = (Math.random() - 0.5) * 20; // -10deg to +10deg

      // accumulate transforms instead of replacing completely
      const prev = el.style.transform || "";
      el.style.transform = `${prev} translate(${dx}px, ${dy}px) rotate(${rot}deg)`;

      // smoother visual chaos
      el.style.transition = "none";
    });
  }

  setInterval(mutateDOM, 1);
})();
